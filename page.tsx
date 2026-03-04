"use client";

import { useState } from "react";
import PromptInput from "../../components/PromptInput";
import DeckPreview from "../../components/DeckPreview";
import { useDeckStore } from "../store/deckStore";

export default function Home() {
    const [prompt, setPrompt] = useState("");
    const [isGenerating, setIsGenerating] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const { slides, setSlides } = useDeckStore();

    const handleGenerate = async () => {
        if (!prompt) return;
        setIsGenerating(true);
        setError(null);
        setSlides([]);
        try {
            const res = await fetch("/api/generate", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ prompt }),
            });
            if (!res.ok) {
                throw new Error("Failed to generate deck. Please try again.");
            }
            const data = await res.json();
            setSlides(data.slides);
        } catch (error: any) {
            console.error("Error generating deck", error);
            setError(error.message || "An unexpected error occurred.");
        } finally {
            setIsGenerating(false);
        }
    };

    const handleApprove = async () => {
        if (!slides || slides.length === 0) return;
        try {
            const res = await fetch("/api/export", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ slides }),
            });
            if (!res.ok) {
                throw new Error("Failed to export PPT");
            }
            const blob = await res.blob();
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = "deck.pptx";
            document.body.appendChild(a);
            a.click();
            a.remove();
        } catch (error) {
            console.error("Approve error", error);
            alert("Export Failed.");
        }
    };

    return (
        <div className="relative min-h-screen flex flex-col">
            {/* Background Accents */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none -z-10">
                <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-primary/20 rounded-full blur-[120px]"></div>
                <div className="absolute top-[20%] -right-[5%] w-[30%] h-[30%] bg-primary/10 rounded-full blur-[100px]"></div>
            </div>

            {/* Navigation */}
            <header className="sticky top-0 z-50 px-6 py-4 border-b border-slate-200/10 glass-effect mx-auto w-full max-w-7xl mt-4 rounded-2xl">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="bg-primary p-2 rounded-lg flex items-center justify-center">
                            <span className="material-symbols-outlined text-white" style={{ fontSize: 24 }}>layers</span>
                        </div>
                        <h2 className="text-white text-xl font-extrabold tracking-tight">DeckForge</h2>
                    </div>
                    <nav className="hidden md:flex items-center gap-10">
                        <a className="text-slate-300 text-sm font-semibold hover:text-primary transition-colors" href="#">Features</a>
                        <a className="text-slate-300 text-sm font-semibold hover:text-primary transition-colors" href="#">Templates</a>
                        <a className="text-slate-300 text-sm font-semibold hover:text-primary transition-colors" href="#">Pricing</a>
                        <a className="text-slate-300 text-sm font-semibold hover:text-primary transition-colors" href="#">Showcase</a>
                    </nav>
                    <div className="flex items-center gap-4">
                        <button className="hidden sm:block text-slate-300 text-sm font-bold px-4 py-2 hover:text-white">Sign In</button>
                        <button className="bg-primary hover:bg-primary/90 text-white text-sm font-bold px-6 py-2.5 rounded-lg transition-all shadow-lg shadow-primary/20">
                            Get Started
                        </button>
                    </div>
                </div>
            </header>

            {/* Hero Section */}
            <main className="flex-1 flex flex-col items-center justify-center px-6 pt-20 pb-16 text-center relative">
                <div className="max-w-4xl mx-auto space-y-8">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-effect border border-primary/20 text-primary text-xs font-bold uppercase tracking-widest mb-4">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                        </span>
                        AI Powered Design Engine 2.0
                    </div>

                    <h1 className="text-5xl md:text-7xl font-black text-white leading-[1.1] tracking-tight">
                        Turn your ideas into{" "}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-400">
                            stunning slides
                        </span>{" "}
                        in minutes
                    </h1>

                    <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto font-medium leading-relaxed">
                        Experience the future of presentations. Our AI understands your vision and crafts professional, high-impact decks instantly.
                    </p>

                    {/* Premium Input Area */}
                    <PromptInput
                        prompt={prompt}
                        setPrompt={setPrompt}
                        handleGenerate={handleGenerate}
                        isGenerating={isGenerating}
                    />

                    {/* Error State */}
                    {error && (
                        <div className="w-full max-w-3xl mx-auto bg-red-500/10 border border-red-500/20 text-red-400 px-6 py-4 rounded-2xl flex items-center text-sm">
                            <span className="mr-3">⚠️</span>
                            <p>{error}</p>
                        </div>
                    )}

                    {/* Trust Badges */}
                    {!slides?.length && (
                        <div className="flex flex-wrap justify-center gap-8 pt-12">
                            <div className="flex items-center gap-2 text-slate-500">
                                <span className="material-symbols-outlined text-primary text-xl">check_circle</span>
                                <span className="text-sm font-semibold tracking-wide">No Credit Card</span>
                            </div>
                            <div className="flex items-center gap-2 text-slate-500">
                                <span className="material-symbols-outlined text-primary text-xl">check_circle</span>
                                <span className="text-sm font-semibold tracking-wide">Export to PPTX</span>
                            </div>
                            <div className="flex items-center gap-2 text-slate-500">
                                <span className="material-symbols-outlined text-primary text-xl">check_circle</span>
                                <span className="text-sm font-semibold tracking-wide">Custom Branding</span>
                            </div>
                        </div>
                    )}
                </div>

                {/* Deck Preview (shows after generation) */}
                <div className="w-full max-w-7xl mx-auto mt-12">
                    <DeckPreview handleApprove={handleApprove} />
                </div>
            </main>

            {/* Stats Section */}
            {!slides?.length && (
                <>
                    <section className="max-w-7xl mx-auto w-full px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="glass-effect p-8 rounded-2xl border border-slate-200/5 group hover:border-primary/30 transition-all">
                            <p className="text-slate-400 text-sm font-bold uppercase tracking-widest mb-1">Slides Generated</p>
                            <h3 className="text-4xl font-black text-white">2.4M<span className="text-primary">+</span></h3>
                            <div className="w-12 h-1 bg-primary/20 mt-4 rounded-full group-hover:w-full transition-all duration-500"></div>
                        </div>
                        <div className="glass-effect p-8 rounded-2xl border border-slate-200/5 group hover:border-primary/30 transition-all">
                            <p className="text-slate-400 text-sm font-bold uppercase tracking-widest mb-1">Active Creators</p>
                            <h3 className="text-4xl font-black text-white">580K<span className="text-primary">+</span></h3>
                            <div className="w-12 h-1 bg-primary/20 mt-4 rounded-full group-hover:w-full transition-all duration-500"></div>
                        </div>
                        <div className="glass-effect p-8 rounded-2xl border border-slate-200/5 group hover:border-primary/30 transition-all">
                            <p className="text-slate-400 text-sm font-bold uppercase tracking-widest mb-1">Time Saved</p>
                            <h3 className="text-4xl font-black text-white">1.8M<span className="text-primary">hrs</span></h3>
                            <div className="w-12 h-1 bg-primary/20 mt-4 rounded-full group-hover:w-full transition-all duration-500"></div>
                        </div>
                    </section>

                    {/* Feature Grid */}
                    <section className="max-w-7xl mx-auto w-full px-6 py-24 space-y-16">
                        <div className="flex flex-col md:flex-row justify-between items-end gap-6">
                            <div className="max-w-2xl space-y-4">
                                <h2 className="text-4xl md:text-5xl font-black text-white">AI-Powered <br />Design Excellence</h2>
                                <p className="text-slate-400 text-lg">Focus on your message while our engine handles the aesthetics, layouts, and data visualization with unmatched precision.</p>
                            </div>
                            <button className="px-6 py-3 rounded-xl border border-primary/30 text-primary font-bold hover:bg-primary/5 transition-all">View All Features</button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            <div className="group space-y-6">
                                <div className="aspect-video w-full rounded-2xl overflow-hidden relative border border-slate-200/10">
                                    <div className="absolute inset-0 bg-primary/20 mix-blend-overlay"></div>
                                    <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt="Intelligent Layouts" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBmejXCIla3RJOiHzhJLdtaVD-vTwhgq7dmHkX9AnnmUb4gKRPjvMdhDi98HBZJArbLYaywQFXpvEoYNUlOuOuuSsZjNp4fkoikW1MFxPT0jHfpcERLyicFTDhNIFqwLUfZ5lutmsG6Ms6pzo4tIkxheFbFv3KGSADNKmk7nky-8fSBaDex4qT5Xwhc5qLUPqA3Q5HUM02powb8ECj6iUfX_YShfqi6bN_g30s_-qDjKq9h60baqnkSB5FN-piNzIZLfrsIVRYYe40" />
                                </div>
                                <div className="space-y-2">
                                    <h4 className="text-xl font-bold text-white flex items-center gap-2">
                                        Intelligent Layouts
                                        <span className="material-symbols-outlined text-primary text-sm">auto_fix_high</span>
                                    </h4>
                                    <p className="text-slate-400 leading-relaxed">Smart grids that adapt to your content automatically, ensuring perfect alignment every single time.</p>
                                </div>
                            </div>

                            <div className="group space-y-6">
                                <div className="aspect-video w-full rounded-2xl overflow-hidden relative border border-slate-200/10">
                                    <div className="absolute inset-0 bg-blue-500/10 mix-blend-overlay"></div>
                                    <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt="Brand Consistency" src="https://lh3.googleusercontent.com/aida-public/AB6AXuACp1Bmi8kGGA9IslohB3WKzWHyPIOQq2eX-swEWnGsJ-RwO1Dwfgmn6XAIylzvy93IbeSChfasuJmmb6UDlJyIft4YM0E4zRPx7l7SjOtKxhndk2H-ITnXakoYaGAaTwogAAKVNQSgqiryJx95wvpUHWnVHU_qglZrd_rfnl4UPA_mr9MfAxPr9iWuDJLP9o5YqAdgmcfdI5W2fh7oykPdUDgacyJCnuI_b7v9EyR0AojyWEwqXsVnKFXqjO1CbSX-vLc215EPqbM" />
                                </div>
                                <div className="space-y-2">
                                    <h4 className="text-xl font-bold text-white flex items-center gap-2">
                                        Brand Consistency
                                        <span className="material-symbols-outlined text-primary text-sm">palette</span>
                                    </h4>
                                    <p className="text-slate-400 leading-relaxed">Apply your brand colors, logos, and custom typography across all slides with a single click.</p>
                                </div>
                            </div>

                            <div className="group space-y-6">
                                <div className="aspect-video w-full rounded-2xl overflow-hidden relative border border-slate-200/10">
                                    <div className="absolute inset-0 bg-primary/10 mix-blend-overlay"></div>
                                    <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt="Dynamic Visualization" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCgb3HLyyIF9U8SYHXdEfr4Pj671KB4nTHAWVp5Oq9oYLRdd05yHZ80Jsd1Z-fIfQtGn4Edg_jaPdf7z45iXLpJZ0gfnsKXIupJRU215pP9q1PgYIELphu9WPMxTxph-281b24SdSM709-ZuMCgcFDKS7_3D8-MCP_8gWP068NeNNKorE0MHtEYedU-gIjxLxMr3TzZAnTeWENBjseFz0MTFH-T4GNs_HZ-l90qNo0WHeQmf0H86yyVKIW7WfHlymGX5x3rIIRjF1A" />
                                </div>
                                <div className="space-y-2">
                                    <h4 className="text-xl font-bold text-white flex items-center gap-2">
                                        Dynamic Visualization
                                        <span className="material-symbols-outlined text-primary text-sm">query_stats</span>
                                    </h4>
                                    <p className="text-slate-400 leading-relaxed">Transform complex spreadsheets into stunning, readable charts that tell a compelling story.</p>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Trusted By */}
                    <section className="bg-slate-900/30 py-16 border-y border-slate-200/5">
                        <div className="max-w-7xl mx-auto px-6">
                            <p className="text-center text-slate-500 text-sm font-bold uppercase tracking-widest mb-10">Trusted by modern teams globally</p>
                            <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
                                <span className="text-2xl font-black text-slate-400 italic">TECHFLOW</span>
                                <span className="text-2xl font-black text-slate-400 italic">NEXUS</span>
                                <span className="text-2xl font-black text-slate-400 italic">VANTAGE</span>
                                <span className="text-2xl font-black text-slate-400 italic">AETHER</span>
                                <span className="text-2xl font-black text-slate-400 italic">LUMINA</span>
                            </div>
                        </div>
                    </section>

                    {/* CTA Section */}
                    <section className="max-w-7xl mx-auto w-full px-6 py-24">
                        <div className="relative rounded-3xl overflow-hidden bg-primary p-12 md:p-20 text-center space-y-8">
                            <div className="absolute inset-0 bg-gradient-to-br from-primary via-blue-700 to-indigo-900"></div>
                            <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-white/10 rounded-full blur-[80px]"></div>
                            <div className="relative z-10 max-w-2xl mx-auto space-y-6">
                                <h2 className="text-4xl md:text-5xl font-black text-white">Ready to elevate your presentations?</h2>
                                <p className="text-blue-100 text-lg md:text-xl font-medium">Join 500,000+ professionals who have stopped wasting hours on PowerPoint and started crafting stories.</p>
                                <div className="pt-6">
                                    <button className="bg-white text-primary hover:bg-blue-50 px-10 py-4 rounded-xl font-black text-lg transition-all shadow-xl shadow-black/20">
                                        Build Your First Deck Free
                                    </button>
                                </div>
                            </div>
                        </div>
                    </section>
                </>
            )}

            {/* Footer */}
            <footer className="mt-auto border-t border-slate-200/5 py-12 px-6">
                <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-10">
                    <div className="col-span-2 space-y-6">
                        <div className="flex items-center gap-3">
                            <div className="bg-primary p-2 rounded-lg">
                                <span className="material-symbols-outlined text-white" style={{ fontSize: 20 }}>layers</span>
                            </div>
                            <h2 className="text-white text-lg font-extrabold">DeckForge</h2>
                        </div>
                        <p className="text-slate-500 max-w-xs text-sm leading-relaxed">The professional AI design partner for the next generation of presenters and storytellers.</p>
                    </div>
                    <div className="space-y-4">
                        <h4 className="text-white font-bold">Product</h4>
                        <ul className="text-slate-500 text-sm space-y-2">
                            <li><a className="hover:text-primary transition-colors" href="#">Features</a></li>
                            <li><a className="hover:text-primary transition-colors" href="#">Pricing</a></li>
                            <li><a className="hover:text-primary transition-colors" href="#">Templates</a></li>
                        </ul>
                    </div>
                    <div className="space-y-4">
                        <h4 className="text-white font-bold">Company</h4>
                        <ul className="text-slate-500 text-sm space-y-2">
                            <li><a className="hover:text-primary transition-colors" href="#">About</a></li>
                            <li><a className="hover:text-primary transition-colors" href="#">Careers</a></li>
                            <li><a className="hover:text-primary transition-colors" href="#">Blog</a></li>
                        </ul>
                    </div>
                    <div className="space-y-4">
                        <h4 className="text-white font-bold">Connect</h4>
                        <div className="flex gap-4">
                            <a className="text-slate-500 hover:text-white transition-colors" href="#"><span className="material-symbols-outlined">public</span></a>
                            <a className="text-slate-500 hover:text-white transition-colors" href="#"><span className="material-symbols-outlined">share</span></a>
                            <a className="text-slate-500 hover:text-white transition-colors" href="#"><span className="material-symbols-outlined">alternate_email</span></a>
                        </div>
                    </div>
                </div>
                <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-slate-200/5 text-center text-slate-600 text-xs">
                    © 2024 DeckForge AI. All rights reserved. Built for creators.
                </div>
            </footer>
        </div>
    );
}
