import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import emailjs from "@emailjs/browser";
import ContactPageClient from "../../app/contact-me/ContactPageClient";

const captcha = vi.hoisted(() => ({ execute: vi.fn(), cancel: vi.fn(), reset: vi.fn() }));

vi.mock("@/components/InvisibleRecaptcha", async () => {
  const { forwardRef, useImperativeHandle } = await import("react");
  return {
    InvisibleRecaptcha: forwardRef(function MockCaptcha(_, ref) {
      useImperativeHandle(ref, () => captcha);
      return <div data-testid="captcha-container" />;
    }),
  };
});

vi.mock("next/link", async () => (await import("./test-utils/mocks")).nextLinkMock);

vi.mock("next/navigation", () => ({
  usePathname: () => "/contact-me",
}));

vi.mock("next/image", () => ({
  default: ({ src, alt, ...props }) => <img src={src} alt={alt} {...props} />,
}));

vi.mock("@emailjs/browser", () => ({
  default: { send: vi.fn().mockResolvedValue({}) },
}));

vi.mock("@/config/site", () => ({
  SITE: { displayName: "Charm", email: "test@example.com" },
}));

vi.mock("@/components/ui/button", () => ({
  Button: ({ children, asChild, ...props }) => <button {...props}>{children}</button>,
}));

vi.mock("@/lib/utils", () => ({
  cn: (...classes) => classes.filter(Boolean).join(" "),
}));

vi.mock("lucide-react", () => ({
  Loader2: () => <span data-testid="loader" />,
}));

async function setField(user, label, value) {
  const input = screen.getByLabelText(label);
  await user.clear(input);
  await user.type(input, value);
}

async function submitForm(user) {
  await user.click(screen.getByRole("button", { name: /send message/i }));
}

async function fillValidForm(user) {
  await setField(user, "Your Name", "Charm Test");
  await setField(user, "Email Address", "charm@example.com");
  await setField(user, "Message", "This is a long enough test message");
}

function expectNoSendFeedback() {
  expect(emailjs.send).not.toHaveBeenCalled();
  expect(screen.queryByText(/please enter|something went wrong|message sent/i)).not.toBeInTheDocument();
}

