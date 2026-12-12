import React from 'react';

export const CAPTION_DEMO = {
  impact: {
    text: 'WAIT FOR IT',
    cls: 'font-extrabold tracking-tight text-yellow-300 drop-shadow-[0_2px_3px_rgba(0,0,0,0.95)] uppercase',
  },
  highlight: {
    text: 'THIS IS INSANE',
    cls: 'font-bold bg-yellow-300 text-black px-1.5 py-0.5 rounded-sm uppercase tracking-wide',
  },
  comic: {
    text: 'NO WAY!!',
    cls: 'font-black italic text-white bg-rose-600 px-1.5 py-0.5 rounded border border-white/80 uppercase shadow',
  },
  karaoke: {
    text: 'ONE WORD NEXT',
    cls: 'font-bold text-cyan-300 drop-shadow-[0_1px_3px_rgba(0,0,0,0.95)] uppercase tracking-wide',
  },
  bullet_points: {
    text: '• Key takeaway',
    cls: 'font-semibold text-white bg-black/75 px-2 py-0.5 rounded border-l-2 border-emerald-400 text-left',
  },
  minimal_serif: {
    text: 'The real story',
    cls: 'font-serif italic text-zinc-100 drop-shadow-[0_1px_3px_rgba(0,0,0,0.95)]',
  },
  bold_box: {
    text: 'MUST WATCH',
    cls: 'font-extrabold bg-zinc-900/90 text-white border border-zinc-500/50 px-2 py-0.5 rounded uppercase tracking-wider',
  },
  cinematic_sub: {
    text: 'Everything changed that day',
    cls: 'font-medium tracking-wide text-amber-100 drop-shadow-[0_2px_4px_rgba(0,0,0,0.95)] text-center',
  },
  red_bold: {
    text: 'WATCH TILL END',
    cls: 'font-black text-rose-400 drop-shadow-[0_2px_4px_rgba(0,0,0,1)] uppercase tracking-tighter',
  },
  yellow_pop: {
    text: 'DON\'T MISS THIS',
    cls: 'font-black text-amber-300 drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)] uppercase',
  },
  clean_subtitle: {
    text: 'The future of modern technology',
    cls: 'font-sans font-medium text-white/95 bg-black/60 px-2 py-0.5 rounded-full backdrop-blur-sm',
  },
  bold_headline: {
    text: 'BREAKING INSIGHT',
    cls: 'font-black text-amber-400 bg-black/80 px-2 py-0.5 rounded border border-amber-400/40 uppercase',
  },
  ticker_tape: {
    text: 'LIVE: LATEST REPORT',
    cls: 'font-mono text-white bg-red-600/90 px-1.5 py-0.5 rounded-sm uppercase tracking-wider',
  },
  code_syntax_highlight: {
    text: 'const viral = true;',
    cls: 'font-mono text-emerald-300 bg-zinc-950/90 px-2 py-0.5 rounded border border-emerald-500/30',
  },
  typewriter: {
    text: 'Chapter 1: The Beginning',
    cls: 'font-mono text-zinc-200 bg-stone-900/80 px-1.5 py-0.5 rounded border-b border-zinc-400',
  },
  step_numbering: {
    text: 'STEP 01: THE FOUNDATION',
    cls: 'font-bold text-amber-300 bg-zinc-900/90 px-2 py-0.5 rounded border border-amber-400/50 uppercase',
  },
  lyric_pulse: {
    text: '♪ Rhythm in my heart ♪',
    cls: 'font-serif italic text-purple-300 drop-shadow-[0_1px_3px_rgba(147,51,234,0.6)]',
  },
  dynamic_pop: {
    text: 'WHAT HAPPENED NEXT',
    cls: 'font-black text-yellow-300 bg-indigo-950/90 px-2 py-0.5 rounded border border-yellow-300/40 uppercase',
  },
  financial_clean: {
    text: '+$24,500 NET PROFIT',
    cls: 'font-mono font-bold text-emerald-400 bg-zinc-900/90 px-2 py-0.5 rounded border border-emerald-400/40',
  },
  ingredient_badge: {
    text: '2 CUPS ORGANIC FLOUR',
    cls: 'font-semibold text-amber-200 bg-stone-900/90 px-2 py-0.5 rounded border border-amber-200/30 uppercase',
  },
  destination_tag: {
    text: '📍 TOKYO, JAPAN',
    cls: 'font-bold text-sky-200 bg-blue-950/80 px-2 py-0.5 rounded border border-sky-400/40 uppercase',
  },
  score_ticker: {
    text: 'FINAL SCORE 98 - 94',
    cls: 'font-mono font-extrabold text-white bg-red-950/90 px-2 py-0.5 rounded border border-red-500/50',
  },
  documentary_sans: {
    text: 'November 22, 2026',
    cls: 'font-sans font-light tracking-widest text-zinc-300 bg-black/60 px-2 py-0.5 rounded uppercase',
  },
};

