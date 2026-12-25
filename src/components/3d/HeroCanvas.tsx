'use client';

import React, { useRef, useEffect } from 'react';
import Link from 'next/link';
import { useActiveDemo } from '@/store/useDemoStore';

const SKY_SHADER = `#version 300 es
precision highp float;
out vec4 O;
uniform vec2 resolution;
uniform float time;
#define FC gl_FragCoord.xy
#define T time
#define R resolution

float hash(vec2 p){ p=fract(p*vec2(127.1,311.7)); p+=dot(p,p+74.23); return fract(p.x*p.y); }
float noise(vec2 p){
  vec2 i=floor(p), f=fract(p), u=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),u.x),u.y);
}
float fbm(vec2 p){
  float v=0., a=0.5; mat2 m=mat2(1.6,1.2,-1.2,1.6);
  for(int i=0;i<5;i++){ v+=a*noise(p); p=m*p; a*=0.5; }
  return v;
}

void main(){
  vec2 uv = FC / R;
  vec2 st = vec2(uv.x * 2.4 + T * 0.035, uv.y * 1.2 - T * 0.008);
  float c1 = fbm(st);
  float c2 = fbm(st * 1.8 + vec2(5.2, 1.3));
  float cloud = smoothstep(0.42, 0.78, c1 * 0.55 + c2 * 0.45);

  float vert = uv.y;
  vec3 skyTop    = vec3(0.06, 0.14, 0.30);
  vec3 skyMid    = vec3(0.14, 0.34, 0.65);
  vec3 skyBottom = vec3(0.11, 0.44, 0.55);
  vec3 sky = mix(skyBottom, mix(skyMid, skyTop, vert*vert), vert);

  vec3 cloudCol = mix(vec3(0.45,0.62,0.82), vec3(0.76,0.86,0.96), cloud);
  vec3 col = mix(sky, cloudCol, cloud * 0.42);
  O = vec4(clamp(col, 0.0, 1.0), 1.0);
}`;

function useShaderCanvas(ref: React.RefObject<HTMLCanvasElement | null>) {
    useEffect(() => {
        const canvas = ref.current;
        if (!canvas) return;
        const gl = canvas.getContext('webgl2');
        if (!gl) return;

        const compile = (type: number, src: string) => {
            const s = gl.createShader(type);
            if (!s) return null;
            gl.shaderSource(s, src);
            gl.compileShader(s);
            if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) return null;
            return s;
        };
        const vert = compile(gl.VERTEX_SHADER, `#version 300 es\nin vec4 position;\nvoid main(){gl_Position=position;}`);
        const frag = compile(gl.FRAGMENT_SHADER, SKY_SHADER);
        if (!vert || !frag) return;
        const prog = gl.createProgram();
        if (!prog) return;
        gl.attachShader(prog, vert);
        gl.attachShader(prog, frag);
        gl.linkProgram(prog);
        gl.useProgram(prog);

        const buf = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, buf);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, 1, -1, -1, 1, 1, 1, -1]), gl.STATIC_DRAW);
        const pos = gl.getAttribLocation(prog, 'position');
        gl.enableVertexAttribArray(pos);
        gl.vertexAttribPointer(pos, 2, gl.FLOAT, false, 0, 0);

        const uRes = gl.getUniformLocation(prog, 'resolution');
        const uTime = gl.getUniformLocation(prog, 'time');

        const resize = () => {
            const d = Math.min(window.devicePixelRatio || 1, 2);
            const rect = canvas.getBoundingClientRect();
            canvas.width = Math.max(1, Math.floor(rect.width * d));
            canvas.height = Math.max(1, Math.floor(rect.height * d));
            gl.viewport(0, 0, canvas.width, canvas.height);
        };
        resize();
        window.addEventListener('resize', resize);

        let raf = 0;
        const render = (t: number) => {
            gl.uniform2f(uRes, canvas.width, canvas.height);
            gl.uniform1f(uTime, t * 0.001);
            gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
            raf = requestAnimationFrame(render);
        };
        raf = requestAnimationFrame(render);

        return () => {
            cancelAnimationFrame(raf);
            window.removeEventListener('resize', resize);
        };
    }, [ref]);
}

