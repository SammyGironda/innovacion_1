import { InputHTMLAttributes, forwardRef } from "react";
import { AlertCircle } from "lucide-react";

interface FormInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const FormInput = forwardRef<HTMLInputElement, FormInputProps>(
  ({ label, error, className = "", ...props }, ref) => {
    return (
      <div className="flex flex-col gap-1.5 w-full">
        {label && (
          <label htmlFor={props.id} className="text-foreground">
            {label}
          </label>
        )}
        <input
          ref={ref}
          className={`px-4 py-2.5 bg-input-background border border-border rounded-lg 
            focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent
            disabled:opacity-50 disabled:cursor-not-allowed
            placeholder:text-muted-foreground
            transition-all ${error ? "border-destructive focus:ring-destructive" : ""} ${className}`}
          {...props}
        />
        {error && (
          <div className="flex items-center gap-1.5 text-destructive">
            <AlertCircle className="size-4" />
            <span className="text-sm">{error}</span>
          </div>
        )}
      </div>
    );
  }
);

FormInput.displayName = "FormInput";
