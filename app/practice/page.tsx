"use client";

import { useEffect } from "react";

export default function PracticeRedirect() {
  useEffect(() => {
    window.location.replace("/#about");
  }, []);
  return null;
}
