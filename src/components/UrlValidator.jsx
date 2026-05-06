import { useEffect, useId, useMemo, useState } from "react";

function isValidHttpUrl(value) {
  const trimmedValue = value.trim();

  if (!trimmedValue || trimmedValue.includes(" ")) {
    return false;
  }

  try {
    const url = new URL(trimmedValue);
    const hasValidProtocol =
      url.protocol === "http:" || url.protocol === "https:";
    const hasHostname = Boolean(url.hostname);
    const looksLikePublicUrl =
      url.hostname === "localhost" || url.hostname.includes(".");

    return hasValidProtocol && hasHostname && looksLikePublicUrl;
  } catch {
    return false;
  }
}

function UrlValidator({
  label = "Website URL",
  placeholder = "https://example.com",
  initialValue = "",
  required = false,
  disabled = false,
  validateOnMount = false,
  showHint = true,
  validMessage = "Valid URL",
  invalidMessage = "Enter a valid URL starting with http:// or https://",
  hint = "Use a full URL like https://example.com",
  onChange,
  onValidationChange,
  className = "",
  inputClassName = "",
  id,
  name = "url",
}) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const hintId = `${inputId}-hint`;
  const feedbackId = `${inputId}-feedback`;

  const [value, setValue] = useState(initialValue);
  const [touched, setTouched] = useState(validateOnMount);

  useEffect(() => {
    setValue(initialValue);
  }, [initialValue]);

  useEffect(() => {
    if (validateOnMount) {
      setTouched(true);
    }
  }, [validateOnMount]);

  const trimmedValue = value.trim();
  const hasValue = trimmedValue.length > 0;
  const isValid = hasValue ? isValidHttpUrl(trimmedValue) : false;
  const hasError = touched && ((required && !hasValue) || (hasValue && !isValid));

  const message = useMemo(() => {
    if (!touched) {
      return "";
    }

    if (required && !hasValue) {
      return "URL is required";
    }

    if (!hasValue) {
      return "";
    }

    return isValid ? validMessage : invalidMessage;
  }, [touched, required, hasValue, isValid, validMessage, invalidMessage]);

  useEffect(() => {
    if (typeof onValidationChange === "function") {
      onValidationChange({
        isValid: hasValue ? isValid : !required,
        value: trimmedValue,
        hasValue,
      });
    }
  }, [hasValue, isValid, onValidationChange, required, trimmedValue]);

  const handleChange = (event) => {
    const nextValue = event.target.value;

    setValue(nextValue);
    if (!touched) {
      setTouched(true);
    }

    if (typeof onChange === "function") {
      onChange(nextValue);
    }
  };

  const handleBlur = () => {
    setTouched(true);
  };

  return (
    <div className={className}>
      <label
        htmlFor={inputId}
        style={{ display: "block", marginBottom: "0.5rem", fontWeight: 600 }}
      >
        {label}
      </label>

      <input
        id={inputId}
        name={name}
        type="url"
        inputMode="url"
        autoComplete="url"
        spellCheck={false}
        value={value}
        placeholder={placeholder}
        disabled={disabled}
        required={required}
        onChange={handleChange}
        onBlur={handleBlur}
        aria-invalid={hasError}
        aria-describedby={`${showHint ? hintId : ""} ${message ? feedbackId : ""}`.trim()}
        className={inputClassName}
        style={{
          width: "100%",
          padding: "0.75rem 0.875rem",
          borderRadius: "0.5rem",
          border: `1px solid ${hasError ? "#d92d20" : "#d0d5dd"}`,
          outline: "none",
          fontSize: "1rem",
          boxSizing: "border-box",
        }}
      />

      {showHint && (
        <p
          id={hintId}
          style={{ marginTop: "0.5rem", marginBottom: 0, color: "#475467", fontSize: "0.875rem" }}
        >
          {hint}
        </p>
      )}

      {message && (
        <p
          id={feedbackId}
          role={hasError ? "alert" : "status"}
          style={{
            marginTop: "0.5rem",
            marginBottom: 0,
            color: hasError ? "#d92d20" : "#067647",
            fontSize: "0.875rem",
            fontWeight: 500,
          }}
        >
          {message}
        </p>
      )}
    </div>
  );
}

export default UrlValidator;

