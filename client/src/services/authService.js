import { auth } from "../firebase/config";
import {
  RecaptchaVerifier,
  signInWithPhoneNumber,
} from "firebase/auth";

let confirmationResult = null;

// Setup invisible reCAPTCHA
export const setupRecaptcha = (buttonId) => {
  if (!window.recaptchaVerifier) {
    window.recaptchaVerifier = new RecaptchaVerifier(auth, buttonId, {
      size: "invisible",
      callback: () => {},
      "expired-callback": () => {
        window.recaptchaVerifier = null;
      },
    });
  }
};

// Send OTP to phone number
export const sendOTP = async (phoneNumber) => {
  try {
    setupRecaptcha("send-otp-btn");
    const appVerifier = window.recaptchaVerifier;
    confirmationResult = await signInWithPhoneNumber(
      auth,
      phoneNumber,
      appVerifier
    );
    sessionStorage.setItem("phone", phoneNumber);
    return { success: true };
  } catch (error) {
    window.recaptchaVerifier = null;
    return { success: false, error: getFriendlyError(error.code) };
  }
};

// Verify the OTP
export const verifyOTP = async (otp) => {
  if (!confirmationResult) {
    return { success: false, error: "Session expired. Please resend OTP." };
  }
  try {
    const userCredential = await confirmationResult.confirm(otp);
    const user = userCredential.user;
    return { success: true, user };
  } catch (error) {
    return { success: false, error: getFriendlyError(error.code) };
  }
};

// Friendly Firebase error messages
const getFriendlyError = (code) => {
  const errors = {
    "auth/invalid-phone-number": "Invalid phone number. Please check and retry.",
    "auth/too-many-requests": "Too many attempts. Please try again later.",
    "auth/invalid-verification-code": "Wrong OTP. Please try again.",
    "auth/code-expired": "OTP expired. Please resend OTP.",
    "auth/missing-phone-number": "Phone number is required.",
    "auth/network-request-failed": "Network error. Check your connection.",
  };
  return errors[code] || "Something went wrong. Please try again.";
};

export const getStoredPhone = () => sessionStorage.getItem("phone") || "";

export const signOut = () => auth.signOut();
