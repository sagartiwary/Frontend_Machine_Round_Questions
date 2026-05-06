import { useState } from "react";
import { useForm } from "react-hook-form";
import mockUsers from "../data/mockUsers.json";

function validateEmail(email) {
  const trimmedEmail = email.trim();

  if (!trimmedEmail) {
    return "Email is required.";
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(trimmedEmail)) {
    return "Enter a valid email address.";
  }

  return "";
}

function validatePassword(password) {
  if (!password) {
    return "Password is required.";
  }

  if (password.length < 8) {
    return "Password must be at least 8 characters.";
  }

  if (!/[A-Z]/.test(password)) {
    return "Password must include at least one uppercase letter.";
  }

  if (!/[a-z]/.test(password)) {
    return "Password must include at least one lowercase letter.";
  }

  if (!/\d/.test(password)) {
    return "Password must include at least one number.";
  }

  if (!/[^A-Za-z0-9]/.test(password)) {
    return "Password must include at least one special character.";
  }

  return "";
}

function LoginPage() {
  const [serverError, setServerError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loginSuccess, setLoginSuccess] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      email: "",
      password: "",
      rememberMe: false,
    },
  });

  const handleFormSubmit = async (formValues) => {
    setIsSubmitting(true);
    setServerError("");
    setLoginSuccess(null);

    await new Promise((resolve) => {
      window.setTimeout(resolve, 900);
    });

    const user = mockUsers.find(
      (entry) =>
        entry.email.toLowerCase() === formValues.email.trim().toLowerCase() &&
        entry.password === formValues.password,
    );

    if (!user) {
      setServerError("Incorrect email or password. Please try again.");
      setIsSubmitting(false);
      return;
    }

    setLoginSuccess(
      `Welcome back, ${user.name}. You are signed in as ${user.role}.`,
    );
    setIsSubmitting(false);
  };

  return (
    <main className="login-page">
      <section className="login-hero">
        <div className="login-copy">
          <p className="login-eyebrow">Secure account access</p>
          <h1>Sign in to continue your work.</h1>
          <p className="login-description">
            A realistic login experience with proper form validation, loading
            states, and mock authentication powered by a local JSON placeholder.
          </p>

          <div className="login-demo-card">
            <p className="demo-title">Demo credentials</p>
            <p>Email: demo@company.com</p>
            <p>Password: Demo@12345</p>
          </div>
        </div>
      </section>

      <section className="login-panel" aria-label="Login form section">
        <form
          className="login-card"
          onSubmit={handleSubmit(handleFormSubmit)}
          noValidate
        >
          <div className="login-card-header">
            <h2>Welcome back</h2>
            <p>Use your email and password to sign in securely.</p>
          </div>

          <div className="field-group">
            <label htmlFor="email">Email address</label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="name@company.com"
              aria-invalid={Boolean(errors.email)}
              aria-describedby="email-error"
              {...register("email", {
                validate: validateEmail,
                onChange: () => {
                  setServerError("");
                  setLoginSuccess(null);
                },
              })}
            />
            <p id="email-error" className="field-error">
              {errors.email?.message ?? ""}
            </p>
          </div>

          <div className="field-group">
            <div className="password-label-row">
              <label htmlFor="password">Password</label>
              <button type="button" className="text-button">
                Forgot password?
              </button>
            </div>

            <div className="password-input-wrap">
              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                placeholder="Enter your password"
                aria-invalid={Boolean(errors.password)}
                aria-describedby="password-error password-help"
                {...register("password", {
                  validate: validatePassword,
                  onChange: () => {
                    setServerError("");
                    setLoginSuccess(null);
                  },
                })}
              />
              <button
                type="button"
                className="toggle-password-button"
                onClick={() => setShowPassword((current) => !current)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>

            <p id="password-help" className="field-help">
              Minimum 8 characters with uppercase, lowercase, number, and
              special character.
            </p>
            <p id="password-error" className="field-error">
              {errors.password?.message ?? ""}
            </p>
          </div>

          <div className="login-options">
            <label className="checkbox-row" htmlFor="rememberMe">
              <input
                id="rememberMe"
                name="rememberMe"
                type="checkbox"
                {...register("rememberMe", {
                  onChange: () => {
                    setServerError("");
                    setLoginSuccess(null);
                  },
                })}
              />
              <span>Remember me</span>
            </label>
          </div>

          {serverError && (
            <div className="form-message error-message" role="alert">
              {serverError}
            </div>
          )}

          {loginSuccess && (
            <div className="form-message success-message" role="status">
              {loginSuccess}
            </div>
          )}

          <button
            type="submit"
            className="primary-button"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Signing in..." : "Sign in"}
          </button>

          <p className="signup-text">
            Don&apos;t have an account? <button type="button" className="text-button">Create one</button>
          </p>
        </form>
      </section>
    </main>
  );
}

export default LoginPage;
