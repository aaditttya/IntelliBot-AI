import { useState } from "react";
import {
  FiArrowLeft,
  FiEye,
  FiEyeOff,
  FiLock,
  FiMail,
} from "react-icons/fi";
import {
  Link,
  useNavigate,
} from "react-router-dom";
import toast from "react-hot-toast";

import apiClient from "../../api/apiClient";
import "./Login.css";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));

    setErrors((previousErrors) => ({
      ...previousErrors,
      [name]: "",
      form: "",
    }));
  };

  const validateForm = () => {
    const validationErrors = {};

    const trimmedEmail = formData.email.trim();

    if (!trimmedEmail) {
      validationErrors.email =
        "Email address is required.";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)
    ) {
      validationErrors.email =
        "Enter a valid email address.";
    }

    if (!formData.password) {
      validationErrors.password =
        "Password is required.";
    }

    return validationErrors;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (isSubmitting) {
      return;
    }

    const validationErrors = validateForm();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    const loginData = {
      email: formData.email.trim(),
      password: formData.password,
    };

    try {
      const response = await apiClient.post(
        "/auth/login",
        loginData,
      );

      const accessToken =
        response.data?.access_token;

      if (!accessToken) {
        throw new Error(
          "Access token was not returned by the server.",
        );
      }

      localStorage.setItem(
        "intellibot_access_token",
        accessToken,
      );

      if (rememberMe) {
        localStorage.setItem(
          "intellibot_remember_email",
          loginData.email,
        );
      } else {
        localStorage.removeItem(
          "intellibot_remember_email",
        );
      }

      toast.success("Signed in successfully.");

      navigate("/app", {
  replace: true,
});
    } catch (error) {
      console.error("Login error:", error);

      let backendMessage =
        "Unable to sign in. Please try again.";

      const errorDetail =
        error.response?.data?.detail;

      if (typeof errorDetail === "string") {
        backendMessage = errorDetail;
      } else if (
        Array.isArray(errorDetail) &&
        errorDetail.length > 0
      ) {
        backendMessage =
          errorDetail[0]?.msg ||
          "Please check your login details.";
      } else if (!error.response) {
        backendMessage =
          "Cannot connect to the backend server.";
      }

      setErrors({
        form: backendMessage,
      });

      toast.error(backendMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="login-page">
      <div className="login-background-glow login-glow-one" />
      <div className="login-background-glow login-glow-two" />

      <Link to="/" className="login-back-link">
        <FiArrowLeft />
        Back to home
      </Link>

      <section className="login-container">
        <div className="login-brand-panel">
          <Link to="/" className="login-logo">
            IntelliBot
            <span>AI</span>
          </Link>

          <div className="login-brand-content">
            <p className="login-label">
              Secure AI workspace
            </p>

            <h1>
              Welcome back to your
              <span> intelligent assistant</span>
            </h1>

            <p>
              Access private conversations, AI memory,
              document intelligence and real-time assistant
              responses from one secure workspace.
            </p>
          </div>

          <div className="login-status">
            <span className="login-status-indicator" />

            <div>
              <strong>System operational</strong>
              <p>Local AI services are ready</p>
            </div>
          </div>
        </div>

        <div className="login-form-panel">
          <div className="login-form-heading">
            <p>Account access</p>

            <h2>Sign in</h2>

            <span>
              Enter your registered credentials to continue.
            </span>
          </div>

          <form
            className="login-form"
            onSubmit={handleSubmit}
            noValidate
          >
            <div className="login-form-group">
              <label htmlFor="email">
                Email address
              </label>

              <div
                className={`login-input-wrapper ${
                  errors.email
                    ? "login-input-error"
                    : ""
                }`}
              >
                <FiMail />

                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  autoComplete="email"
                  disabled={isSubmitting}
                />
              </div>

              {errors.email && (
                <p className="login-error-message">
                  {errors.email}
                </p>
              )}
            </div>

            <div className="login-form-group">
              <label htmlFor="password">
                Password
              </label>

              <div
                className={`login-input-wrapper ${
                  errors.password
                    ? "login-input-error"
                    : ""
                }`}
              >
                <FiLock />

                <input
                  id="password"
                  name="password"
                  type={
                    showPassword
                      ? "text"
                      : "password"
                  }
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  disabled={isSubmitting}
                />

                <button
                  type="button"
                  className="password-visibility-button"
                  onClick={() =>
                    setShowPassword(
                      (currentValue) =>
                        !currentValue,
                    )
                  }
                  aria-label={
                    showPassword
                      ? "Hide password"
                      : "Show password"
                  }
                  disabled={isSubmitting}
                >
                  {showPassword
                    ? <FiEyeOff />
                    : <FiEye />}
                </button>
              </div>

              {errors.password && (
                <p className="login-error-message">
                  {errors.password}
                </p>
              )}
            </div>

            <div className="login-options">
              <label className="remember-option">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  disabled={isSubmitting}
                  onChange={(event) =>
                    setRememberMe(
                      event.target.checked,
                    )
                  }
                />

                <span>Remember me</span>
              </label>

              <button
                type="button"
                className="forgot-password-button"
                disabled={isSubmitting}
                onClick={() =>
                  toast(
                    "Password recovery will be added later.",
                  )
                }
              >
                Forgot password?
              </button>
            </div>

            {errors.form && (
              <p
                className="login-form-error"
                role="alert"
              >
                {errors.form}
              </p>
            )}

            <button
              type="submit"
              className="login-submit-button"
              disabled={isSubmitting}
            >
              {isSubmitting
                ? "Signing in..."
                : "Sign in to IntelliBot AI"}
            </button>
          </form>

          <p className="login-register-text">
            Don&apos;t have an account?
            <Link to="/register">
              {" "}
              Create account
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}

export default Login;