function LayoutVisual({ layout, category, compact }) {
  const txt = compact ? 'text-[6px]' : 'text-[9px]';
  const badgeTxt = compact ? 'text-[5px]' : 'text-[7px]';

  // 1. Stacked Top Cam (20% Webcam / 80% Gameplay)
  if (layout === 'stacked_top_cam') {
    return (
      <>
        <div className="h-[22%] bg-gradient-to-br from-indigo-900 via-slate-800 to-zinc-900 border-b border-amber-400/70 flex items-center justify-center relative overflow-hidden">
          <div className="w-5 h-5 rounded-full bg-amber-300/25 border border-amber-200/60 flex items-center justify-center">
            <div className="w-2.5 h-2.5 rounded-full bg-amber-200/80" />
          </div>
          <span className={`absolute bottom-0.5 right-1 font-mono text-amber-200/90 font-bold ${badgeTxt}`}>20% CAM</span>
          <span className={`absolute top-1 left-1.5 font-mono text-emerald-400 flex items-center gap-0.5 ${badgeTxt}`}>
            <span className="w-1 h-1 rounded-full bg-emerald-400 animate-ping" /> LIVE
          </span>
        </div>
        <div className="h-[78%] bg-gradient-to-br from-emerald-950 via-zinc-900 to-cyan-950 flex flex-col items-center justify-center relative overflow-hidden">
          <div className="w-10 h-6 rounded border border-emerald-400/35 bg-emerald-500/10 flex items-center justify-center">
            <div className="w-2 h-2 rounded-full bg-emerald-400/70" />
          </div>
          <span className={`mt-1 font-mono text-emerald-200/75 ${txt}`}>80% GAMEPLAY</span>
        </div>
      </>
    );
  }

  // 2. Corner Picture-in-Picture Facecam
  if (layout === 'gameplay_with_facecam') {
    return (
      <div className="flex-1 bg-gradient-to-br from-purple-950 via-zinc-900 to-sky-950 flex items-center justify-center relative overflow-hidden">
        <span className={`font-mono text-sky-200/75 ${txt}`}>FULL GAMEPLAY</span>
        <div className={`absolute top-1.5 right-1.5 ${compact ? 'w-6 h-5' : 'w-12 h-9'} rounded bg-slate-800 border-2 border-brass/80 shadow-md flex flex-col items-center justify-center overflow-hidden`}>
          <div className="w-2 h-2 rounded-full bg-amber-200/90" />
          <span className={`font-mono text-white/80 ${badgeTxt}`}>CAM</span>
        </div>
      </div>
    );
  }

  // 3. Two-Speaker Split (50% / 50% Dual Split)
  if (layout === 'split_two_speaker' || layout === 'split') {
    return (
      <>
        <div className="h-1/2 bg-gradient-to-br from-slate-800 to-zinc-900 border-b border-brass/50 flex flex-col items-center justify-center gap-0.5 relative overflow-hidden">
          <div className="w-4 h-4 rounded-full bg-sky-300/40 border border-sky-200/60 flex items-center justify-center">
            <div className="w-2 h-2 rounded-full bg-sky-200/80" />
          </div>
          <span className={`font-mono text-sky-200 font-semibold ${txt}`}>SPEAKER 1 (50%)</span>
          <div className="absolute top-1 left-1.5 flex gap-0.5">
            <span className="w-0.5 h-1.5 bg-sky-400 rounded-full" />
            <span className="w-0.5 h-2.5 bg-sky-400 rounded-full animate-pulse" />
            <span className="w-0.5 h-1.5 bg-sky-400 rounded-full" />
          </div>
        </div>
        <div className="h-1/2 bg-gradient-to-br from-zinc-900 to-stone-900 flex flex-col items-center justify-center gap-0.5 relative overflow-hidden">
          <div className="w-4 h-4 rounded-full bg-amber-300/40 border border-amber-200/60 flex items-center justify-center">
            <div className="w-2 h-2 rounded-full bg-amber-200/80" />
          </div>
          <span className={`font-mono text-amber-200 font-semibold ${txt}`}>SPEAKER 2 (50%)</span>
          <div className="absolute bottom-1 left-1.5 flex gap-0.5">
            <span className="w-0.5 h-2 bg-amber-400 rounded-full animate-pulse" />
            <span className="w-0.5 h-1 bg-amber-400 rounded-full" />
            <span className="w-0.5 h-2.5 bg-amber-400 rounded-full animate-pulse" />
          </div>
        </div>
      </>
    );
  }

  // 4. Multi-Speaker Panel (3-4 People / Roundtable Debate)
  if (layout === 'panel_multi_speaker' || layout === 'panel_three_speaker' || layout === 'panel_four_speaker' || layout === 'panel') {
    return (
      <div className="flex-1 grid grid-cols-2 grid-rows-2 bg-zinc-950 gap-[1px] p-[1px] relative overflow-hidden">
        <div className="bg-gradient-to-br from-slate-800 to-zinc-900 flex flex-col items-center justify-center p-0.5 rounded-[2px] border border-sky-400/30">
          <div className="w-3 h-3 rounded-full bg-sky-300/50 border border-sky-200/70" />
          <span className={`font-mono text-sky-200 ${badgeTxt}`}>HOST 1</span>
        </div>
        <div className="bg-gradient-to-br from-zinc-800 to-stone-900 flex flex-col items-center justify-center p-0.5 rounded-[2px] border border-amber-400/30">
          <div className="w-3 h-3 rounded-full bg-amber-300/50 border border-amber-200/70" />
          <span className={`font-mono text-amber-200 ${badgeTxt}`}>HOST 2</span>
        </div>
        <div className="bg-gradient-to-br from-slate-900 to-indigo-950 flex flex-col items-center justify-center p-0.5 rounded-[2px] border border-emerald-400/30">
          <div className="w-3 h-3 rounded-full bg-emerald-300/50 border border-emerald-200/70" />
          <span className={`font-mono text-emerald-200 ${badgeTxt}`}>GUEST 1</span>
        </div>
        <div className="bg-gradient-to-br from-stone-900 to-purple-950 flex flex-col items-center justify-center p-0.5 rounded-[2px] border border-purple-400/30">
          <div className="w-3 h-3 rounded-full bg-purple-300/50 border border-purple-200/70" />
          <span className={`font-mono text-purple-200 ${badgeTxt}`}>STUDIO</span>
        </div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-black/80 border border-brass/60 rounded px-1 py-0.2 pointer-events-none">
          <span className={`font-mono text-brass font-bold ${badgeTxt}`}>MULTI-SPEAKER</span>
        </div>
      </div>
    );
  }

  // 5. Active Speaker Switch / Reaction
  if (layout === 'active_speaker_switch') {
    return (
      <div className="flex-1 bg-gradient-to-br from-zinc-900 via-stone-900 to-zinc-950 flex flex-col items-center justify-center relative overflow-hidden">
        <div className="w-8 h-8 rounded-full bg-amber-400/20 border-2 border-brass shadow-[0_0_12px_rgba(234,179,8,0.3)] flex items-center justify-center animate-pulse">
          <div className="w-4 h-4 rounded-full bg-amber-200/80" />
        </div>
        <span className={`mt-1.5 font-mono text-brass font-semibold ${txt}`}>ACTIVE SPEAKER</span>
        <div className="absolute top-1.5 right-1.5 bg-red-600/90 text-white font-mono px-1 py-0.2 rounded-sm flex items-center gap-0.5 text-[5px]">
          <span className="w-1 h-1 rounded-full bg-white animate-ping" /> AUTO-CUT
        </div>
      </div>
    );
  }

  // 6. Screencast & Presenter
  if (layout === 'screencast' || layout === 'screen_and_presenter') {
    return (
      <>
        <div className="h-[62%] bg-gradient-to-br from-zinc-900 via-slate-900 to-indigo-950 border-b border-indigo-400/50 flex flex-col items-center justify-center p-1 relative overflow-hidden">
          <div className="w-4/5 h-3/5 rounded border border-indigo-400/40 bg-black/50 p-1 space-y-1">
            <div className="h-1 w-2/3 bg-indigo-400/50 rounded" />
            <div className="h-1 w-1/2 bg-emerald-400/40 rounded" />
            <div className="h-1 w-3/4 bg-zinc-500/40 rounded" />
          </div>
          <span className={`mt-1 font-mono text-indigo-200/90 font-medium ${txt}`}>PRESENTATION (62%)</span>
        </div>
        <div className="h-[38%] bg-gradient-to-br from-slate-800 to-zinc-900 flex flex-col items-center justify-center gap-0.5">
          <div className="w-3.5 h-3.5 rounded-full bg-amber-200/70 border border-amber-200/50" />
          <span className={`font-mono text-zinc-300 ${txt}`}>PRESENTER (38%)</span>
        </div>
      </>
    );
  }

  // 7. Code Viewport Focus
  if (layout === 'code_viewport_focus') {
    return (
      <div className="flex-1 bg-zinc-950 flex flex-col p-2 relative overflow-hidden border border-zinc-800">
        <div className="flex items-center gap-1 border-b border-zinc-800 pb-1 mb-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
          <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
          <span className={`font-mono text-zinc-400 ml-1 ${badgeTxt}`}>editor.ts</span>
        </div>
        <div className="space-y-1 flex-1 font-mono">
          <div className="h-1 w-4/5 bg-indigo-400/60 rounded" />
          <div className="h-1 w-3/5 bg-emerald-400/60 rounded" />
          <div className="h-1 w-2/3 bg-amber-400/50 rounded" />
          <div className="h-1 w-1/2 bg-sky-400/60 rounded" />
          <div className="h-1 w-3/4 bg-zinc-600/60 rounded" />
        </div>
        <div className={`absolute bottom-1.5 right-1.5 ${compact ? 'w-5 h-5' : 'w-8 h-8'} rounded-full bg-slate-800 border border-amber-300/80 flex items-center justify-center`}>
          <div className="w-2 h-2 rounded-full bg-amber-200/80" />
        </div>
      </div>
    );
  }

  // 8. Chart & Presenter
  if (layout === 'chart_and_presenter') {
    return (
      <>
        <div className="h-[60%] bg-zinc-950 border-b border-emerald-500/40 flex flex-col items-center justify-center p-1.5 relative">
          <div className="w-full h-3/4 flex items-end justify-around px-2 gap-1 border-b border-zinc-700">
            <div className="w-2 bg-emerald-500/50 h-[30%] rounded-t" />
            <div className="w-2 bg-emerald-500/60 h-[50%] rounded-t" />
            <div className="w-2 bg-emerald-500/80 h-[80%] rounded-t" />
            <div className="w-2 bg-emerald-400 h-[100%] rounded-t" />
          </div>
          <span className={`font-mono text-emerald-300 mt-1 ${txt}`}>FINANCE CHART</span>
        </div>
        <div className="h-[40%] bg-gradient-to-br from-zinc-900 to-stone-900 flex flex-col items-center justify-center">
          <div className="w-3.5 h-3.5 rounded-full bg-amber-200/70 mb-0.5" />
          <span className={`font-mono text-zinc-300 ${txt}`}>ANALYST</span>
        </div>
      </>
    );
  }

  // 9. Step Card Overlay
  if (layout === 'step_card_overlay') {
    return (
      <div className="flex-1 bg-gradient-to-br from-stone-900 via-zinc-900 to-neutral-950 flex flex-col items-center justify-center relative p-2">
        <div className="w-6 h-6 rounded-full bg-amber-200/40 border border-amber-100/60 mb-2" />
        <div className="w-4/5 bg-zinc-900/90 border border-brass/70 rounded p-1 space-y-0.5 shadow-md">
          <div className={`font-mono text-brass font-bold ${badgeTxt}`}>STEP 01: START</div>
          <div className="h-1 w-full bg-zinc-700 rounded" />
        </div>
      </div>
    );
  }

  // 10. News Bulletin / Broadcast Lower Third
  if (layout === 'broadcast_lower_third' || layout === 'news_anchor_inset') {
    return (
      <div className="flex-1 bg-gradient-to-br from-blue-950 via-slate-900 to-zinc-950 flex flex-col items-center justify-center relative overflow-hidden">
        <div className="w-7 h-7 rounded-full bg-amber-200/40 border border-amber-100/60 mb-3" />
        <div className="absolute top-1.5 left-1.5 bg-red-600 text-white font-mono font-bold px-1 py-0.2 rounded text-[5px]">
          LIVE NEWS
        </div>
        <div className="absolute bottom-0 inset-x-0 bg-blue-900/90 border-t-2 border-red-500 p-1 flex flex-col">
          <span className={`font-mono text-white font-bold truncate ${badgeTxt}`}>BREAKING HEADLINE</span>
          <span className={`font-mono text-yellow-300 text-[5px] truncate`}>● MARKETS RALLY WORLDWIDE</span>
        </div>
      </div>
    );
  }

  // 11. Audio Visualizer Pulse
  if (layout === 'centered_visualizer') {
    return (
      <div className="flex-1 bg-gradient-to-br from-purple-950 via-zinc-900 to-indigo-950 flex flex-col items-center justify-center relative p-2">
        <div className="w-8 h-8 rounded-md bg-zinc-800 border border-purple-400/40 flex items-center justify-center mb-2 shadow-lg">
          <span className="text-purple-300 text-xs">🎵</span>
        </div>
        <div className="flex items-center gap-0.5 h-5">
          <span className="w-0.5 bg-cyan-400 h-2 rounded animate-pulse" />
          <span className="w-0.5 bg-purple-400 h-4 rounded animate-pulse" />
          <span className="w-0.5 bg-pink-400 h-5 rounded animate-pulse" />
          <span className="w-0.5 bg-purple-400 h-3 rounded animate-pulse" />
          <span className="w-0.5 bg-cyan-400 h-1.5 rounded animate-pulse" />
        </div>
        <span className={`font-mono text-purple-200 mt-1 ${txt}`}>AUDIO REACTIVE</span>
      </div>
    );
  }

  // 12. Cinematic Widescreen Boxed
  if (layout === 'cinematic_widescreen_boxed') {
    return (
      <div className="flex-1 bg-black flex flex-col justify-between relative overflow-hidden">
        <div className="h-[18%] bg-zinc-950 border-b border-zinc-800 flex items-center justify-center">
          <span className={`font-mono text-zinc-500 ${badgeTxt}`}>LETTERBOX</span>
        </div>
        <div className="h-[64%] bg-gradient-to-br from-stone-900 to-zinc-900 flex items-center justify-center relative">
          <div className="w-5 h-5 rounded-full bg-amber-200/30" />
          <span className={`absolute bottom-1 font-mono text-zinc-300 ${txt}`}>CINEMATIC 16:9</span>
        </div>
        <div className="h-[18%] bg-zinc-950 border-t border-zinc-800 flex items-center justify-center">
          <span className={`font-mono text-amber-200/80 ${badgeTxt}`}>CINEMA BAR</span>
        </div>
      </div>
    );
  }

  // 13. Vlog Framing (Handheld Viewfinder)
  if (layout === 'vlog_framing') {
    return (
      <div className="flex-1 bg-gradient-to-br from-stone-800 via-zinc-900 to-neutral-950 flex flex-col items-center justify-center relative p-1.5 overflow-hidden">
        <div className="absolute top-1 left-1.5 flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-ping" />
          <span className={`font-mono text-red-400 font-bold ${badgeTxt}`}>REC [00:14:22]</span>
        </div>
        <div className="w-7 h-7 rounded-full bg-amber-200/40 border border-amber-100/50 mb-1" />
        <span className={`font-mono text-zinc-200/90 ${txt}`}>VLOG FRAMING</span>
        <div className="absolute inset-1 border border-dashed border-white/20 rounded pointer-events-none" />
      </div>
    );
  }

  // 14. Stacked Gameplay (Dual Gameplay Views)
  if (layout === 'stacked_gameplay') {
    return (
      <>
        <div className="h-1/2 bg-gradient-to-br from-purple-950 to-zinc-900 border-b border-white/40 flex flex-col items-center justify-center gap-1">
          <span className={`font-mono text-purple-200 ${txt}`}>GAMEPLAY ACTION</span>
        </div>
        <div className="h-1/2 bg-gradient-to-br from-emerald-950 to-zinc-900 flex flex-col items-center justify-center gap-1">
          <span className={`font-mono text-emerald-200 ${txt}`}>PLAYER POV</span>
        </div>
      </>
    );
  }

  // 15. Sports & Athletic Motion Track
  if (layout === 'full_athlete_frame' || layout === 'wide_field_track' || layout === 'full_dancer_track') {
    return (
      <div className="flex-1 bg-gradient-to-br from-emerald-950 via-zinc-900 to-teal-950 flex flex-col items-center justify-center relative overflow-hidden">
        <div className="w-5 h-9 border-2 border-emerald-400/80 rounded bg-emerald-400/10 flex flex-col items-center justify-center relative shadow-[0_0_8px_rgba(52,211,153,0.3)]">
          <div className="w-2 h-2 rounded-full bg-emerald-200" />
          <div className="w-1.5 h-3 bg-emerald-300 mt-0.5 rounded-sm" />
        </div>
        <span className={`mt-1 font-mono text-emerald-300 font-semibold ${txt}`}>ATHLETE TRACK</span>
      </div>
    );
  }

  // Default / Center Framing (Talking Head or Gameplay)
  const isGaming = category === 'gaming' || layout === 'gameplay_center';
  return (
    <div
      className={`flex-1 flex flex-col items-center justify-center relative overflow-hidden ${
        isGaming
          ? 'bg-gradient-to-br from-emerald-950 via-zinc-900 to-blue-950'
          : 'bg-gradient-to-br from-stone-800 via-zinc-900 to-neutral-950'
      }`}
    >
      {!isGaming && (
        <div className="w-6 h-6 rounded-full bg-amber-200/35 border border-amber-100/50 mb-1 flex items-center justify-center">
          <div className="w-3 h-3 rounded-full bg-amber-200/70" />
        </div>
      )}
      {isGaming && (
        <div className="w-7 h-7 rounded border border-emerald-400/40 bg-emerald-500/10 flex items-center justify-center mb-1">
          <div className="w-2 h-2 rounded-full bg-emerald-400/80" />
        </div>
      )}
      <span className={`font-mono text-zinc-200/90 font-medium ${txt}`}>
        {isGaming ? 'CENTER GAMEPLAY' : 'CENTER SPEAKER'}
      </span>
    </div>
  );
}

