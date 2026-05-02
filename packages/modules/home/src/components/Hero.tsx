"use client";

import { useState } from "react";

export const Hero = () => {
    const [form, setForm] = useState({
        name: "",
        email: "",
        phone: "",
    });

    return (
        <section className="relative min-h-screen bg-[#0b1f3a] text-white overflow-hidden">

            {/* GRID BACKGROUND */}
            <div className="absolute inset-0 opacity-20 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:60px_60px]" />

            {/* GLOW ORBS */}
            <div className="absolute w-[600px] h-[600px] bg-green-500/20 blur-[120px] top-[-200px] left-[-100px]" />
            <div className="absolute w-[400px] h-[400px] bg-blue-500/20 blur-[120px] bottom-[-100px] right-[10%]" />

            <div className="relative max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">

                {/* LEFT */}
                <div>
                    <span className="text-green-400 text-xs uppercase tracking-widest">
                        Immediately Available
                    </span>

                    <h1 className="mt-4 text-4xl md:text-6xl font-bold leading-tight">
                        Your Career Starts Here.
                        <br />
                        <span className="text-green-400">
                            Work with Confidence.
                        </span>
                    </h1>

                    <p className="mt-6 text-gray-300 max-w-md">
                        Jobandu connects skilled workers with top employers in warehouse,
                        production, and transport.
                    </p>

                    {/* BUTTONS */}
                    <div className="mt-8 flex gap-4">
                        <button className="bg-green-500 hover:bg-green-600 px-6 py-3 rounded-lg font-semibold flex items-center gap-2">
                            ✏️ Apply Now
                        </button>

                        <button className="border border-gray-400 px-6 py-3 rounded-lg flex items-center gap-2">
                            💼 View Open Positions
                        </button>
                    </div>

                    {/* TRUST */}
                    <div className="mt-10 flex items-center gap-6 text-sm">
                        <TrustItem num="500+" label="Workers Placed" />
                        <Divider />
                        <TrustItem num="15+" label="Years Experience" />
                        <Divider />
                        <TrustItem num="200+" label="Partner Companies" />
                    </div>
                </div>

                {/* RIGHT CARD */}
                <div className="relative rounded-2xl overflow-hidden">

                    {/* BG IMAGE */}
                    <div className="absolute inset-0 bg-[url('/images/hero_warehouse.png')] bg-cover opacity-60" />

                    {/* FORM */}
                    <div className="relative backdrop-blur-md bg-black/50 p-6 rounded-2xl">
                        <h3 className="text-lg font-semibold">Quick Application</h3>
                        <p className="text-sm text-gray-300 mb-4">
                            Get started in under 2 minutes
                        </p>

                        <form className="space-y-4">
                            <Input
                                placeholder="John Smith"
                                value={form.name}
                                onChange={(v) => setForm({ ...form, name: v })}
                            />
                            <Input
                                placeholder="you@example.com"
                                value={form.email}
                                onChange={(v) => setForm({ ...form, email: v })}
                            />
                            <Input
                                placeholder="+49 123 456 789"
                                value={form.phone}
                                onChange={(v) => setForm({ ...form, phone: v })}
                            />

                            <div className="border border-white/20 p-4 text-sm text-gray-300 rounded">
                                📎 Upload CV (PDF)
                            </div>

                            <button className="w-full bg-green-500 py-3 rounded-lg font-semibold">
                                Submit Application
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

/* SUB COMPONENTS */

const TrustItem = ({ num, label }: any) => (
    <div>
        <p className="text-green-400 font-bold text-lg">{num}</p>
        <p className="text-gray-400 text-xs">{label}</p>
    </div>
);

const Divider = () => (
    <div className="w-px h-6 bg-gray-500 opacity-40" />
);

const Input = ({ value, onChange, placeholder }: any) => (
    <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full px-4 py-2 rounded bg-white/10 border border-white/20 text-white outline-none"
    />
);