describe("Contact form validation", () => {
  let user;

  beforeEach(() => {
    vi.stubEnv("NEXT_PUBLIC_EMAILJS_SERVICE_ID", "test-service");
    vi.stubEnv("NEXT_PUBLIC_EMAILJS_TEMPLATE_ID", "test-template");
    vi.stubEnv("NEXT_PUBLIC_EMAILJS_PUBLIC_KEY", "test-public-key");
    vi.stubEnv("NEXT_PUBLIC_RECAPTCHA_SITE_KEY", "test-site-key");
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(0);
    user = userEvent.setup();
    emailjs.send.mockReset().mockResolvedValue({});
    captcha.execute.mockReset().mockResolvedValue("test-captcha-token");
    captcha.cancel.mockReset();
    captcha.reset.mockReset();
  });

  afterEach(() => {
    cleanup();
    vi.unstubAllEnvs();
    vi.clearAllTimers();
    vi.useRealTimers();
    vi.restoreAllMocks();
    vi.clearAllMocks();
  });

  it("links the logo and Home fallback to the homepage", () => {
    render(<ContactPageClient />);
    expect(screen.getByRole("link", { name: "Charm" })).toHaveAttribute("href", "/");
    expect(screen.getByRole("link", { name: "Home" })).toHaveAttribute("href", "/");
  });

  it("keeps the fixed CAPTCHA badge outside the animated form", () => {
    render(<ContactPageClient />);
    expect(screen.getByTestId("captcha-container").closest("form, main")).toBeNull();
  });

  it("verifies CAPTCHA and sends through EmailJS during local development", async () => {
    vi.stubEnv("NODE_ENV", "development");
    let completeVerification;
    captcha.execute.mockReturnValue(new Promise((resolve) => { completeVerification = resolve; }));
    render(<ContactPageClient />);

    await fillValidForm(user);
    await submitForm(user);
    expect(captcha.execute).toHaveBeenCalledOnce();
    expect(emailjs.send).not.toHaveBeenCalled();

    await act(async () => completeVerification("test-captcha-token"));
    expect(screen.getByRole("status")).toHaveTextContent("Message sent.");
    expect(screen.getByLabelText("Message")).toHaveValue("");
    expect(emailjs.send).toHaveBeenCalledExactlyOnceWith(
      "test-service", "test-template",
      { from_name: "Charm Test", from_email: "charm@example.com", message: "This is a long enough test message", "g-recaptcha-response": "test-captcha-token" },
      "test-public-key",
    );
  });

  it("requires EmailJS credentials during local development", async () => {
    vi.stubEnv("NODE_ENV", "development");
    vi.stubEnv("NEXT_PUBLIC_EMAILJS_SERVICE_ID", "");
    vi.stubEnv("NEXT_PUBLIC_EMAILJS_TEMPLATE_ID", "");
    vi.stubEnv("NEXT_PUBLIC_EMAILJS_PUBLIC_KEY", "");
    const { container } = render(<ContactPageClient />);

    expect(screen.getByRole("button", { name: "Send Message" })).toBeDisabled();
    expect(screen.queryByTestId("captcha-container")).not.toBeInTheDocument();
    await act(async () => fireEvent.submit(container.querySelector("form")));
    expect(captcha.execute).not.toHaveBeenCalled();
    expect(emailjs.send).not.toHaveBeenCalled();
  });

  it("disables sending and offers direct email when a contact setting is missing", async () => {
    vi.stubEnv("NEXT_PUBLIC_RECAPTCHA_SITE_KEY", "");
    const { container } = render(<ContactPageClient />);

    expect(screen.getByRole("link", { name: "Email me directly" })).toHaveAttribute("href", "mailto:test@example.com");
    expect(screen.getByRole("button", { name: "Send Message" })).toBeDisabled();
    expect(screen.queryByTestId("captcha-container")).not.toBeInTheDocument();
    await act(async () => fireEvent.submit(container.querySelector("form")));
    expect(emailjs.send).not.toHaveBeenCalled();
  });

  it.each(["", "   "])("shows a name error only for blank input (%j)", async (name) => {
    render(<ContactPageClient />);
    fireEvent.change(screen.getByLabelText("Your Name"), { target: { value: name } });
    await setField(user, "Email Address", "valid@example.com");
    await setField(user, "Message", "Long enough message here");
    await submitForm(user);
    expect(screen.getByText("Please enter your name.")).toBeInTheDocument();
    expect(screen.getByRole("alert")).toHaveTextContent("Please enter your name.");
    expect(screen.getByLabelText("Your Name")).toHaveFocus();
    expect(screen.getByLabelText("Your Name")).toHaveAttribute("aria-invalid", "true");
    expect(screen.getByLabelText("Your Name")).toHaveAccessibleDescription("Please enter your name.");
  });

  it("accepts a single-character name", async () => {
    render(<ContactPageClient />);
    await fillValidForm(user);
    await setField(user, "Your Name", " A ");
    await submitForm(user);
    expect(emailjs.send).toHaveBeenCalledTimes(1);
    expect(emailjs.send.mock.calls[0][2].from_name).toBe("A");
    expect(screen.getByText(/message sent/i)).toBeInTheDocument();
  });

  it("immediately shows error when email is invalid", async () => {
    render(<ContactPageClient />);
    await setField(user, "Your Name", "Charm");
    await setField(user, "Email Address", "not-an-email");
    await setField(user, "Message", "Long enough message here");
    await submitForm(user);
    expect(screen.getByText("Please enter a valid email address.")).toBeInTheDocument();
    expect(screen.getByLabelText("Email Address")).toHaveFocus();
    expect(screen.getByLabelText("Email Address")).toHaveAttribute("aria-invalid", "true");
    expect(screen.getByLabelText("Email Address")).toHaveAccessibleDescription("Please enter a valid email address.");
  });

  it("immediately shows error when message is too short", async () => {
    render(<ContactPageClient />);
    await setField(user, "Your Name", "Charm");
    await setField(user, "Email Address", "valid@example.com");
    await setField(user, "Message", " 123456789 ");
    await submitForm(user);
    expect(screen.getByText("Write at least 10 characters in your message.")).toBeInTheDocument();
    expect(screen.getByLabelText("Message")).toHaveFocus();
    expect(screen.getByLabelText("Message")).toHaveAttribute("aria-invalid", "true");
    expect(screen.getByLabelText("Message")).toHaveAccessibleDescription("Write at least 10 characters in your message.");
    expect(captcha.execute).not.toHaveBeenCalled();
    expect(emailjs.send).not.toHaveBeenCalled();
  });

  it("clears error when user corrects input after a validation failure", async () => {
    render(<ContactPageClient />);
    await setField(user, "Your Name", "   ");
    await setField(user, "Email Address", "valid@example.com");
    await setField(user, "Message", "Long enough message here");
    await submitForm(user);
    expect(screen.getByText("Please enter your name.")).toBeInTheDocument();
    await setField(user, "Email Address", "updated@example.com");
    expect(screen.getByLabelText("Your Name")).toHaveAttribute("aria-invalid", "true");
    expect(screen.getByText("Please enter your name.")).toBeInTheDocument();
    await setField(user, "Your Name", "Charm");
    expect(screen.queryByText("Please enter your name.")).not.toBeInTheDocument();
    expect(screen.getByLabelText("Your Name")).not.toHaveAttribute("aria-invalid");
    expect(screen.getByLabelText("Your Name")).not.toHaveAttribute("aria-describedby");
  });

  it("submits autofilled valid fields immediately after opening the page", async () => {
    const { container } = render(<ContactPageClient />);
    for (const [label, value] of [
      ["Your Name", "Charm Test"],
      ["Email Address", "charm@example.com"],
      ["Message", "This is a long enough test message"],
    ]) {
      fireEvent.change(screen.getByLabelText(label), { target: { value } });
    }
    await act(async () => fireEvent.submit(container.querySelector("form")));
    expect(Date.now()).toBe(0);
    expect(captcha.execute).toHaveBeenCalledTimes(1);
    expect(emailjs.send).toHaveBeenCalledTimes(1);
    expect(screen.getByText(/message sent/i)).toBeInTheDocument();
  });

  it("calls EmailJS with correct parameters on successful submission", async () => {
    render(<ContactPageClient />);
    await setField(user, "Your Name", "Charm Test");
    await setField(user, "Email Address", " charm@example.com ");
    await setField(user, "Message", " 1234567890 ");
    await submitForm(user);
    expect(emailjs.send).toHaveBeenCalledWith(
      "test-service",
      "test-template",
      { from_name: "Charm Test", from_email: "charm@example.com", message: "1234567890", "g-recaptcha-response": "test-captcha-token" },
      "test-public-key"
    );
  });

  it("shows success message after email sends", async () => {
    render(<ContactPageClient />);
    await setField(user, "Your Name", "Charm Test");
    await setField(user, "Email Address", "charm@example.com");
    await setField(user, "Message", "This is a long enough test message");
    await submitForm(user);
    expect(screen.getByText(/message sent/i)).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent(/message sent/i);
    expect(screen.getByLabelText("Your Name")).toHaveValue("");
    expect(screen.getByLabelText("Email Address")).toHaveValue("");
    expect(screen.getByLabelText("Message")).toHaveValue("");
  });

  it("silently rejects a filled honeypot even with valid fields", async () => {
    const { container } = render(<ContactPageClient />);
    await fillValidForm(user);
    expect(container.querySelector('input[name="website"]')).toHaveAttribute("hidden");
    fireEvent.change(container.querySelector('input[name="website"]'), {
      target: { value: "https://bot.example" },
    });
    await submitForm(user);
    expectNoSendFeedback();
  });

  it("does not start a cooldown for validation errors", async () => {
    render(<ContactPageClient />);
    await setField(user, "Your Name", "   ");
    await submitForm(user);
    expect(screen.getByText("Please enter your name.")).toBeInTheDocument();
    expect(emailjs.send).not.toHaveBeenCalled();
    expect(screen.getByRole("button", { name: /send message/i })).toBeEnabled();

    await fillValidForm(user);
    await submitForm(user);
    expect(emailjs.send).toHaveBeenCalledTimes(1);
  });

  it.each(["success", "failure"])("enforces the full 30s cooldown after %s and permits a retry at the boundary", async (outcome) => {
    const consoleError = vi.spyOn(console, "error").mockImplementation(() => {});
    if (outcome === "failure") {
      emailjs.send.mockRejectedValueOnce(new Error("Synthetic delivery failure"));
    }
    const { container } = render(<ContactPageClient />);
    await fillValidForm(user);
    screen.getByRole("button", { name: "Send Message" }).focus();
    // Only the cooldown uses scheduled fake timers. Keep userEvent's async
    // cleanup on real timers while typing, then submit inside act directly.
    vi.useFakeTimers({ toFake: ["Date", "setTimeout", "clearTimeout"] });
    await act(async () => fireEvent.submit(container.querySelector("form")));
    expect(emailjs.send).toHaveBeenCalledTimes(1);

    if (outcome === "failure") {
      expect(consoleError).toHaveBeenCalledTimes(1);
      expect(screen.getByRole("alert")).toHaveTextContent("Couldn’t confirm your message was sent.");
      expect(screen.getByRole("link", { name: "Email me directly" })).toHaveAttribute("href", "mailto:test@example.com");
      expect(screen.getByLabelText("Your Name")).toHaveValue("Charm Test");
      expect(screen.getByLabelText("Email Address")).toHaveValue("charm@example.com");
      expect(screen.getByLabelText("Message")).toHaveValue("This is a long enough test message");
      for (const [label, value] of [
        ["Your Name", "Updated Name"],
        ["Email Address", "updated@example.com"],
        ["Message", "Updated message for delivery"],
      ]) {
        fireEvent.change(screen.getByLabelText(label), { target: { value } });
        expect(screen.getByRole("alert")).toHaveTextContent("Couldn’t confirm your message was sent.");
      }
      expect(captcha.execute).toHaveBeenCalledTimes(1);
      expect(emailjs.send).toHaveBeenCalledTimes(1);
    } else {
      for (const [label, value] of [
        ["Your Name", "Charm Test"],
        ["Email Address", "charm@example.com"],
        ["Message", "This is a long enough test message"],
      ]) {
        fireEvent.change(screen.getByLabelText(label), { target: { value } });
      }
    }

    const submit = screen.getByRole("button", { name: "Send again in 30s" });
    expect(submit).toHaveAttribute("aria-disabled", "true");
    fireEvent.click(submit);
    fireEvent.submit(container.querySelector("form"));
    expect(emailjs.send).toHaveBeenCalledTimes(1);

    act(() => vi.advanceTimersByTime(29999));
    expect(submit).toHaveAttribute("aria-disabled", "true");
    expect(submit).toHaveTextContent("Send again in 1s");
    expect(submit).toHaveFocus();
    fireEvent.submit(container.querySelector("form"));
    expect(emailjs.send).toHaveBeenCalledTimes(1);

    act(() => vi.advanceTimersByTime(1));
    expect(submit).not.toHaveAttribute("aria-disabled");
    expect(submit).toHaveTextContent("Send Message");
    await act(async () => fireEvent.click(submit));
    expect(emailjs.send).toHaveBeenCalledTimes(2);
    expect(screen.getByText(/message sent/i)).toBeInTheDocument();
    expect(screen.getByRole("alert")).toBeEmptyDOMElement();
    expect(screen.queryByRole("link", { name: "Email me directly" })).not.toBeInTheDocument();
  });

  it.each([
    [429, "Too many requests. Please try again later."],
    [422, "Couldn’t send your message."],
  ])("gives an email fallback for a rejected send with status %i", async (status, message) => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    emailjs.send.mockRejectedValueOnce({ status, text: "Provider details" });
    render(<ContactPageClient />);

    await fillValidForm(user);
    await submitForm(user);

    expect(screen.getByRole("alert")).toHaveTextContent(message);
    expect(screen.queryByText("Provider details")).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Email me directly" })).toHaveAttribute("href", "mailto:test@example.com");
    expect(screen.getByLabelText("Email Address")).not.toHaveAttribute("aria-invalid");
  });

  it("offers direct email during a slow send and keeps the original send pending", async () => {
    let resolveDelivery;
    emailjs.send.mockReturnValueOnce(new Promise((resolve) => { resolveDelivery = resolve; }));
    render(<ContactPageClient />);
    await fillValidForm(user);
    vi.useFakeTimers({ toFake: ["Date", "setTimeout", "clearTimeout"] });
    await act(async () => fireEvent.click(screen.getByRole("button", { name: /send message/i })));

    const sending = screen.getByRole("button", { name: /sending/i });
    expect(sending).toBeDisabled();
    for (const label of ["Your Name", "Email Address", "Message"]) {
      expect(screen.getByLabelText(label)).toBeDisabled();
    }
    act(() => vi.advanceTimersByTime(9999));
    expect(screen.queryByRole("link", { name: "Email me directly" })).not.toBeInTheDocument();
    act(() => vi.advanceTimersByTime(1));
    expect(screen.getByText("This is taking longer than expected.")).toBeInTheDocument();
    const emailLink = screen.getByRole("link", { name: "Email me directly" });
    expect(emailLink).toHaveAttribute("href", "mailto:test@example.com");
    emailLink.focus();

    act(() => vi.advanceTimersByTime(20000));
    fireEvent.click(sending);
    expect(sending).toBeDisabled();
    expect(emailjs.send).toHaveBeenCalledTimes(1);

    await act(async () => resolveDelivery({}));
    expect(screen.getByText(/message sent/i)).toBeInTheDocument();
    expect(emailLink).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Send Message" })).toHaveFocus();
    for (const label of ["Your Name", "Email Address", "Message"]) {
      expect(screen.getByLabelText(label)).toBeEnabled();
      expect(screen.getByLabelText(label)).toHaveValue("");
    }
  });

  it("waits for verification and prevents duplicate submissions", async () => {
    let resolveVerification;
    captcha.execute.mockReturnValueOnce(new Promise((resolve) => { resolveVerification = resolve; }));
    const { container } = render(<ContactPageClient />);
    await fillValidForm(user);
    await submitForm(user);
    expect(screen.getByRole("button", { name: "Verifying..." })).toBeDisabled();
    expect(screen.getByLabelText("Message")).toBeDisabled();
    fireEvent.submit(container.querySelector("form"));
    expect(captcha.execute).toHaveBeenCalledTimes(1);
    expect(emailjs.send).not.toHaveBeenCalled();

    await act(async () => resolveVerification("fresh-token"));
    expect(emailjs.send.mock.calls[0][2]["g-recaptcha-response"]).toBe("fresh-token");
    expect(captcha.reset).toHaveBeenCalledTimes(1);
  });

  it.each([
    ["Security verification expired. Please try again.", "Error"],
    ["Security verification could not load.", "RecaptchaLoadError"],
  ])("preserves input and allows immediate retry after %s", async (message, name) => {
    captcha.execute.mockRejectedValueOnce(Object.assign(new Error(message), { name }));
    render(<ContactPageClient />);
    await fillValidForm(user);
    await submitForm(user);
    expect(screen.getByRole("alert")).toHaveTextContent(message);
    const emailLink = screen.queryByRole("link", { name: "Email me directly" });
    if (name === "RecaptchaLoadError") {
      expect(emailLink).toHaveAttribute("href", "mailto:test@example.com");
    } else {
      expect(emailLink).not.toBeInTheDocument();
    }
    expect(screen.getByLabelText("Your Name")).toHaveValue("Charm Test");
    expect(screen.getByRole("button", { name: "Send Message" })).toBeEnabled();
    expect(emailjs.send).not.toHaveBeenCalled();
    await setField(user, "Your Name", "Updated Name");
    await setField(user, "Email Address", "updated@example.com");
    await setField(user, "Message", "Updated message after verification failed");
    expect(screen.getByRole("alert")).toHaveTextContent(message);
    expect(captcha.execute).toHaveBeenCalledTimes(1);
    expect(emailjs.send).not.toHaveBeenCalled();
    await submitForm(user);
    expect(captcha.execute).toHaveBeenCalledTimes(2);
    expect(emailjs.send).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("alert")).toBeEmptyDOMElement();
  });

  it("allows cancelling verification without starting the send cooldown", async () => {
    let rejectVerification;
    captcha.execute.mockReturnValueOnce(new Promise((_, reject) => { rejectVerification = reject; }));
    captcha.cancel.mockImplementationOnce(() => rejectVerification(Object.assign(new Error("Cancelled"), { name: "AbortError" })));
    render(<ContactPageClient />);
    await fillValidForm(user);
    await submitForm(user);
    await user.click(screen.getByRole("button", { name: "Cancel verification" }));
    expect(screen.getByRole("button", { name: "Send Message" })).toBeEnabled();
    expect(screen.getByRole("alert")).toBeEmptyDOMElement();
    expect(screen.getByRole("button", { name: "Send Message" })).toHaveFocus();
    expect(emailjs.send).not.toHaveBeenCalled();
  });

  it("does not send when the page unmounts during verification", async () => {
    let resolveVerification;
    captcha.execute.mockReturnValueOnce(new Promise((resolve) => { resolveVerification = resolve; }));
    const { unmount } = render(<ContactPageClient />);
    await fillValidForm(user);
    await submitForm(user);
    unmount();
    await act(async () => resolveVerification("late-token"));
    expect(emailjs.send).not.toHaveBeenCalled();
  });
});
