"use client";

import { useState, useRef, useEffect } from "react";
import { Reveal } from "@/components/Reveal";
import emailjs from "@emailjs/browser";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/Header";
import { InvisibleRecaptcha } from "@/components/InvisibleRecaptcha";
import { cn } from "@/lib/utils";
import { COLORS } from "@/config/theme";
import { SITE } from "@/config/site";

const textPrimary = COLORS.textPrimary;
const textSecondary = COLORS.textSecondaryContact;
const bgPage = COLORS.bgPageContact;
const inputBg = COLORS.inputBg;

const fieldClass = cn(
  "w-full rounded-xl border-0 px-4 py-3 text-base transition-colors duration-150",
  "placeholder:text-[#6b7280]",
  "disabled:opacity-60 disabled:cursor-not-allowed",
);
const fieldStyle = { backgroundColor: inputBg, color: textPrimary };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const RESUBMIT_COOLDOWN_MS = 30000;
const SLOW_SEND_NOTICE_MS = 10000;

function deliveryErrorMessage(status) {
  if (status === 429) return "Too many requests. Please try again later.";
  if (status === 412 || status === 422) return "Couldn’t send your message.";
  return "Couldn’t confirm your message was sent.";
}

export default function ContactPageClient() {
  const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY?.trim();
  const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID?.trim();
  const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID?.trim();
  const captchaSiteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY?.trim();
  const isConfigured = Boolean(captchaSiteKey && publicKey && serviceId && templateId);
  const [status, setStatus] = useState("idle"); // idle | verifying | sending | success | error
  const [error, setError] = useState(null);
  const [invalidField, setInvalidField] = useState(null);
  const [isSlowSend, setIsSlowSend] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [honeypot, setHoneypot] = useState("");
  const [retrySeconds, setRetrySeconds] = useState(0);
  const canSubmit = retrySeconds === 0;
  const cooldownTimer = useRef(null);
  const recaptcha = useRef(null);
  const submitting = useRef(false);
  const mounted = useRef(false);
  const submitButton = useRef(null);
  const cancelButton = useRef(null);
  const emailFallback = useRef(null);
  const focusAfterAttempt = useRef(false);
  const isBusy = status === "verifying" || status === "sending";
  const showFormError = status === "error" && !invalidField;
  const showSlowSend = status === "sending" && isSlowSend;
  const emailLink = (
    <a ref={emailFallback} className="underline underline-offset-2 hover:decoration-2 [text-decoration-skip-ink:none]" href={`mailto:${SITE.email}`}>
      Email me directly
    </a>
  );

  useEffect(() => {
    if (status !== "sending") return;
    const timer = setTimeout(() => setIsSlowSend(true), SLOW_SEND_NOTICE_MS);
    return () => clearTimeout(timer);
  }, [status]);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      if (cooldownTimer.current) clearTimeout(cooldownTimer.current);
    };
  }, []);

  useEffect(() => {
    if (!isBusy && focusAfterAttempt.current) {
      focusAfterAttempt.current = false;
      submitButton.current?.focus();
    }
  }, [isBusy]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isConfigured) return;

    // Anti-spam: honeypot — bots fill hidden fields
    if (honeypot) return;

    // Anti-spam: cooldown between submissions
    if (!canSubmit || submitting.current) return;

    // Validation
    const name = formData.name.trim();
    const email = formData.email.trim();
    const message = formData.message.trim();

    const showFieldError = (field, feedback) => {
      setInvalidField(field);
      setError({ message: feedback });
      setStatus("error");
      e.currentTarget.elements.namedItem(field)?.focus();
    };

    if (!name) {
      showFieldError("name", "Please enter your name.");
      return;
    }
    if (!EMAIL_RE.test(email)) {
      showFieldError("email", "Please enter a valid email address.");
      return;
    }
    if (message.length < 10) {
      showFieldError("message", "Write at least 10 characters in your message.");
      return;
    }

    const startedWithFocus = e.currentTarget.contains(document.activeElement);
    const recoverFocus = () => {
      const { activeElement } = document;
      if (activeElement === cancelButton.current ||
        (startedWithFocus && (activeElement === document.body || activeElement === submitButton.current))) {
        focusAfterAttempt.current = true;
      }
    };

    submitting.current = true;
    setStatus("verifying");
    setError(null);
    setInvalidField(null);

    let captchaToken;
    try {
      captchaToken = await recaptcha.current.execute();
    } catch (verificationError) {
      submitting.current = false;
      if (mounted.current) {
        recoverFocus();
        if (verificationError.name === "AbortError") {
          setStatus("idle");
        } else {
          setStatus("error");
          setError({
            message: verificationError.message,
            offerDirectEmail: verificationError.name === "RecaptchaLoadError",
          });
        }
      }
      return;
    }
    if (!mounted.current) return;
    setStatus("sending");

    // Start the cooldown after verification, when delivery begins.
    const retryAt = Date.now() + RESUBMIT_COOLDOWN_MS;
    const updateCountdown = () => {
      const remaining = Math.max(0, retryAt - Date.now());
      setRetrySeconds(Math.ceil(remaining / 1000));
      if (remaining > 0) {
        cooldownTimer.current = setTimeout(updateCountdown, Math.min(1000, remaining));
      }
    };
    updateCountdown();

    try {
      await emailjs.send(
        serviceId,
        templateId,
        { from_name: name, from_email: email, message, "g-recaptcha-response": captchaToken },
        publicKey,
      );

      if (mounted.current) {
        if (document.activeElement === emailFallback.current) focusAfterAttempt.current = true;
        setStatus("success");
        setFormData({ name: "", email: "", message: "" });
      }
    } catch (err) {
      console.error("EmailJS error:", err);
      if (mounted.current) {
        setError({ message: deliveryErrorMessage(err?.status), offerDirectEmail: true });
        setStatus("error");
      }
    } finally {
      submitting.current = false;
      if (mounted.current) {
        setIsSlowSend(false);
        recoverFocus();
      }
      recaptcha.current?.reset();
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear field feedback on edit; service failures stay visible until retry.
    if (status === "error" && invalidField === name) {
      setStatus("idle");
      setError(null);
      setInvalidField(null);
    }
  };

  const fieldsDisabled = isBusy || !isConfigured;

  return (
    <div
      className="relative min-h-screen overflow-hidden"
      style={{ backgroundColor: bgPage }}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage: `
            radial-gradient(circle at 15% 30%, rgba(255,255,255,0.9) 0%, transparent 40%),
            radial-gradient(circle at 85% 70%, rgba(255,255,255,0.8) 0%, transparent 45%),
            radial-gradient(circle 1px at 20% 20%, rgba(0,0,0,0.06) 0%, transparent 100%),
            radial-gradient(circle 1px at 60% 80%, rgba(0,0,0,0.05) 0%, transparent 100%),
            radial-gradient(circle 1px at 80% 30%, rgba(0,0,0,0.05) 0%, transparent 100%)
          `,
        }}
      />

      <Header />

      <main id="main-content" className="relative mx-auto max-w-2xl px-4 py-28 sm:px-6 lg:px-8">
        <Reveal
          entrance
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-10 text-center"
        >
          <span
            className="mb-5 inline-block rounded-full bg-white px-4 py-1.5 text-sm font-medium"
            style={{ color: textPrimary }}
          >
            Contact
          </span>

          <h1
            className="mb-4 text-3xl font-bold md:text-4xl"
            style={{ color: textPrimary }}
          >
            Get in <span className="font-serif font-normal italic">Touch</span>
          </h1>

          <p className="text-base md:text-lg" style={{ color: textSecondary }}>
            Open to conversations about product design roles, <br />
            collaboration, and opportunities.
          </p>
        </Reveal>

        <Reveal
          as="form"
          entrance
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          onSubmit={handleSubmit}
          noValidate
          className="focus-reveal rounded-3xl bg-white p-6 md:p-8"
          style={{ boxShadow: "0 2px 5px rgba(0, 0, 0, 0.06)" }}
        >
          {!isConfigured && (
            <p className="mb-5 text-sm" style={{ color: textSecondary }}>
              The contact form is unavailable.{" "}
              {emailLink}.
            </p>
          )}
          {/* Honeypot — hidden from real users, attracts bots */}
          <input
            type="text"
            name="website"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
            autoComplete="off"
            hidden
          />

          <div className="mb-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="contact-name"
                className="mb-2 block text-sm font-semibold"
                style={{ color: textPrimary }}
              >
                Your Name
              </label>
              <input
                id="contact-name"
                aria-invalid={invalidField === "name" || undefined}
                aria-describedby={invalidField === "name" ? "contact-name-error" : undefined}
                name="name"
                type="text"
                required
                placeholder="Full name"
                value={formData.name}
                onChange={handleChange}
                disabled={fieldsDisabled}
                className={fieldClass}
                style={fieldStyle}
              />
              {invalidField === "name" && (
                <p id="contact-name-error" role="alert" className="mt-2 text-sm text-red-700">{error?.message}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="mb-2 block text-sm font-semibold"
                style={{ color: textPrimary }}
              >
                Email Address
              </label>
              <input
                id="contact-email"
                aria-invalid={invalidField === "email" || undefined}
                aria-describedby={invalidField === "email" ? "contact-email-error" : undefined}
                name="email"
                type="email"
                required
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
                disabled={fieldsDisabled}
                className={fieldClass}
                style={fieldStyle}
              />
              {invalidField === "email" && (
                <p id="contact-email-error" role="alert" className="mt-2 text-sm text-red-700">{error?.message}</p>
              )}
            </div>
          </div>

          <div className="mb-6">
            <label
              htmlFor="contact-message"
              className="mb-2 block text-sm font-semibold"
              style={{ color: textPrimary }}
            >
              Message
            </label>
            <textarea
              id="contact-message"
              aria-invalid={invalidField === "message" || undefined}
              aria-describedby={invalidField === "message" ? "contact-message-error" : undefined}
              name="message"
              required
              rows={5}
              placeholder="What's on your mind?"
              value={formData.message}
              onChange={handleChange}
              disabled={fieldsDisabled}
              className={cn("min-h-[120px] resize-y", fieldClass)}
              style={fieldStyle}
            />
            {invalidField === "message" && (
              <p id="contact-message-error" role="alert" className="mt-2 text-sm text-red-700">{error?.message}</p>
            )}
          </div>

          <div role="status" aria-live="polite" aria-atomic="true">
            {status === "success" && (
              <div className="mb-4 rounded-xl bg-green-50 px-4 py-3 text-center">
                <p className="text-sm font-medium text-green-700">
                  Message sent.
                </p>
              </div>
            )}
          </div>

          <div className={cn(
            (showFormError || showSlowSend) && "mb-4 rounded-xl px-4 py-3 text-center text-sm",
            showFormError && "bg-red-50 text-red-700",
            showSlowSend && "bg-gray-100 text-secondary",
          )}>
            <div role={invalidField ? undefined : "alert"} aria-atomic="true">
              {showFormError && <p className="font-medium">{error?.message}</p>}
            </div>
            <div aria-live="polite" aria-atomic="true">
              {showSlowSend && <p className="font-medium">This is taking longer than expected.</p>}
            </div>
            {(error?.offerDirectEmail || showSlowSend) && (
              <p className="mt-1">{emailLink}</p>
            )}
          </div>

          <Button
            ref={submitButton}
            type="submit"
            size="lg"
            disabled={fieldsDisabled}
            aria-disabled={!canSubmit || undefined}
            className="h-11 w-full rounded-full text-base font-medium aria-disabled:cursor-not-allowed aria-disabled:opacity-50"
          >
            {isBusy ? (
              <span className="flex items-center justify-center gap-2">
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                {status === "verifying" ? "Verifying..." : "Sending..."}
              </span>
            ) : retrySeconds > 0 ? (
              `Send again in ${retrySeconds}s`
            ) : (
              "Send Message"
            )}
          </Button>
          {status === "verifying" && (
            <Button
              ref={cancelButton}
              type="button"
              variant="textAction"
              className="mt-3 h-auto w-full rounded-full border-0 px-0 py-2 text-sm font-normal"
              onClick={() => recaptcha.current.cancel()}
            >
              Cancel verification
            </Button>
          )}
        </Reveal>
      </main>
      {/* Keep Google's fixed badge outside transformed animation containers. */}
      {isConfigured && <InvisibleRecaptcha ref={recaptcha} siteKey={captchaSiteKey} />}
    </div>
  );
}
