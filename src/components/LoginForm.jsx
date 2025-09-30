import React from "react";

const LoginForm = ({
  title,
  emailPlaceholder,
  passwordPlaceholder,
  buttonText,
  onLogin,
}) => {
  return (
    <div className="bg-white shadow-md rounded p-6">
      <h2 className="text-xl font-bold mb-4">{title}</h2>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onLogin();
        }}
        className="space-y-4"
      >
        <input
          type="email"
          placeholder={emailPlaceholder}
          className="w-full p-2 border rounded"
          required
        />
        <input
          type="password"
          placeholder={passwordPlaceholder}
          className="w-full p-2 border rounded"
          required
        />
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded"
        >
          {buttonText}
        </button>
      </form>
    </div>
  );
};

export default LoginForm;
