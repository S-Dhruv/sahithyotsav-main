"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, Loader2, Feather, BookOpen, PencilLine, AlertCircle } from "lucide-react";
import Container from "../components/Container";
import { eventsList } from "../data/schedule";
import FloatingParticles from "../components/FloatingParticles";
import { OrnamentalDivider } from "../components/DecorativeSVGs";

const LS_KEY = "sahithyotsav_registration";

interface FormData {
  fullName: string;
  email: string;
  phone: string;
  college: string;
  yearOfStudy: string;
  events: string[];
}

interface FormErrors {
  fullName?: string;
  email?: string;
  events?: string;
  general?: string;
}

const yearOptions = ["1st Year", "2nd Year", "3rd Year", "4th Year", "Post Graduate", "Other"];

const defaultFormData: FormData = { fullName: "", email: "", phone: "", college: "", yearOfStudy: "", events: [] };

export default function RegisterPage() {
  const [formData, setFormData] = useState<FormData>(defaultFormData);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [successAction, setSuccessAction] = useState<"created" | "updated">("created");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(LS_KEY);
      if (saved) {
        const parsed: FormData = JSON.parse(saved);
        setFormData(parsed);
        setIsEditMode(true);
      }
    } catch { /* ignore */ }
  }, []);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};
    if (!formData.fullName.trim()) newErrors.fullName = "Full name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = "Please enter a valid email address";
    if (formData.events.length === 0) newErrors.events = "Please select at least one event";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    setIsSubmitting(true);
    setErrors({});
    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, isEdit: isEditMode }),
      });
      const data = await res.json();
      if (res.status === 409) { setErrors({ email: data.error }); setIsSubmitting(false); return; }
      if (!res.ok) { setErrors({ general: data.error ?? "Something went wrong. Please try again." }); setIsSubmitting(false); return; }
      localStorage.setItem(LS_KEY, JSON.stringify(formData));
      setSuccessAction(data.action ?? "created");
      setIsSubmitting(false);
      setIsSuccess(true);
    } catch {
      setErrors({ general: "Network error. Please check your connection." });
      setIsSubmitting(false);
    }
  };

  const handleCancelEdit = () => {
    localStorage.removeItem(LS_KEY);
    setFormData(defaultFormData);
    setIsEditMode(false);
    setErrors({});
  };

  const handleEventToggle = (event: string) => {
    setFormData((prev) => ({
      ...prev,
      events: prev.events.includes(event) ? prev.events.filter((e) => e !== event) : [...prev.events, event],
    }));
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  if (isSuccess) {
    return (
      <div className="relative min-h-screen paper-texture py-16 flex items-center justify-center overflow-hidden page-edge">
        <FloatingParticles count={15} />
        <Container>
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6 }} className="max-w-md mx-auto text-center p-10 rounded-3xl vintage-card">
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.3, type: "spring", stiffness: 200 }} className="w-20 h-20 bg-gradient-to-br from-[#7c3aed]/20 to-[#7c3aed]/5 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-10 h-10 text-[#7c3aed]" />
            </motion.div>
            <h2 className="font-serif text-3xl font-bold text-[#1a0a2e] mb-3">
              {successAction === "updated" ? "Registration Updated!" : "Registration Successful!"}
            </h2>
            <p className="text-[#4a1a6b]/80 mb-8">
              {successAction === "updated"
                ? "Your registration details have been updated successfully."
                : `Thank you, ${formData.fullName}! You're registered for Sahithyotsav 2026. We'll be in touch at ${formData.email}.`}
            </p>
            <button onClick={() => { setIsSuccess(false); setIsEditMode(true); }} className="px-6 py-3 rounded-xl text-sm font-medium text-[#7c3aed] border border-[#7c3aed]/20 hover:bg-[#7c3aed]/5 transition-all duration-300">
              Edit Registration
            </button>
          </motion.div>
        </Container>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen paper-texture py-16 overflow-hidden page-edge">
      <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse at center, transparent 50%, rgba(44, 24, 16, 0.05) 100%)" }} />
      <Feather className="absolute top-24 right-8 w-20 h-20 text-[#a855f7]/[0.05] rotate-[15deg]" />
      <BookOpen className="absolute bottom-20 left-6 w-16 h-16 text-[#a855f7]/[0.04] rotate-[-10deg]" />
      <FloatingParticles count={10} />
      <Container>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="text-center mb-12">
          <span className="inline-block px-5 py-2 mb-6 text-sm font-medium text-[#c9956a] glass rounded-full tracking-wider uppercase">
            {isEditMode ? "Edit Registration" : "Join the Fest"}
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-ink mb-4">
            {isEditMode ? "Update Your" : "Register for"} <span className="text-gold-gradient">Sahithyotsav</span>
          </h1>
          <OrnamentalDivider className="my-6" />
          <p className="text-[#4a1a6b]/80 text-lg max-w-xl mx-auto">
            {isEditMode ? "Update your registration details below." : "Fill in your details to register for the literary festival. We look forward to seeing you there!"}
          </p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.8 }} className="max-w-2xl mx-auto">
          {isEditMode && (
            <div className="mb-6 p-4 rounded-xl bg-[#7c3aed]/[0.06] border border-[#7c3aed]/15 flex items-start gap-3">
              <PencilLine className="w-5 h-5 text-[#7c3aed] flex-shrink-0 mt-0.5" />
              <p className="text-sm text-[#4a1a6b]/80">You have an existing registration. You can update your details below.</p>
            </div>
          )}

          <AnimatePresence>
            {errors.general && (
              <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-red-600">{errors.general}</p>
              </motion.div>
            )}
          </AnimatePresence>

          <form onSubmit={handleSubmit} className="p-8 rounded-3xl vintage-card space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="sm:col-span-2">
                <label htmlFor="fullName" className="block text-sm font-medium text-[#1a0a2e] mb-2">Full Name <span className="text-[#c9956a]">*</span></label>
                <input type="text" id="fullName" name="fullName" value={formData.fullName} onChange={handleInputChange} className="w-full px-4 py-3 rounded-xl bg-[#f8f0ff] border border-[#c9956a]/15 text-[#1a0a2e] placeholder-[#6b5a7a]/60 focus:border-[#7c3aed] transition-colors" placeholder="Enter your full name" />
                <AnimatePresence>{errors.fullName && <motion.p initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="text-red-500 text-sm mt-1">{errors.fullName}</motion.p>}</AnimatePresence>
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-[#1a0a2e] mb-2">Email Address <span className="text-[#c9956a]">*</span></label>
                <input type="email" id="email" name="email" value={formData.email} onChange={handleInputChange} className="w-full px-4 py-3 rounded-xl bg-[#f8f0ff] border border-[#c9956a]/15 text-[#1a0a2e] placeholder-[#6b5a7a]/60 focus:border-[#7c3aed] transition-colors" placeholder="you@example.com" />
                <AnimatePresence>{errors.email && <motion.p initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="text-red-500 text-sm mt-1">{errors.email}</motion.p>}</AnimatePresence>
              </div>
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-[#1a0a2e] mb-2">Phone Number</label>
                <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleInputChange} className="w-full px-4 py-3 rounded-xl bg-[#f8f0ff] border border-[#c9956a]/15 text-[#1a0a2e] placeholder-[#6b5a7a]/60 focus:border-[#7c3aed] transition-colors" placeholder="+91 98765 43210" />
              </div>
              <div>
                <label htmlFor="college" className="block text-sm font-medium text-[#1a0a2e] mb-2">College / Institution</label>
                <input type="text" id="college" name="college" value={formData.college} onChange={handleInputChange} className="w-full px-4 py-3 rounded-xl bg-[#f8f0ff] border border-[#c9956a]/15 text-[#1a0a2e] placeholder-[#6b5a7a]/60 focus:border-[#7c3aed] transition-colors" placeholder="Enter your college name" />
              </div>
              <div>
                <label htmlFor="yearOfStudy" className="block text-sm font-medium text-[#1a0a2e] mb-2">Year of Study</label>
                <select id="yearOfStudy" name="yearOfStudy" value={formData.yearOfStudy} onChange={handleInputChange} className="w-full px-4 py-3 rounded-xl bg-[#f8f0ff] border border-[#c9956a]/15 text-[#1a0a2e] focus:border-[#7c3aed] transition-colors appearance-none" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='%237c3aed' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")`, backgroundRepeat: "no-repeat", backgroundPosition: "right 12px center", backgroundSize: "16px" }}>
                  <option value="">Select your year</option>
                  {yearOptions.map((year) => <option key={year} value={year}>{year}</option>)}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-[#1a0a2e] mb-3">Events Interested In <span className="text-[#c9956a]">*</span></label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {eventsList.map((event) => (
                  <label key={event} className={`flex items-center gap-3 p-3.5 rounded-xl border cursor-pointer transition-all duration-300 ${formData.events.includes(event) ? "border-[#7c3aed] bg-[#7c3aed]/[0.06]" : "border-[#c9956a]/15 hover:border-[#c9956a]/30 bg-[#f8f0ff]"}`}>
                    <input type="checkbox" checked={formData.events.includes(event)} onChange={() => handleEventToggle(event)} className="w-4 h-4 rounded border-[#7c3aed]/30 text-[#7c3aed] bg-[#f8f0ff] focus:ring-[#7c3aed]/30 focus:ring-offset-0" />
                    <span className="text-sm text-[#1a0a2e]">{event}</span>
                  </label>
                ))}
              </div>
              <AnimatePresence>{errors.events && <motion.p initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="text-red-500 text-sm mt-2">{errors.events}</motion.p>}</AnimatePresence>
            </div>

            <div className="flex flex-col gap-3">
              <motion.button type="submit" disabled={isSubmitting} whileHover={{ scale: isSubmitting ? 1 : 1.02 }} whileTap={{ scale: isSubmitting ? 1 : 0.98 }} className={`w-full py-4 rounded-xl font-medium transition-all duration-300 ${isSubmitting ? "bg-[#4a1a6b]/30 text-[#6b5a7a] cursor-not-allowed" : "bg-[#4a1a6b] text-white hover:bg-[#2d1054] shadow-lg hover:shadow-xl"}`}>
                {isSubmitting ? <span className="flex items-center justify-center gap-2"><Loader2 className="w-5 h-5 animate-spin" />{isEditMode ? "Updating..." : "Submitting..."}</span> : isEditMode ? "Update Registration" : "Submit Registration"}
              </motion.button>
              {isEditMode && (
                <button type="button" onClick={handleCancelEdit} className="w-full py-3 rounded-xl font-medium text-sm text-[#6b5a7a] hover:text-red-500 border border-[#c9956a]/15 hover:border-red-300 transition-all duration-300">
                  Cancel Edit & Start Fresh
                </button>
              )}
            </div>
          </form>
          <p className="text-center text-[#6b5a7a] text-sm mt-6 italic">By registering, you agree to our terms and conditions.</p>
        </motion.div>
      </Container>
    </div>
  );
}
