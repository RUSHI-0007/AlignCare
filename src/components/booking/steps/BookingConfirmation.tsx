'use client';

import { useBookingStore } from '@/store/useBookingStore';
import { useActiveDemo } from '@/store/useDemoStore';
import { motion } from 'framer-motion';
import { CheckCircle, Calendar, Clock, MapPin, MessageSquareText, Bell, DatabaseZap } from 'lucide-react';
import { format } from 'date-fns';
import { useRouter } from 'next/navigation';

function format12Hour(timeStr: string): string {
    const [h, m] = timeStr.split(':').map(Number);
    const period = h < 12 ? 'AM' : 'PM';
    const hour12 = h % 12 === 0 ? 12 : h % 12;
    return `${hour12}:${String(m).padStart(2, '0')} ${period}`;
}

export default function BookingConfirmation() {
    const { selectedDate, selectedTime, serviceType, visitType, patientDetails, resetBooking } = useBookingStore();
    const demo = useActiveDemo();
    const router = useRouter();

    const handleReturnHome = () => {
        resetBooking();
        router.push(`/?demo=${demo.id}`);
    };

    if (!selectedDate || !selectedTime) return null;

    const [year, month, day] = selectedDate.split('-').map(Number);
    const localDate = new Date(year, month - 1, day);

    return (
        <div className="flex flex-col items-center justify-center py-6">
            <motion.div
                initial={{ scale: 0.85, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 220, damping: 20 }}
                className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mb-6"
            >
                <CheckCircle size={42} className="text-emerald-600" />
            </motion.div>

            <h2 className="text-2xl sm:text-3xl font-bold text-[#0F1E3C] mb-2 text-center">
                Demo Booking Confirmed!
            </h2>
            <p className="text-sm text-[#475569] mb-8 text-center max-w-md">
                Thanks, {patientDetails.name.split(' ')[0] || 'there'}. This is an interactive preview — no real appointment, SMS, or charge was created.
            </p>

            <div className="w-full grid md:grid-cols-2 gap-5 mb-8">
                {/* Summary */}
                <div className="bg-white border border-[#E2E8F0] shadow-xs rounded-3xl p-6 space-y-5">
                    <h3 className="text-xs font-bold text-[#64748B] uppercase tracking-wider pb-3 border-b border-[#E2E8F0]">
                        Appointment Summary
                    </h3>
                    <div className="flex items-start gap-3">
                        <div className="p-2.5 bg-[#EEF2FF] rounded-xl text-[#2D5BE3]">
                            <Calendar size={18} />
                        </div>
                        <div>
                            <p className="text-xs text-[#64748B]">Date</p>
                            <p className="text-sm font-bold text-[#0F1E3C]">{format(localDate, 'EEEE, MMMM d, yyyy')}</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-3">
                        <div className="p-2.5 bg-[#F0FDFA] rounded-xl text-[#0D9488]">
                            <Clock size={18} />
                        </div>
                        <div>
                            <p className="text-xs text-[#64748B]">Time</p>
                            <p className="text-sm font-bold text-[#0F1E3C]">{format12Hour(selectedTime)}</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-3">
                        <div className="p-2.5 bg-[#EEF2FF] rounded-xl text-[#1E3A8A]">
                            <MapPin size={18} />
                        </div>
                        <div>
                            <p className="text-xs text-[#64748B]">Location</p>
                            <p className="text-sm font-bold text-[#0F1E3C]">
                                {visitType === 'HOME' ? 'Home Visit / Priority Callback' : demo.fullName}
                            </p>
                            <p className="text-xs text-[#64748B] capitalize">{serviceType?.replace('_', ' ').toLowerCase()}</p>
                        </div>
                    </div>
                </div>

                {/* Simulated Automation Timeline */}
                <div className="bg-[#0F1E3C] text-white rounded-3xl p-6 space-y-4">
                    <h3 className="text-xs font-bold text-[#5EEAD4] uppercase tracking-wider pb-3 border-b border-white/10">
                        Automated Workflow (Simulated)
                    </h3>
                    <div className="space-y-3.5 text-sm">
                        <div className="flex items-start gap-3">
                            <MessageSquareText size={17} className="text-[#5EEAD4] shrink-0 mt-0.5" />
                            <div>
                                <p className="font-semibold">WhatsApp / SMS confirmation</p>
                                <p className="text-xs text-[#CBD5E1]">Sent to {patientDetails.phone} with clinic pin &amp; prep notes.</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-3">
                            <Bell size={17} className="text-[#60A5FA] shrink-0 mt-0.5" />
                            <div>
                                <p className="font-semibold">24-hour reminder queued</p>
                                <p className="text-xs text-[#CBD5E1]">One-tap confirm or reschedule to cut no-shows.</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-3">
                            <DatabaseZap size={17} className="text-[#FCD34D] shrink-0 mt-0.5" />
                            <div>
                                <p className="font-semibold">Calendar &amp; CRM synced</p>
                                <p className="text-xs text-[#CBD5E1]">Compatible with {demo.clinicInfo.ehrIntegrations.slice(0, 3).join(', ')}.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <button
                type="button"
                onClick={handleReturnHome}
                className="px-8 py-3 rounded-full font-bold text-sm bg-white border border-[#CBD5E1] hover:bg-[#F8FAFC] text-[#0F1E3C] transition-all cursor-pointer"
            >
                ← Back to {demo.label} Demo Home
            </button>
        </div>
    );
}
