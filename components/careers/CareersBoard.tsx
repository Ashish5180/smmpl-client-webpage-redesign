"use client";

import React, { useMemo, useRef, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import PhoneInput from "react-phone-number-input";
import "react-phone-number-input/style.css";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, Check, ChevronDown, Paperclip, X } from "lucide-react";
import {
  CAREERS_CONFIG,
  RESUME_FILE_RULES,
  type CareerDepartment,
  type CareerRole,
} from "@/lib/careers-config";
import {
  CAREERS_DEFAULT_VALUES,
  careersZodResolver,
  validateResumeFile,
  type CareerFormValues,
} from "@/lib/careers-schema";
import { formatFileSize } from "@/lib/quote-schema";

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface CareersBoardProps {
  roles: CareerRole[];
  departments: readonly ("All" | CareerDepartment)[];
}

export function CareersBoard({ roles, departments }: CareersBoardProps) {
  const prefersReduced = useReducedMotion();
  const [selectedDept, setSelectedDept] = useState<"All" | CareerDepartment>(
    "All"
  );
  const [expandedRoleId, setExpandedRoleId] = useState<string | null>(
    roles[0]?._id ?? null
  );
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const nameInputRef = useRef<HTMLInputElement | null>(null);
  const formPanelRef = useRef<HTMLDivElement | null>(null);

  const filteredRoles = useMemo(() => {
    if (selectedDept === "All") return roles;
    return roles.filter((r) => r.department === selectedDept);
  }, [roles, selectedDept]);

  const roleOptions = useMemo(
    () => [
      ...roles.map((r) => `${r.title} (${r.code})`),
      CAREERS_CONFIG.generalRoleLabel,
    ],
    [roles]
  );

  const {
    register,
    control,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CareerFormValues>({
    resolver: careersZodResolver,
    defaultValues: {
      ...CAREERS_DEFAULT_VALUES,
      role: roleOptions[0] ?? CAREERS_CONFIG.generalRoleLabel,
    },
    mode: "onTouched",
  });

  const phoneValue = useWatch({ control, name: "phone" }) ?? "";
  const selectedRoleLabel = useWatch({ control, name: "role" }) ?? "";
  const noteValue = useWatch({ control, name: "note" }) ?? "";

  const nameRegistration = register("name");

  const handleSelectRoleToApply = (role: CareerRole) => {
    setValue("role", `${role.title} (${role.code})`, {
      shouldValidate: true,
    });
    setSubmittedRef(null);
    setSubmitError(null);

    if (formPanelRef.current) {
      const rect = formPanelRef.current.getBoundingClientRect();
      if (rect.top < 80 || rect.top > window.innerHeight - 160) {
        formPanelRef.current.scrollIntoView({
          behavior: prefersReduced ? "auto" : "smooth",
          block: "start",
        });
      }
    }
    setTimeout(() => {
      nameInputRef.current?.focus();
    }, 120);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const err = validateResumeFile(file);
    if (err) {
      setFileError(err);
      setResumeFile(null);
      e.target.value = "";
      return;
    }
    setFileError(null);
    setResumeFile(file);
  };

  const handleRemoveFile = () => {
    setResumeFile(null);
    setFileError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const onSubmit = async (values: CareerFormValues) => {
    setSubmitError(null);
    const body = new FormData();
    body.set("role", values.role);
    body.set("name", values.name);
    body.set("email", values.email);
    body.set("phone", values.phone);
    body.set("experience", values.experience);
    body.set("note", values.note);
    body.set("website", values.website);
    if (resumeFile) {
      body.set("resume", resumeFile);
    }

    try {
      const res = await fetch("/api/careers", {
        method: "POST",
        body,
      });
      const json = (await res.json()) as {
        ok?: boolean;
        reference?: string;
        error?: string;
      };
      if (!res.ok || !json.ok) {
        setSubmitError(
          json.error || "Unable to submit application. Please try again."
        );
        return;
      }
      setSubmittedRef(json.reference || "Received");
      setResumeFile(null);
      reset({
        ...CAREERS_DEFAULT_VALUES,
        role: values.role,
      });
    } catch {
      setSubmitError("Network error while sending application. Please retry.");
    }
  };

  const inputBase =
    "w-full h-11 px-3.5 rounded-xl border bg-paper text-sm text-ink placeholder:text-neutral-400 transition-colors focus-visible:outline-2 focus-visible:outline-brand-action";

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
      {/* LEFT (7/12): Open Positions Ledger + Hiring Process */}
      <div className="lg:col-span-7 space-y-16">
        <div>
          {/* Department Tabs */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-line">
            <div
              role="tablist"
              aria-label="Filter open roles by department"
              className="flex flex-wrap items-center gap-6"
            >
              {departments.map((dept) => {
                const count =
                  dept === "All"
                    ? roles.length
                    : roles.filter((r) => r.department === dept).length;
                const isSelected = selectedDept === dept;

                return (
                  <button
                    key={dept}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedDept(dept)}
                    className={`relative pb-3.5 text-sm font-medium transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-brand-action focus-visible:outline-offset-4 ${
                      isSelected ? "text-ink" : "text-muted hover:text-ink"
                    }`}
                  >
                    <span>{dept}</span>
                    <span className="ml-1.5 font-mono text-xs text-muted tabular-nums">
                      {count}
                    </span>
                    {isSelected && (
                      <motion.span
                        layoutId="careers-dept-underline"
                        transition={
                          prefersReduced
                            ? { duration: 0.05 }
                            : { duration: 0.25, ease: EASE_OUT }
                        }
                        className="absolute inset-x-0 -bottom-px h-[2px] bg-brand"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Roles Accordion Ledger */}
          <ul className="divide-y divide-line border-b border-line">
            {filteredRoles.map((role) => {
              const isExpanded = expandedRoleId === role._id;
              const isSelectedForForm =
                selectedRoleLabel === `${role.title} (${role.code})`;
              const panelId = `career-role-panel-${role._id}`;

              return (
                <li key={role._id} className="relative">
                  {/* Left 2px active selection marker */}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute left-0 top-5 bottom-5 w-[2px] bg-brand transition-transform duration-200 origin-top ${
                      isSelectedForForm ? "scale-y-100" : "scale-y-0"
                    }`}
                  />

                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    aria-controls={panelId}
                    onClick={() =>
                      setExpandedRoleId((prev) =>
                        prev === role._id ? null : role._id
                      )
                    }
                    className={`w-full py-6 ${
                      isSelectedForForm ? "pl-4" : ""
                    } flex items-start justify-between gap-4 text-left transition-[padding] duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-brand-action focus-visible:outline-offset-[-2px]`}
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-muted">
                        <span className="text-brand-dark font-medium tabular-nums">
                          {role.code}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{role.department}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{role.experience}</span>
                      </div>

                      <h3 className="mt-2 font-heading font-semibold text-ink text-xl sm:text-2xl tracking-tight">
                        {role.title}
                      </h3>

                      <p className="mt-1 text-sm text-neutral-600 font-body">
                        {role.location} · {role.employmentType}
                      </p>
                    </div>

                    <ChevronDown
                      className={`w-5 h-5 text-muted shrink-0 mt-2 transition-transform duration-200 ${
                        isExpanded ? "rotate-180 text-ink" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isExpanded && (
                    <div
                      id={panelId}
                      className={`pb-7 space-y-5 ${
                        isSelectedForForm ? "pl-4" : ""
                      }`}
                    >
                      <p className="text-neutral-700 text-sm sm:text-base leading-relaxed font-body max-w-[60ch]">
                        {role.summary}
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                        <div>
                          <h4 className="font-mono text-xs text-muted uppercase tracking-wider mb-2.5">
                            Day-to-day scope
                          </h4>
                          <ul className="space-y-2 text-sm text-neutral-700 font-body list-disc pl-4">
                            {role.responsibilities.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <h4 className="font-mono text-xs text-muted uppercase tracking-wider mb-2.5">
                            What we look for
                          </h4>
                          <ul className="space-y-2 text-sm text-neutral-700 font-body list-disc pl-4">
                            {role.requirements.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="pt-2">
                        <button
                          type="button"
                          onClick={() => handleSelectRoleToApply(role)}
                          className="group inline-flex items-center gap-2 h-10 px-5 rounded-full bg-ink hover:bg-brand-action text-paper text-sm font-medium transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-brand-action focus-visible:outline-offset-2"
                        >
                          <span>Apply for this role</span>
                          <ArrowRight
                            className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </button>
                      </div>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>

        {/* Hiring Process Strip */}
        <div>
          <h2 className="font-heading font-semibold text-ink text-xl sm:text-2xl tracking-tight mb-6">
            How hiring works
          </h2>
          <ol className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-line border-y border-line">
            {CAREERS_CONFIG.hiringSteps.map((step, idx) => (
              <li
                key={step._id}
                className={`py-6 ${
                  idx === 0
                    ? "sm:pr-6"
                    : idx === CAREERS_CONFIG.hiringSteps.length - 1
                      ? "sm:pl-6"
                      : "sm:px-6"
                }`}
              >
                <span className="font-mono text-xs text-brand-dark font-semibold tabular-nums">
                  {step.number}
                </span>
                <h3 className="mt-2 font-heading font-semibold text-base text-ink">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-sm text-neutral-600 leading-relaxed font-body">
                  {step.detail}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* RIGHT (5/12): Sticky Application Form */}
      <div
        ref={formPanelRef}
        className="lg:col-span-5 lg:sticky lg:top-24 rounded-3xl border border-line bg-[#f9f9fb] p-6 sm:p-8"
      >
        {submittedRef ? (
          <div className="py-6 space-y-4">
            <div className="w-10 h-10 rounded-full bg-brand-action text-paper flex items-center justify-center">
              <Check className="w-5 h-5" aria-hidden="true" />
            </div>
            <h2 className="font-heading font-semibold text-ink text-2xl">
              {CAREERS_CONFIG.formCopy.successHeading}
            </h2>
            <p className="text-sm text-neutral-600 leading-relaxed font-body">
              {CAREERS_CONFIG.formCopy.successBody}
            </p>
            <p className="font-mono text-xs text-ink bg-paper border border-line inline-block px-3 py-1.5 rounded-lg">
              Reference: {submittedRef}
            </p>
            <div>
              <button
                type="button"
                onClick={() => setSubmittedRef(null)}
                className="mt-2 text-sm font-medium text-brand-dark hover:text-brand underline underline-offset-4 cursor-pointer"
              >
                Submit another application
              </button>
            </div>
          </div>
        ) : (
          <>
            <div>
              <h2 className="font-heading font-semibold text-ink text-2xl tracking-tight">
                {CAREERS_CONFIG.formCopy.heading}
              </h2>
              <p className="mt-1.5 text-sm text-neutral-600 font-body">
                {CAREERS_CONFIG.formCopy.subtext}
              </p>
            </div>

            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              className="mt-6 space-y-4"
            >
              {/* Hidden Honeypot */}
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="careers-website">Website</label>
                <input
                  id="careers-website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  {...register("website")}
                />
              </div>

              {/* Role Select */}
              <div>
                <label
                  htmlFor="careers-role"
                  className="block text-xs font-medium text-ink mb-1.5"
                >
                  Position
                </label>
                <select
                  id="careers-role"
                  {...register("role")}
                  aria-invalid={Boolean(errors.role)}
                  className={`${inputBase} ${
                    errors.role ? "border-brand-action" : "border-line"
                  }`}
                >
                  {roleOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
                {errors.role && (
                  <p className="mt-1 text-xs text-brand-action">
                    {errors.role.message}
                  </p>
                )}
              </div>

              {/* Full Name */}
              <div>
                <label
                  htmlFor="careers-name"
                  className="block text-xs font-medium text-ink mb-1.5"
                >
                  Full name
                </label>
                <input
                  id="careers-name"
                  type="text"
                  autoComplete="name"
                  placeholder="Rajesh Sharma"
                  aria-invalid={Boolean(errors.name)}
                  {...nameRegistration}
                  ref={(el) => {
                    nameRegistration.ref(el);
                    nameInputRef.current = el;
                  }}
                  className={`${inputBase} ${
                    errors.name ? "border-brand-action" : "border-line"
                  }`}
                />
                {errors.name && (
                  <p className="mt-1 text-xs text-brand-action">
                    {errors.name.message}
                  </p>
                )}
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="careers-email"
                  className="block text-xs font-medium text-ink mb-1.5"
                >
                  Email
                </label>
                <input
                  id="careers-email"
                  type="email"
                  autoComplete="email"
                  placeholder="name@example.com"
                  aria-invalid={Boolean(errors.email)}
                  {...register("email")}
                  className={`${inputBase} ${
                    errors.email ? "border-brand-action" : "border-line"
                  }`}
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-brand-action">
                    {errors.email.message}
                  </p>
                )}
              </div>

              {/* Phone */}
              <div>
                <label
                  htmlFor="careers-phone"
                  className="block text-xs font-medium text-ink mb-1.5"
                >
                  Phone number
                </label>
                <div
                  className={`quote-phone-input flex items-center h-11 px-3 rounded-xl border bg-paper transition-colors focus-within:outline-2 focus-within:outline-brand-action ${
                    errors.phone ? "border-brand-action" : "border-line"
                  }`}
                >
                  <PhoneInput
                    id="careers-phone"
                    defaultCountry="IN"
                    international
                    countryCallingCodeEditable={false}
                    value={phoneValue}
                    onChange={(val) =>
                      setValue("phone", val || "", { shouldValidate: true })
                    }
                    className="w-full"
                  />
                </div>
                {errors.phone && (
                  <p className="mt-1 text-xs text-brand-action">
                    {errors.phone.message}
                  </p>
                )}
              </div>

              {/* Years of Experience */}
              <div>
                <label
                  htmlFor="careers-experience"
                  className="block text-xs font-medium text-ink mb-1.5"
                >
                  Experience
                </label>
                <input
                  id="careers-experience"
                  type="text"
                  placeholder="e.g. 4 years on VMC / Fanuc"
                  aria-invalid={Boolean(errors.experience)}
                  {...register("experience")}
                  className={`${inputBase} ${
                    errors.experience ? "border-brand-action" : "border-line"
                  }`}
                />
                {errors.experience && (
                  <p className="mt-1 text-xs text-brand-action">
                    {errors.experience.message}
                  </p>
                )}
              </div>

              {/* Optional Short Note */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label
                    htmlFor="careers-note"
                    className="text-xs font-medium text-ink"
                  >
                    Relevant machines or software (optional)
                  </label>
                  <span className="font-mono text-[11px] text-muted tabular-nums">
                    {noteValue.length}/600
                  </span>
                </div>
                <textarea
                  id="careers-note"
                  rows={3}
                  maxLength={600}
                  placeholder="Mention controller, CAD tools, or current notice period"
                  {...register("note")}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-line bg-paper text-sm text-ink placeholder:text-neutral-400 focus-visible:outline-2 focus-visible:outline-brand-action resize-none"
                />
              </div>

              {/* Resume Upload */}
              <div>
                <label
                  htmlFor="careers-resume"
                  className="block text-xs font-medium text-ink mb-1.5"
                >
                  Resume ({RESUME_FILE_RULES.acceptedDisplay}, max{" "}
                  {RESUME_FILE_RULES.maxFileSizeLabel})
                </label>

                <input
                  key={submittedRef ?? "active"}
                  ref={fileInputRef}
                  id="careers-resume"
                  type="file"
                  accept={RESUME_FILE_RULES.acceptedAcceptAttr}
                  onChange={handleFileChange}
                  className="sr-only"
                />

                {resumeFile ? (
                  <div className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl border border-line bg-paper text-sm">
                    <div className="flex items-center gap-2 min-w-0">
                      <Paperclip
                        className="w-4 h-4 text-brand shrink-0"
                        aria-hidden="true"
                      />
                      <span className="truncate text-ink font-medium">
                        {resumeFile.name}
                      </span>
                      <span className="font-mono text-xs text-muted shrink-0 tabular-nums">
                        {formatFileSize(resumeFile.size)}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={handleRemoveFile}
                      aria-label="Remove resume file"
                      className="w-7 h-7 rounded-full hover:bg-neutral-100 flex items-center justify-center text-muted hover:text-ink cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full h-11 px-3.5 rounded-xl border border-dashed border-ink/25 bg-paper hover:border-ink text-sm text-neutral-600 flex items-center justify-center gap-2 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-brand-action"
                  >
                    <Paperclip className="w-4 h-4" aria-hidden="true" />
                    <span>Attach resume</span>
                  </button>
                )}

                {fileError && (
                  <p className="mt-1 text-xs text-brand-action">{fileError}</p>
                )}
              </div>

              {submitError && (
                <div
                  role="alert"
                  className="p-3 rounded-xl border border-brand-action/30 bg-brand/[0.05] text-xs text-brand-dark leading-relaxed"
                >
                  {submitError}
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full h-12 rounded-full bg-brand-action hover:bg-brand-dark disabled:opacity-60 text-paper font-medium text-sm sm:text-base flex items-center justify-center gap-2 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-ink focus-visible:outline-offset-2"
              >
                <span>
                  {isSubmitting
                    ? CAREERS_CONFIG.formCopy.submittingLabel
                    : CAREERS_CONFIG.formCopy.submitLabel}
                </span>
                {!isSubmitting && (
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                )}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