export default function HeroCanvas() {
    const shaderRef = useRef<HTMLCanvasElement>(null);
    const demo = useActiveDemo();

    useShaderCanvas(shaderRef);

    return (
        <section
            className="relative w-full min-h-[600px] md:min-h-[88vh] flex items-center justify-center overflow-hidden"
            style={{
                background: 'linear-gradient(145deg, #0F1E3C 0%, #1E3A8A 58%, #0F766E 100%)',
                marginTop: '-68px',
            }}
        >
            <canvas ref={shaderRef} className="absolute inset-0 w-full h-full pointer-events-none" />

            {/* Subtle contrast scrim so every word & button exceeds WCAG AA */}
            <div
                className="absolute inset-0 pointer-events-none"
                style={{
                    background:
                        'radial-gradient(circle at 50% 42%, rgba(15,30,60,0.22) 0%, rgba(15,30,60,0.62) 100%)',
                }}
            />

            <div className="relative z-10 w-full max-w-5xl mx-auto px-5 pt-28 pb-16 md:pt-32 md:pb-20 text-center text-white">
                {/* Badge */}
                <div className="mb-6 inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/30 bg-[#0F1E3C]/50 backdrop-blur-md text-xs sm:text-sm font-medium max-w-full">
                    <span className="h-2 w-2 rounded-full bg-[#2DD4BF] shrink-0" />
                    <span className="truncate">{demo.badgeText}</span>
                </div>

                {/* Headline — clamped cleanly so 390px mobile never clips */}
                <h1
                    className="font-bold tracking-tight text-white mx-auto"
                    style={{
                        fontSize: 'clamp(2.1rem, 6vw, 4.6rem)',
                        lineHeight: 1.05,
                        textShadow: '0 2px 24px rgba(15,30,60,0.45)',
                    }}
                >
                    {demo.heroLine1}
                    <span
                        className="block font-serif-accent font-semibold mt-1"
                        style={{
                            fontSize: 'clamp(2.9rem, 11vw, 8.2rem)',
                            lineHeight: 0.94,
                            color: '#FFFFFF',
                            textShadow: '0 4px 32px rgba(15,30,60,0.5)',
                        }}
                    >
                        {demo.heroLine2}
                    </span>
                </h1>

                <p className="max-w-xl mx-auto mt-6 text-sm sm:text-base md:text-lg text-white/90 leading-relaxed">
                    {demo.heroSubtitle}
                </p>

                {/* CTAs */}
                <div className="flex flex-col sm:flex-row gap-3.5 justify-center items-stretch sm:items-center mt-8 max-w-md sm:max-w-none mx-auto">
                    <Link
                        href={`/booking?demo=${demo.id}`}
                        className="px-7 py-3.5 rounded-full font-bold text-sm sm:text-base text-white whitespace-nowrap transition-transform hover:scale-[1.03] text-center"
                        style={{
                            backgroundColor: '#2D5BE3',
                            boxShadow: '0 10px 30px rgba(45,91,227,0.45)',
                        }}
                    >
                        Book Appointment →
                    </Link>
                    <a
                        href="#services"
                        className="px-7 py-3.5 rounded-full font-semibold text-sm sm:text-base text-white whitespace-nowrap border border-white/45 bg-[#0F1E3C]/45 backdrop-blur-md hover:bg-[#0F1E3C]/65 transition-all text-center"
                    >
                        Explore Services
                    </a>
                </div>

                {/* High-contrast trust strip */}
                <div className="flex flex-wrap items-center justify-center gap-2 mt-6 text-xs sm:text-sm text-white/90">
                    <span className="text-[#FCD34D]">★★★★★</span>
                    <span>{demo.trustLine}</span>
                </div>
            </div>
        </section>
    );
}
