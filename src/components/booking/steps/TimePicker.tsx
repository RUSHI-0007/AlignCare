'use client';

import { useState, useEffect, useMemo } from 'react';
import { format, startOfMonth, endOfMonth, getDay, getDaysInMonth, addMonths, subMonths, isBefore, startOfDay } from 'date-fns';
import { useBookingStore } from '@/store/useBookingStore';
import { useActiveDemo } from '@/store/useDemoStore';
import { getAvailableSlots } from '@/core/actions/booking.actions';
import { Calendar as CalendarIcon, Clock, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

function format12Hour(timeStr: string): string {
    const [h, m] = timeStr.split(':').map(Number);
    const period = h < 12 ? 'AM' : 'PM';
    const hour12 = h % 12 === 0 ? 12 : h % 12;
    return `${hour12}:${String(m).padStart(2, '0')} ${period}`;
}

export default function TimePicker() {
    const { selectedDate, setSelectedDate, selectedTime, setSelectedTime, nextStep, prevStep } = useBookingStore();
    const demo = useActiveDemo();
    const today = useMemo(() => startOfDay(new Date()), []);

    const [pickerDate, setPickerDate] = useState<Date>(() => {
        if (selectedDate) {
            const [y, m, d] = selectedDate.split('-').map(Number);
            return new Date(y, m - 1, d);
        }
        // Default to tomorrow so users immediately see crisp morning & evening slots
        const tmr = new Date(today);
        tmr.setDate(tmr.getDate() + 1);
        return tmr;
    });

    const [viewMonth, setViewMonth] = useState<Date>(() => startOfMonth(pickerDate));
    const [slots, setSlots] = useState<string[]>([]);
    const [loading, setLoading] = useState(false);
    const [demoMode, setDemoMode] = useState(false);

    // Rock-solid padded calendar cells — Friday Dec 25 ALWAYS aligns under 'Fr'
    const calendarCells = useMemo(() => {
        const firstDayOfWeek = getDay(startOfMonth(viewMonth)); // 0 = Sun ... 6 = Sat
        const totalDays = getDaysInMonth(viewMonth);
        const cells: (Date | null)[] = Array(firstDayOfWeek).fill(null);
        for (let d = 1; d <= totalDays; d++) {
            cells.push(new Date(viewMonth.getFullYear(), viewMonth.getMonth(), d));
        }
        while (cells.length % 7 !== 0) {
            cells.push(null);
        }
        return cells;
    }, [viewMonth]);

    useEffect(() => {
        let active = true;
        const formatted = format(pickerDate, 'yyyy-MM-dd');
        setSelectedDate(formatted);
        setLoading(true);

        getAvailableSlots(formatted).then((res) => {
            if (!active) return;
            if (demo.id === 'wable') {
                setSlots(['10:00', '10:30', '11:00', '11:30', '12:00', '12:30', '13:00', '13:30', '14:00', '16:00', '16:30', '17:00', '17:30', '18:00', '18:30', '19:00', '19:30']);
                setDemoMode(true);
            } else if (res.success) {
                setSlots(res.slots);
                setDemoMode(Boolean(res.demoMode));
            } else {
                setSlots([]);
            }
            setLoading(false);
        });

        return () => {
            active = false;
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [pickerDate, demo.id]);

    const morningCutoff = demo.id === 'wable' ? 15 : 13;
    const morningSlots = slots.filter((s) => parseInt(s.split(':')[0], 10) < morningCutoff);
    const eveningSlots = slots.filter((s) => parseInt(s.split(':')[0], 10) >= morningCutoff);
    const isValid = Boolean(selectedDate && selectedTime);
    const canGoPrevMonth = !isBefore(endOfMonth(subMonths(viewMonth, 1)), today);

    return (
        <div className="space-y-6">
            {demoMode && (
                <div className="inline-flex items-center gap-2 rounded-full border border-[#99F6E4] bg-[#F0FDFA] px-4 py-1.5 text-xs font-semibold text-[#0F766E]">
                    <Sparkles size={14} />
                    Interactive Demo Mode — sample clinic slots (no real appointment is charged or booked)
                </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Custom Fixed-Grid Calendar */}
                <div className="p-5 sm:p-6 rounded-3xl bg-white border border-[#E2E8F0] shadow-xs">
                    <div className="flex items-center justify-between mb-5">
                        <div className="flex items-center gap-2.5">
                            <div className="p-2 bg-[#EEF2FF] rounded-lg text-[#2D5BE3]">
                                <CalendarIcon size={18} />
                            </div>
                            <h3 className="text-base sm:text-lg font-bold text-[#0F1E3C]">
                                {format(viewMonth, 'MMMM yyyy')}
                            </h3>
                        </div>
                        <div className="flex items-center gap-1">
                            <button
                                type="button"
                                aria-label="Previous month"
                                disabled={!canGoPrevMonth}
                                onClick={() => setViewMonth((m) => subMonths(m, 1))}
                                className="h-8 w-8 rounded-full border border-[#E2E8F0] flex items-center justify-center text-[#0F1E3C] hover:bg-[#F8FAFC] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
                            >
                                <ChevronLeft size={16} />
                            </button>
                            <button
                                type="button"
                                aria-label="Next month"
                                onClick={() => setViewMonth((m) => addMonths(m, 1))}
                                className="h-8 w-8 rounded-full border border-[#E2E8F0] flex items-center justify-center text-[#0F1E3C] hover:bg-[#F8FAFC] cursor-pointer"
                            >
                                <ChevronRight size={16} />
                            </button>
                        </div>
                    </div>

                    {/* Weekday header */}
                    <div className="grid grid-cols-7 gap-1 mb-2">
                        {WEEKDAYS.map((wd) => (
                            <div
                                key={wd}
                                className="text-center text-xs font-bold uppercase tracking-wide text-[#64748B] py-1"
                            >
                                {wd}
                            </div>
                        ))}
                    </div>

                    {/* Days grid */}
                    <div className="grid grid-cols-7 gap-1">
                        {calendarCells.map((cell, idx) => {
                            if (!cell) {
                                return <div key={`empty-${idx}`} className="h-10" />;
                            }
                            const isPast = isBefore(cell, today);
                            const isSelected = format(cell, 'yyyy-MM-dd') === format(pickerDate, 'yyyy-MM-dd');
                            const isToday = format(cell, 'yyyy-MM-dd') === format(today, 'yyyy-MM-dd');

                            return (
                                <button
                                    key={cell.toISOString()}
                                    type="button"
                                    disabled={isPast}
                                    onClick={() => {
                                        setPickerDate(cell);
                                        setSelectedTime(null);
                                    }}
                                    className={cn(
                                        'h-10 w-full rounded-full text-sm font-semibold transition-all flex items-center justify-center',
                                        isPast && 'text-[#CBD5E1] cursor-not-allowed',
                                        !isPast && !isSelected && 'text-[#0F1E3C] hover:bg-[#EEF2FF] cursor-pointer',
                                        isToday && !isSelected && 'ring-1 ring-[#2D5BE3] text-[#2D5BE3]',
                                        isSelected && 'bg-[#2D5BE3] text-white shadow-sm'
                                    )}
                                >
                                    {cell.getDate()}
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Time Slots */}
                <div className="p-5 sm:p-6 rounded-3xl bg-white border border-[#E2E8F0] shadow-xs flex flex-col">
                    <div className="flex items-center justify-between mb-5">
                        <div className="flex items-center gap-2.5">
                            <div className="p-2 bg-[#EEF2FF] rounded-lg text-[#2D5BE3]">
                                <Clock size={18} />
                            </div>
                            <h3 className="text-base sm:text-lg font-bold text-[#0F1E3C]">
                                {format(pickerDate, 'EEE, d MMM')}
                            </h3>
                        </div>
                        <span className="text-xs font-medium text-[#64748B]">
                            {slots.length} open
                        </span>
                    </div>

                    <div className="flex-grow space-y-5">
                        {loading ? (
                            <div className="flex flex-col items-center justify-center h-full text-[#2D5BE3] space-y-3 py-12">
                                <div className="w-7 h-7 border-2 border-[#2D5BE3] border-t-transparent rounded-full animate-spin" />
                                <p className="text-sm font-medium">Checking open slots…</p>
                            </div>
                        ) : slots.length === 0 ? (
                            <div className="flex flex-col items-center justify-center h-full text-[#64748B] py-12 text-center">
                                <p className="font-semibold text-sm">No remaining slots for this day.</p>
                                <p className="text-xs mt-1">Pick tomorrow or any upcoming date.</p>
                            </div>
                        ) : (
                            <>
                                {morningSlots.length > 0 && (
                                    <div>
                                        <p className="text-[11px] font-bold uppercase tracking-wider text-[#64748B] mb-2">
                                            Morning
                                        </p>
                                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                                            {morningSlots.map((time) => {
                                                const active = selectedTime === time;
                                                return (
                                                    <button
                                                        key={time}
                                                        type="button"
                                                        onClick={() => setSelectedTime(time)}
                                                        className={cn(
                                                            'py-2.5 px-2 rounded-xl text-xs font-bold transition-all border cursor-pointer',
                                                            active
                                                                ? 'bg-[#2D5BE3] border-[#2D5BE3] text-white shadow-sm'
                                                                : 'bg-[#F8FAFC] border-[#E2E8F0] text-[#0F1E3C] hover:border-[#2D5BE3]'
                                                        )}
                                                    >
                                                        {format12Hour(time)}
                                                    </button>
                                                );
                                            })}
                                        </div>
                                    </div>
                                )}

                                {eveningSlots.length > 0 && (
                                    <div>
                                        <p className="text-[11px] font-bold uppercase tracking-wider text-[#64748B] mb-2">
                                            Evening
                                        </p>
                                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                                            {eveningSlots.map((time) => {
                                                const active = selectedTime === time;
                                                return (
                                                    <button
                                                        key={time}
                                                        type="button"
                                                        onClick={() => setSelectedTime(time)}
                                                        className={cn(
                                                            'py-2.5 px-2 rounded-xl text-xs font-bold transition-all border cursor-pointer',
                                                            active
                                                                ? 'bg-[#2D5BE3] border-[#2D5BE3] text-white shadow-sm'
                                                                : 'bg-[#F8FAFC] border-[#E2E8F0] text-[#0F1E3C] hover:border-[#2D5BE3]'
                                                        )}
                                                    >
                                                        {format12Hour(time)}
                                                    </button>
                                                );
                                            })}
                                        </div>
                                    </div>
                                )}
                            </>
                        )}
                    </div>
                </div>
            </div>

            <div className="flex justify-between pt-5 border-t border-[#E2E8F0]">
                <button
                    type="button"
                    onClick={prevStep}
                    className="px-6 py-3 rounded-full font-semibold text-sm border border-[#CBD5E1] bg-white text-[#475569] hover:text-[#0F1E3C] cursor-pointer"
                >
                    ← Back
                </button>
                <button
                    type="button"
                    onClick={nextStep}
                    disabled={!isValid}
                    className={cn(
                        'px-8 py-3 rounded-full font-bold text-sm transition-all flex items-center gap-2',
                        isValid
                            ? 'bg-[#2D5BE3] hover:bg-[#1E40AF] text-white shadow-md cursor-pointer'
                            : 'bg-[#E2E8F0] text-[#64748B] cursor-not-allowed'
                    )}
                >
                    Continue →
                </button>
            </div>
        </div>
    );
}