/**
 * Miniature 9:16 visual demo preview for any clip template so users can see
 * the exact frame split and caption style before starting a job.
 */
export default function TemplatePreview({ template, size = 'md' }) {
  if (!template) return null;
  const compact = size === 'sm';
  const dims = size === 'lg' ? 'w-[180px] h-[320px]' : compact ? 'w-[58px] h-[103px]' : 'w-[88px] h-[156px]';
  const cap = CAPTION_DEMO[template.caption_preset] || CAPTION_DEMO.impact;
  const capSize = size === 'lg' ? 'text-[11px]' : compact ? 'text-[6px]' : 'text-[8px]';

  return (
    <div
      className={`${dims} shrink-0 bg-black rounded-md border border-rule2 relative overflow-hidden flex flex-col shadow-lg select-none ring-1 ring-black/40`}
      title={`${template.name} (${template.layout})`}
    >
      <LayoutVisual layout={template.layout} category={template.category} compact={compact} />
      <div className={`absolute ${compact ? 'bottom-1.5' : size === 'lg' ? 'bottom-5' : 'bottom-3.5'} inset-x-1 flex justify-center pointer-events-none`}>
        <span className={`${capSize} leading-tight text-center px-1 ${cap.cls}`}>
          {cap.text}
        </span>
      </div>
    </div>
  );
}
