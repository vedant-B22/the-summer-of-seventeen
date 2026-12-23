"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Download, Sparkles } from "lucide-react";
import { BOOK_FACTS } from "@/lib/bookData";
import { useSite } from "@/components/providers/SiteContext";

const NOTEBOOK_STORAGE_KEY = "tsos_notebook_answer_v1";

export function NotebookPrompt() {
  const [answer, setAnswer] = useState("");
  const [saved, setSaved] = useState(false);
  const { reducedMotion } = useSite();

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      try {
        const existing = window.localStorage.getItem(NOTEBOOK_STORAGE_KEY);
        if (existing) setAnswer(existing);
      } catch {
        // ignore storage errors
      }
    });
    return () => cancelAnimationFrame(id);
  }, []);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!answer.trim()) return;
    try {
      window.localStorage.setItem(NOTEBOOK_STORAGE_KEY, answer.trim());
    } catch {
      // ignore storage errors
    }
    setSaved(true);
    setTimeout(() => setSaved(false), 2400);
  };

  const handleDownloadCard = () => {
    const text = answer.trim() || "To figure it out at my own pace.";
    const canvas = document.createElement("canvas");
    canvas.width = 1080;
    canvas.height = 1350;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Paper background
    ctx.fillStyle = "#F5EBDD";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Subtle ruled lines
    ctx.strokeStyle = "rgba(166, 90, 10, 0.14)";
    ctx.lineWidth = 2;
    for (let y = 220; y < 1180; y += 64) {
      ctx.beginPath();
      ctx.moveTo(90, y);
      ctx.lineTo(990, y);
      ctx.stroke();
    }

    // Header
    ctx.fillStyle = "#A65A0A";
    ctx.font = "600 26px sans-serif";
    ctx.fillText("THE SUMMER OF SEVENTEEN", 90, 130);

    ctx.fillStyle = "#0B1026";
    ctx.font = "italic 46px Georgia, serif";
    ctx.fillText("And YOU want ??", 90, 200);

    // User's answer wrapped
    ctx.fillStyle = "#120D09";
    ctx.font = "44px Georgia, serif";
    const words = text.split(" ");
    let line = "";
    let y = 335;
    for (const word of words) {
      const test = line + word + " ";
      if (ctx.measureText(test).width > 880) {
        ctx.fillText(line.trim(), 90, y);
        line = word + " ";
        y += 64;
      } else {
        line = test;
      }
    }
    if (line.trim()) ctx.fillText(line.trim(), 90, y);

    // Footer
    ctx.fillStyle = "#A65A0A";
    ctx.font = "italic 30px Georgia, serif";
    ctx.fillText(
      `— ${BOOK_FACTS.title} by ${BOOK_FACTS.author}`,
      90,
      1250
    );

    const link = document.createElement("a");
    link.download = "my-summer-of-seventeen-note.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  return (
    <section
      id="notebook"
      aria-label="The Notebook — And YOU want ??"
      className="relative py-24 px-6"
    >
      <div className="mx-auto max-w-3xl">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
          className="rounded-2xl border border-[#E8A24A]/35 bg-[#F5EBDD] p-8 sm:p-12 text-[#120D09] shadow-2xl"
        >
          <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.26em] text-[#A65A0A]">
            VI · People &amp; You
          </p>

          <p className="mt-4 font-serif text-lg leading-relaxed text-[#120D09]/85">
            Everyone seems to have a blueprint written for them before they even
            wake up. Ink on paper, kept private on your own device.
          </p>

          <h2 className="mt-5 font-handwritten text-3xl text-[#120D09] sm:text-4xl">
            And YOU want ??
          </h2>

          <form onSubmit={handleSave} className="mt-6 space-y-4">
            <label htmlFor="notebook-answer" className="sr-only">
              Write your answer
            </label>
            <textarea
              id="notebook-answer"
              rows={3}
              maxLength={220}
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              placeholder="Write what you want out of this year..."
              className="w-full rounded-xl border border-[#A65A0A]/30 bg-white/60 p-4 font-serif text-lg text-[#120D09] placeholder:text-[#120D09]/45 focus:border-[#A65A0A] focus:outline-none"
            />

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-full bg-[#0B1026] px-6 py-2.5 font-sans text-xs font-medium uppercase tracking-[0.18em] text-[#F5EBDD] transition-colors hover:bg-[#1F3D36]"
              >
                <Sparkles className="h-3.5 w-3.5 text-[#F2B134]" />
                {saved ? "Saved on this device" : "Save on my device"}
              </button>

              <button
                type="button"
                onClick={handleDownloadCard}
                className="inline-flex items-center gap-2 rounded-full border border-[#A65A0A]/45 px-5 py-2.5 font-sans text-xs font-medium uppercase tracking-[0.18em] text-[#120D09] transition-colors hover:bg-[#E8A24A]/15"
              >
                <Download className="h-3.5 w-3.5 text-[#A65A0A]" />
                Download image card
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
