import { useState, useRef } from "react";
import Header from "./Header";
import { checkValidData } from "../util/validate";
import { auth } from "../componenets/firebase";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { loginBg } from "../util/constants";

const friendlyError = (code) => {
  switch (code) {
    case "auth/invalid-credential":
    case "auth/wrong-password":
    case "auth/user-not-found":
      return "Incorrect email or password. Please try again.";
    case "auth/email-already-in-use":
      return "An account with this email already exists. Try signing in.";
    case "auth/too-many-requests":
      return "Too many attempts. Please wait a moment and try again.";
    case "auth/network-request-failed":
      return "Network error. Check your connection and try again.";
    default:
      return "Something went wrong. Please try again.";
  }
};

const inputClass =
  "w-full h-14 px-4 rounded bg-neutral-900/70 border border-neutral-500 text-white placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-white focus:border-transparent";

const footerLinks = [
  "FAQ",
  "Help Centre",
  "Terms of Use",
  "Privacy",
  "Cookie Preferences",
  "Corporate Information",
];

const Login = () => {
  const [signIn, setSignIn] = useState(true);
  const [errorMessage, setMessage] = useState(null);
  const [loading, setLoading] = useState(false);

  const email = useRef(null);
  const password = useRef(null);
  const confirmPassword = useRef(null);

  const toggle = () => {
    setSignIn(!signIn);
    setMessage(null);
  };

  const handleMainClick = async () => {
    const emailValue = email.current.value.trim();
    const passwordValue = password.current.value;

    const message = checkValidData(emailValue, passwordValue);
    if (message) return setMessage(message);
    if (!signIn && passwordValue !== confirmPassword.current.value) {
      return setMessage("Passwords do not match.");
    }

    setMessage(null);
    setLoading(true);
    try {
      if (signIn) {
        await signInWithEmailAndPassword(auth, emailValue, passwordValue);
      } else {
        await createUserWithEmailAndPassword(auth, emailValue, passwordValue);
      }
    } catch (error) {
      setMessage(friendlyError(error.code));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col">
      <Header />
      <img
        src={loginBg}
        alt=""
        className="absolute inset-0 w-full h-full object-cover -z-10"
      />
      <div className="absolute inset-0 -z-10 bg-black/50 bg-gradient-to-b from-black/80 via-transparent to-black/80" />

      <main className="flex-1 flex items-start justify-center pt-24 md:pt-28 pb-16">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleMainClick();
          }}
          className="w-full max-w-[450px] bg-black md:bg-black/75 px-6 md:px-16 py-12 md:rounded-md"
        >
          <h1 className="font-bold text-3xl mb-7">
            {signIn ? "Sign In" : "Sign Up"}
          </h1>

          <div className="space-y-4">
            <input
              ref={email}
              type="email"
              placeholder="Email address"
              autoComplete="email"
              className={inputClass}
            />
            <input
              ref={password}
              type="password"
              placeholder="Password"
              autoComplete={signIn ? "current-password" : "new-password"}
              className={inputClass}
            />
            {!signIn && (
              <input
                ref={confirmPassword}
                type="password"
                placeholder="Confirm password"
                autoComplete="new-password"
                className={inputClass}
              />
            )}
          </div>

          {errorMessage && (
            <p className="mt-4 rounded bg-[#e87c03] px-4 py-3 text-sm">
              {errorMessage}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="mt-6 h-10 w-full rounded bg-netflix-red font-medium transition-colors hover:bg-netflix-redHover disabled:opacity-60"
          >
            {loading ? "Please wait..." : signIn ? "Sign In" : "Sign Up"}
          </button>

          {signIn && (
            <>
              <p className="my-4 text-center text-neutral-400">OR</p>
              <p className="text-center">
                <button type="button" className="hover:underline hover:text-neutral-300">
                  Forgot password?
                </button>
              </p>
              <label className="mt-6 flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  defaultChecked
                  className="h-4 w-4 accent-white"
                />
                <span>Remember me</span>
              </label>
            </>
          )}

          <p className="mt-6 text-neutral-400">
            {signIn ? "New to Netflix? " : "Already have an account? "}
            <button
              type="button"
              onClick={toggle}
              className="font-semibold text-white hover:underline"
            >
              {signIn ? "Sign up now." : "Sign in now."}
            </button>
          </p>
          <p className="mt-4 text-xs text-neutral-500">
            This page is protected by Google reCAPTCHA to ensure you're not a
            bot.
          </p>
        </form>
      </main>

      <footer className="bg-black/75 px-6 md:px-36 py-8 text-neutral-400 text-sm">
        <p className="mb-6">Questions? Contact us.</p>
        <ul className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-4xl">
          {footerLinks.map((link) => (
            <li key={link} className="underline cursor-pointer">
              {link}
            </li>
          ))}
        </ul>
      </footer>
    </div>
  );
};

export default Login;
