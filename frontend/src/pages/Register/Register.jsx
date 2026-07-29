import { useState } from "react";
import {
  FiArrowLeft,
  FiEye,
  FiEyeOff,
  FiLock,
  FiMail,
  FiUser,
} from "react-icons/fi";
import {
  Link,
  useNavigate,
} from "react-router-dom";
import toast from "react-hot-toast";
import apiClient from "../../api/apiClient";
import "./Register.css";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);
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

    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();

    if (!trimmedName) {
      validationErrors.name = "Full name is required.";
    } else if (trimmedName.length < 2) {
      validationErrors.name =
        "Full name must contain at least 2 characters.";
    }

    if (!trimmedEmail) {
      validationErrors.email = "Email address is required.";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)
    ) {
      validationErrors.email =
        "Enter a valid email address.";
    }

    if (!formData.password) {
      validationErrors.password = "Password is required.";
    } else if (formData.password.length < 8) {
      validationErrors.password =
        "Password must contain at least 8 characters.";
    } else if (
      !/[A-Z]/.test(formData.password) ||
      !/[a-z]/.test(formData.password) ||
      !/[0-9]/.test(formData.password)
    ) {
      validationErrors.password =
        "Use uppercase, lowercase and at least one number.";
    }

    if (!formData.confirmPassword) {
      validationErrors.confirmPassword =
        "Confirm your password.";
    } else if (
      formData.password !== formData.confirmPassword
    ) {
      validationErrors.confirmPassword =
        "Passwords do not match.";
    }

    if (!termsAccepted) {
      validationErrors.terms =
        "You must accept the terms and privacy policy.";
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

    const registrationData = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      password: formData.password,
    };

    try {
      await apiClient.post(
        "/auth/register",
        registrationData,
      );

      toast.success("Account created successfully.");

      navigate("/login");
    } catch (error) {
      console.error("Registration error:", error);

      let backendMessage =
        "Unable to create your account. Please try again.";

      const errorDetail = error.response?.data?.detail;

      if (typeof errorDetail === "string") {
        backendMessage = errorDetail;
      } else if (
        Array.isArray(errorDetail) &&
        errorDetail.length > 0
      ) {
        backendMessage =
          errorDetail[0]?.msg ||
          "Please check the entered information.";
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
    <main className="register-page">
      <div className="register-background-glow register-glow-one" />
      <div className="register-background-glow register-glow-two" />

      <Link to="/" className="register-back-link">
        <FiArrowLeft />
        Back to home
      </Link>

      <section className="register-container">
        <div className="register-brand-panel">
          <Link to="/" className="register-logo">
            IntelliBot
            <span>AI</span>
          </Link>

          <div className="register-brand-content">
            <p className="register-label">
              Create your workspace
            </p>

            <h1>
              Start building with your
              <span> private AI assistant</span>
            </h1>

            <p>
              Create an account to access secure conversations,
              document intelligence, persistent memory and
              real-time AI responses.
            </p>
          </div>

          <div className="register-benefits">
            <div>
              <span>01</span>
              <p>Secure JWT-based account access</p>
            </div>

            <div>
              <span>02</span>
              <p>Private AI conversations and memory</p>
            </div>

            <div>
              <span>03</span>
              <p>
                Document upload and intelligent retrieval
              </p>
            </div>
          </div>
        </div>

        <div className="register-form-panel">
          <div className="register-form-heading">
            <p>New account</p>

            <h2>Create account</h2>

            <span>
              Enter your details to create your IntelliBot AI
              workspace.
            </span>
          </div>

          <form
            className="register-form"
            onSubmit={handleSubmit}
            noValidate
          >
            <div className="register-form-group">
              <label htmlFor="name">
                Full name
              </label>

              <div
                className={`register-input-wrapper ${
                  errors.name
                    ? "register-input-error"
                    : ""
                }`}
              >
                <FiUser />

                <input
                  id="name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  autoComplete="name"
                  disabled={isSubmitting}
                />
              </div>

              {errors.name && (
                <p className="register-error-message">
                  {errors.name}
                </p>
              )}
            </div>

            <div className="register-form-group">
              <label htmlFor="email">
                Email address
              </label>

              <div
                className={`register-input-wrapper ${
                  errors.email
                    ? "register-input-error"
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
                <p className="register-error-message">
                  {errors.email}
                </p>
              )}
            </div>

            <div className="register-form-group">
              <label htmlFor="password">
                Password
              </label>

              <div
                className={`register-input-wrapper ${
                  errors.password
                    ? "register-input-error"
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
                  placeholder="Create a password"
                  autoComplete="new-password"
                  disabled={isSubmitting}
                />

                <button
                  type="button"
                  className="register-password-button"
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
                <p className="register-error-message">
                  {errors.password}
                </p>
              )}
            </div>

            <div className="register-form-group">
              <label htmlFor="confirmPassword">
                Confirm password
              </label>

              <div
                className={`register-input-wrapper ${
                  errors.confirmPassword
                    ? "register-input-error"
                    : ""
                }`}
              >
                <FiLock />

                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type={
                    showConfirmPassword
                      ? "text"
                      : "password"
                  }
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Confirm your password"
                  autoComplete="new-password"
                  disabled={isSubmitting}
                />

                <button
                  type="button"
                  className="register-password-button"
                  onClick={() =>
                    setShowConfirmPassword(
                      (currentValue) =>
                        !currentValue,
                    )
                  }
                  aria-label={
                    showConfirmPassword
                      ? "Hide confirmed password"
                      : "Show confirmed password"
                  }
                  disabled={isSubmitting}
                >
                  {showConfirmPassword
                    ? <FiEyeOff />
                    : <FiEye />}
                </button>
              </div>

              {errors.confirmPassword && (
                <p className="register-error-message">
                  {errors.confirmPassword}
                </p>
              )}
            </div>

            <label className="register-terms">
              <input
                type="checkbox"
                checked={termsAccepted}
                disabled={isSubmitting}
                onChange={(event) => {
                  setTermsAccepted(
                    event.target.checked,
                  );

                  setErrors(
                    (previousErrors) => ({
                      ...previousErrors,
                      terms: "",
                      form: "",
                    }),
                  );
                }}
              />

              <span>
                I agree to the terms of service and
                privacy policy.
              </span>
            </label>

            {errors.terms && (
              <p className="register-error-message">
                {errors.terms}
              </p>
            )}

            {errors.form && (
              <p
                className="register-form-error"
                role="alert"
              >
                {errors.form}
              </p>
            )}

            <button
              type="submit"
              className="register-submit-button"
              disabled={isSubmitting}
            >
              {isSubmitting
                ? "Creating account..."
                : "Create IntelliBot AI account"}
            </button>
          </form>

          <p className="register-login-text">
            Already have an account?
            <Link to="/login"> Sign in</Link>
          </p>
        </div>
      </section>
    </main>
  );
}

export default Register;