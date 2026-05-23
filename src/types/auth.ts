import React from "react";

/** Shared outlet context for the /recover route tree. */
export interface RecoverContextType {
  isVerified: boolean;
  setIsVerified: React.Dispatch<React.SetStateAction<boolean>>;
  resetToken: string | null;
  setResetToken: React.Dispatch<React.SetStateAction<string | null>>;
}
