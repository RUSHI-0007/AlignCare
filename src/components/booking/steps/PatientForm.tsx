'use client';

import { useState } from 'react';
import { useBookingStore } from '@/store/useBookingStore';
import { confirmBooking } from '@/core/actions/booking.actions';
import { User, Phone, Mail, FileText } from 'lucide-react';

export default function PatientForm() {
    const {
        patientDetails,
        setPatientDetails,
        nextStep,
        prevStep,
        serviceType,
        visitType,
        selectedDate,
        selectedTime,
    } = useBookingStore();

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState('');

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setPatientDetails({ [name]: value });
    };

    const isFormValid =
        patientDetails.name.trim().length > 1 &&
        patientDetails.phone.trim().length > 6;

    const handleSubmit = async () => {
        if (!isFormValid) return;

        if (!serviceType || !visitType || !selectedDate || !selectedTime) {
            setError('Missing required booking details. Please go back and select them.');
            return;
        }

        setIsSubmitting(true);
        setError('');

        try {
            const res = await confirmBooking({
                serviceType,
                visitType,
                date: selectedDate,
                time: selectedTime,
                patient: patientDetails,
            });
            if (res.success) {
                nextStep();
            } else {
                setError(
                    res.error === 'SLOT_JUST_TAKEN'
                        ? 'That slot was just booked. Please go back and pick another time.'
                        : res.error || 'Could not confirm booking. Please try again.'
                );
                setIsSubmitting(false);
            }
        } catch {
            setError('An unexpected error occurred. Please try again.');
            setIsSubmitting(false);
        }
    };

    return (
        <div className="space-y-6">
            <div className="bg-white border border-[#E2E8F0] rounded-3xl p-6 sm:p-8 shadow-xs">
                <h3 className="text-xl sm:text-2xl font-bold mb-1 text-[#0F1E3C] text-center">
                    Your Details
                </h3>
                <p className="text-xs sm:text-sm text-[#64748B] text-center mb-6">
                    Demo mode — enter any test name &amp; phone to preview the confirmation flow.
                </p>

                {error && (
                    <div className="p-4 mb-5 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm text-center">
                        {error}
                    </div>
                )}

                <div className="space-y-5">
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-[#64748B]">
                            <User size={18} />
                        </div>
                        <input
                            type="text"
                            name="name"
                            autoComplete="name"
                            value={patientDetails.name}
                            onChange={handleInputChange}
                            className="w-full bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl py-3.5 pl-11 pr-4 text-sm text-[#0F1E3C] focus:outline-none focus:border-[#2D5BE3] focus:bg-white placeholder:text-[#64748B]"
                            placeholder="Full Name *"
                            required
                        />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-[#64748B]">
                                <Phone size={18} />
                            </div>
                            <input
                                type="tel"
                                name="phone"
                                autoComplete="tel"
                                value={patientDetails.phone}
                                onChange={handleInputChange}
                                className="w-full bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl py-3.5 pl-11 pr-4 text-sm text-[#0F1E3C] focus:outline-none focus:border-[#2D5BE3] focus:bg-white placeholder:text-[#64748B]"
                                placeholder="Phone / WhatsApp *"
                                required
                            />
                        </div>

                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-[#64748B]">
                                <Mail size={18} />
                            </div>
                            <input
                                type="email"
                                name="email"
                                autoComplete="email"
                                value={patientDetails.email || ''}
                                onChange={handleInputChange}
                                className="w-full bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl py-3.5 pl-11 pr-4 text-sm text-[#0F1E3C] focus:outline-none focus:border-[#2D5BE3] focus:bg-white placeholder:text-[#64748B]"
                                placeholder="Email (optional)"
                            />
                        </div>
                    </div>

                    <div className="relative">
                        <div className="absolute top-3.5 left-0 pl-4 pointer-events-none text-[#64748B]">
                            <FileText size={18} />
                        </div>
                        <textarea
                            name="issue"
                            value={patientDetails.issue || ''}
                            onChange={handleInputChange}
                            rows={3}
                            className="w-full bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl py-3.5 pl-11 pr-4 text-sm text-[#0F1E3C] focus:outline-none focus:border-[#2D5BE3] focus:bg-white placeholder:text-[#64748B] resize-none"
                            placeholder="Reason for visit or symptoms (optional)"
                        />
                    </div>
                </div>
            </div>

            <div className="flex flex-col-reverse sm:flex-row sm:justify-between gap-3 pt-4 border-t border-[#E2E8F0]">
                <button
                    type="button"
                    onClick={prevStep}
                    disabled={isSubmitting}
                    className="w-full sm:w-auto px-6 py-3 rounded-full font-semibold text-sm border border-[#CBD5E1] bg-white text-[#475569] hover:text-[#0F1E3C] disabled:opacity-50 cursor-pointer"
                >
                    ← Back
                </button>
                <button
                    type="button"
                    onClick={handleSubmit}
                    disabled={!isFormValid || isSubmitting}
                    className={`w-full sm:w-auto px-8 py-3 rounded-full font-bold text-sm transition-all flex items-center justify-center gap-2 ${
                        isFormValid && !isSubmitting
                            ? 'bg-[#2D5BE3] hover:bg-[#1E40AF] text-white shadow-md cursor-pointer'
                            : 'bg-[#E2E8F0] text-[#64748B] cursor-not-allowed'
                    }`}
                >
                    {isSubmitting ? 'Confirming…' : 'Confirm Demo Appointment'}
                </button>
            </div>
        </div>
    );
}
