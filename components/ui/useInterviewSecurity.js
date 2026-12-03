"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function useInterviewSecurity(interviewId) {
  const router = useRouter();

  const terminateInterview = (reason) => {
    alert("Interview Terminated!\nReason: " + reason);
    document.exitFullscreen?.();
    router.replace("/dashboard");
  };
  console.log("Interview security hook loaded");


  useEffect(() => {
    // Enforce fullscreen
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    }

    const handleVisibility = () => {
      if (document.hidden) terminateInterview("Tab switched");
    };

    const handleBlur = () => terminateInterview("Window switched");

    const handleFullscreen = () => {
      if (!document.fullscreenElement)
        terminateInterview("Exited fullscreen");
    };

    const handleKeys = (e) => {
      if (
        e.key === "F5" ||
        (e.ctrlKey && e.key === "r") ||
        (e.ctrlKey && e.shiftKey && e.key === "I")
      ) {
        e.preventDefault();
        terminateInterview("Restricted key pressed");
      }
    };

    document.addEventListener("visibilitychange", handleVisibility);
    window.addEventListener("blur", handleBlur);
    document.addEventListener("fullscreenchange", handleFullscreen);
    window.addEventListener("keydown", handleKeys);

    window.history.pushState(null, "", window.location.href);
    window.onpopstate = () =>
      terminateInterview("Back button detected");

    return () => {
      document.removeEventListener("visibilitychange", handleVisibility);
      window.removeEventListener("blur", handleBlur);
      document.removeEventListener("fullscreenchange", handleFullscreen);
      window.removeEventListener("keydown", handleKeys);
    };
  }, []);
}
