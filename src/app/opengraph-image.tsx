import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'Clinic Website & AI Booking Demo';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function OpenGraphImage() {
    return new ImageResponse(
        (
            <div
                style={{
                    height: '100%',
                    width: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    padding: '64px 76px',
                    background: 'linear-gradient(135deg, #0F1E3C 0%, #1E3A8A 58%, #0D9488 100%)',
                    color: '#FFFFFF',
                    fontFamily: 'sans-serif',
                }}
            >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ fontSize: 38, fontWeight: 800, letterSpacing: '-0.03em', display: 'flex' }}>
                        <span>Align</span>
                        <span style={{ color: '#93C5FD' }}>care</span>
                        <span style={{ color: '#5EEAD4' }}>.</span>
                    </div>
                    <div
                        style={{
                            padding: '10px 22px',
                            borderRadius: 999,
                            border: '1px solid rgba(255,255,255,0.35)',
                            background: 'rgba(255,255,255,0.12)',
                            fontSize: 20,
                            fontWeight: 600,
                        }}
                    >
                        Physio · Dental · Vet Live Demo
                    </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 18, maxWidth: 920 }}>
                    <div style={{ fontSize: 66, fontWeight: 800, lineHeight: 1.05, letterSpacing: '-0.03em' }}>
                        Modern Clinic Website + 24/7 AI Booking Assistant
                    </div>
                    <div style={{ fontSize: 28, color: 'rgba(255,255,255,0.86)', lineHeight: 1.35 }}>
                        Instant slot booking, WhatsApp/SMS reminders, CRM sync &amp; local SEO — built mobile-first.
                    </div>
                </div>

                <div style={{ display: 'flex', gap: 28, fontSize: 22, color: '#CCFBF1', fontWeight: 600 }}>
                    <span>✓ Working Booking Flow</span>
                    <span>✓ AI Receptionist Chat</span>
                    <span>✓ Automation Preview</span>
                </div>
            </div>
        ),
        { ...size }
    );
}
