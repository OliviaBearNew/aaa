import React from "react";

type InputProps = {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: "text" | "number";
  fullWidth?: boolean;
  multiline?: boolean;
  rows?: number;
};

export const Input: React.FC<InputProps> = ({
  value,
  onChange,
  placeholder,
  type = "text",
  fullWidth = true,
  multiline = false,
  rows = 3,
}) => {
  const style: React.CSSProperties = {
    width: fullWidth ? "100%" : "auto",
    padding: "0.875rem 1rem",
    background: "var(--color-bg)",
    border: "2px solid var(--color-border)",
    borderRadius: "var(--radius)",
    color: "var(--color-text)",
    fontSize: "1rem",
    transition: "border-color 0.2s",
  };

  const focusStyle = {
    borderColor: "var(--color-primary)",
  };

  if (multiline) {
    return (
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={rows}
        style={{ ...style, resize: "vertical", fontFamily: "inherit" }}
        onFocus={(e) => (e.target.style.borderColor = focusStyle.borderColor)}
        onBlur={(e) => (e.target.style.borderColor = "var(--color-border)")}
      />
    );
  }

  return (
    <input
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      style={style}
      onFocus={(e) => (e.target.style.borderColor = focusStyle.borderColor)}
      onBlur={(e) => (e.target.style.borderColor = "var(--color-border)")}
    />
  );
};


