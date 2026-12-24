import { useState, type FormEvent } from "react";
import axios from "axios";
import { login, register } from "../api/authService";
import type { LoginRequest, RegisterRequest } from "../models/auth";
import { useAuth } from "../context/AuthContext";
import { useTranslation } from "../i18n";
import "./AuthModal.css";

type AuthMode = "login" | "register";

interface AuthModalProps {
  onDismiss: () => void;
}

const AuthModal = ({ onDismiss }: AuthModalProps) => {
  const [mode, setMode] = useState<AuthMode>("login");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const { setCurrentUser } = useAuth();
  const { t } = useTranslation();

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    if (mode === "register") {
      if (password !== confirmPassword) {
        setError(t("passwordMismatch"));
        return;
      }

      if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/.test(password)) {
        setError(t("passwordRequirements"));
        return;
      }
    }

    setSubmitting(true);
    try {
      const response = mode === "login"
        ? await login({ email, password } satisfies LoginRequest)
        : await register({
            firstName,
            lastName,
            email,
            password,
            confirmPassword,
          } satisfies RegisterRequest);

      setCurrentUser(response.user);
      onDismiss();
    } catch (requestError) {
      if (axios.isAxiosError(requestError) && !requestError.response) {
        setError(t("connectionError"));
      } else {
        setError(mode === "login" ? t("loginFailed") : t("registerFailed"));
      }
    } finally {
      setSubmitting(false);
    }
  };

  const changeMode = (nextMode: AuthMode) => {
    setMode(nextMode);
    setError("");
  };

  return (
    <div className="auth-backdrop">
      <section
        className="auth-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="auth-title"
      >
        <div className="auth-brand-mark" aria-hidden="true">
          <svg viewBox="0 0 24 24"><path d="M3 11.2 12 4l9 7.2M5.5 9.8V20h13V9.8M9.5 20v-6h5v6" /></svg>
        </div>
        <h1 id="auth-title">{t("welcomeBack")}</h1>
        <p className="auth-intro">{t("authPrompt")}</p>

        <div className="auth-tabs" role="tablist" aria-label={t("account")}>
          <button
            type="button"
            className={mode === "login" ? "auth-tab selected" : "auth-tab"}
            role="tab"
            aria-selected={mode === "login"}
            onClick={() => changeMode("login")}
          >
            {t("loginTab")}
          </button>
          <button
            type="button"
            className={mode === "register" ? "auth-tab selected" : "auth-tab"}
            role="tab"
            aria-selected={mode === "register"}
            onClick={() => changeMode("register")}
          >
            {t("registerTab")}
          </button>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          {mode === "register" && (
            <div className="auth-name-fields">
              <label>
                {t("firstName")}
                <input
                  type="text"
                  name="firstName"
                  autoComplete="given-name"
                  maxLength={50}
                  value={firstName}
                  onChange={(event) => setFirstName(event.target.value)}
                  required
                />
              </label>
              <label>
                {t("lastName")}
                <input
                  type="text"
                  name="lastName"
                  autoComplete="family-name"
                  maxLength={50}
                  value={lastName}
                  onChange={(event) => setLastName(event.target.value)}
                  required
                />
              </label>
            </div>
          )}
          <label>
            {t("email")}
            <input
              type="email"
              name="email"
              autoComplete="email"
              autoFocus={mode === "login"}
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </label>
          <label>
            {t("password")}
            <input
              type="password"
              name="password"
              autoComplete={mode === "login" ? "current-password" : "new-password"}
              minLength={mode === "register" ? 8 : undefined}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </label>
          {mode === "register" && (
            <>
              <label>
                {t("confirmPassword")}
                <input
                  type="password"
                  name="confirmPassword"
                  autoComplete="new-password"
                  minLength={8}
                  value={confirmPassword}
                  onChange={(event) => setConfirmPassword(event.target.value)}
                  required
                />
              </label>
              <p className="auth-password-hint">{t("passwordHint")}</p>
            </>
          )}

          {error && <p className="auth-error" role="alert">{error}</p>}

          <button className="auth-submit" type="submit" disabled={submitting}>
            {submitting
              ? mode === "login" ? t("signingIn") : t("creatingAccount")
              : mode === "login" ? t("signIn") : t("registerTab")}
          </button>
        </form>

        <button className="auth-guest" type="button" onClick={onDismiss}>
          {t("continueAsGuest")}
        </button>
      </section>
    </div>
  );
};

export default AuthModal;
