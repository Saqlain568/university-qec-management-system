"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { Label } from "@/components/ui/label";

interface Option {
  label: string;
  value: string;
}

interface AppSelectProps {
  label: string;
  placeholder: string;
  value: string;
  options: Option[];
  onValueChange: (value: string) => void;
  disabled?: boolean;
}

export default function AppSelect({
  label,
  placeholder,
  value,
  options,
  onValueChange,
  disabled = false,
}: AppSelectProps) {
  return (
    <div className="space-y-2">

      <Label>{label}</Label>

      <Select
        value={value}
        onValueChange={onValueChange}
        disabled={disabled}
      >
        <SelectTrigger className="w-full">
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>

        <SelectContent>

          {options.map((option) => (
            <SelectItem
              key={option.value}
              value={option.value}
            >
              {option.label}
            </SelectItem>
          ))}

        </SelectContent>

      </Select>

    </div>
  );
}