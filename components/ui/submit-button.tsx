import React, { ReactNode } from "react";
import { Button } from "./button";
import { cn } from "@/lib/utils";
import { SpinningLoader } from "./spinning-loader";

const SubmitButton = ({
  isSubmitting,
  children,
  className,
  disabled,
  onClick,
}: {
  isSubmitting: boolean;
  children: ReactNode;
  className?: string;
  disabled?: boolean;
  onClick?: () => void;
}) => {
  return (
    <Button
      type="submit"
      className={cn(
        "w-fit rounded-sm px-6 py-5 cursor-pointer text-base font-bold",
        className
      )}
      disabled={isSubmitting || disabled}
      onClick={onClick}
    >
      {children}
      {isSubmitting && <SpinningLoader />}
    </Button>
  );
};

export default SubmitButton;
