import React, { useState, useMemo } from 'react';
import { Loader2, Calendar, CheckCircle, AlertCircle, ChevronLeft, ChevronRight, Circle, ExternalLink, Share2, Youtube } from 'lucide-react';
import { apiFetch } from '../lib/api';
import { platformOptions, defaultPlatformFlags, flagsFromList } from '../lib/socialPlatforms';
import Modal from './ui/Modal';
import SegmentedControl from './ui/SegmentedControl';
import TikTokDraftNotice from './TikTokDraftNotice';

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const TIMEZONES = [
    { value: 'Pacific/Midway', label: '(GMT-11:00) Midway' },
    { value: 'Pacific/Honolulu', label: '(GMT-10:00) Honolulu' },
    { value: 'America/Anchorage', label: '(GMT-09:00) Alaska' },
    { value: 'America/Los_Angeles', label: '(GMT-08:00) Los Angeles' },
    { value: 'America/Denver', label: '(GMT-07:00) Denver' },
    { value: 'America/Mexico_City', label: '(GMT-06:00) Mexico City' },
    { value: 'America/Chicago', label: '(GMT-06:00) Chicago' },
    { value: 'America/New_York', label: '(GMT-05:00) New York' },
    { value: 'America/Bogota', label: '(GMT-05:00) Bogota' },
    { value: 'America/Caracas', label: '(GMT-04:00) Caracas' },
    { value: 'America/Santiago', label: '(GMT-04:00) Santiago' },
    { value: 'America/Argentina/Buenos_Aires', label: '(GMT-03:00) Buenos Aires' },
    { value: 'America/Sao_Paulo', label: '(GMT-03:00) Sao Paulo' },
    { value: 'Atlantic/Azores', label: '(GMT-01:00) Azores' },
    { value: 'UTC', label: '(GMT+00:00) UTC' },
    { value: 'Europe/London', label: '(GMT+00:00) London' },
    { value: 'Europe/Madrid', label: '(GMT+01:00) Madrid' },
    { value: 'Europe/Paris', label: '(GMT+01:00) Paris' },
    { value: 'Europe/Berlin', label: '(GMT+01:00) Berlin' },
    { value: 'Europe/Rome', label: '(GMT+01:00) Rome' },
    { value: 'Africa/Lagos', label: '(GMT+01:00) Lagos' },
    { value: 'Europe/Istanbul', label: '(GMT+03:00) Istanbul' },
    { value: 'Asia/Dubai', label: '(GMT+04:00) Dubai' },
    { value: 'Asia/Kolkata', label: '(GMT+05:30) India' },
    { value: 'Asia/Bangkok', label: '(GMT+07:00) Bangkok' },
    { value: 'Asia/Shanghai', label: '(GMT+08:00) Shanghai' },
    { value: 'Asia/Tokyo', label: '(GMT+09:00) Tokyo' },
    { value: 'Australia/Sydney', label: '(GMT+10:00) Sydney' },
    { value: 'Pacific/Auckland', label: '(GMT+12:00) Auckland' },
];

const PLATFORM_OPTIONS = platformOptions();

function getDayLabel(date) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    const target = new Date(date);
    target.setHours(0, 0, 0, 0);

    if (target.getTime() === today.getTime()) return 'Today';
    if (target.getTime() === tomorrow.getTime()) return 'Tomorrow';
    return DAYS[target.getDay()];
}

function formatDate(date) {
    return `${MONTHS[date.getMonth()]} ${date.getDate()}`;
}

function detectTimezone() {
    try {
        const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
        if (TIMEZONES.find(t => t.value === tz)) return tz;
        return 'UTC';
    } catch {
        return 'UTC';
    }
}

export default function ScheduleWeekModal({ isOpen, onClose, clips, jobId, uploadPostKey, uploadUserId, isManaged }) {
    const [time, setTime] = useState('12:00');
    const [timezone, setTimezone] = useState(detectTimezone);
    const [platforms, setPlatforms] = useState(defaultPlatformFlags);
    const [startOffset, setStartOffset] = useState(1);
    const [intervalHours, setIntervalHours] = useState(24);
    const [ytDirectConfigured, setYtDirectConfigured] = useState(false);
    const [bufferConfigured, setBufferConfigured] = useState(false);
    const [bufferChannels, setBufferChannels] = useState([]);
    const [selectedProvider, setSelectedProvider] = useState('youtube');

    React.useEffect(() => {
        let ytOk = false;
        let bufOk = false;
        apiFetch('/api/youtube/config')
            .then(r => r.json())
            .then(data => {
                if (data && data.configured) {
                    setYtDirectConfigured(true);
                    ytOk = true;
                    setSelectedProvider(prev => (prev === 'buffer' && !bufOk) ? 'youtube' : prev);
                }
            })
            .catch(() => {});

        apiFetch('/api/buffer/status')
            .then(r => r.json())
            .then(data => {
                if (data && data.configured) {
                    setBufferConfigured(true);
                    const channels = data.channels || [];
                    setBufferChannels(channels);
                    if (channels.length > 0) {
                        bufOk = true;
                        setSelectedProvider(prev => (ytOk ? 'both' : 'buffer'));
                    } else if (ytOk) {
                        setSelectedProvider('youtube');
                    }
                }
            })
            .catch(() => {});
    }, []);

    const schedule = useMemo(() => {
        if (!clips) return [];
        return clips.map((clip, i) => {
            const date = new Date();
            date.setDate(date.getDate() + startOffset);
            const [hours, minutes] = (time || '12:00').split(':').map(Number);
            date.setHours(isNaN(hours) ? 12 : hours, isNaN(minutes) ? 0 : minutes, 0, 0);
            date.setTime(date.getTime() + (i * intervalHours * 3600 * 1000));
            return { clip, index: i, date };
        });
    }, [clips, startOffset, time, intervalHours]);

    const [scheduling, setScheduling] = useState(false);
    const [progress, setProgress] = useState({ current: 0, total: 0, results: [] });
    const [done, setDone] = useState(false);

    const [selectedClips, setSelectedClips] = useState(() => new Set((clips || []).map((_, i) => i)));

    const toggleClip = (idx) => {
        setSelectedClips(prev => {
            const next = new Set(prev);
            if (next.has(idx)) next.delete(idx);
            else next.add(idx);
            return next;
        });
    };

    const toggleAllClips = () => {
        if (selectedClips.size === (clips || []).length) {
            setSelectedClips(new Set());
        } else {
            setSelectedClips(new Set((clips || []).map((_, i) => i)));
        }
    };

    // Reset state when modal reopens
    const prevOpen = React.useRef(false);
    React.useEffect(() => {
        if (isOpen && !prevOpen.current) {
            setScheduling(false);
            setDone(false);
            setProgress({ current: 0, total: 0, results: [] });
            setSelectedClips(new Set((clips || []).map((_, i) => i)));
        }
        prevOpen.current = isOpen;
    }, [isOpen, clips]);

    if (!isOpen) return null;

    const selectedPlatforms = Object.keys(platforms).filter(k => platforms[k]);

    // Managed users, upload-post, direct YouTube, or Buffer
    const canPost = isManaged ||
        (uploadPostKey && uploadUserId) ||
        (selectedProvider === 'buffer' && bufferConfigured) ||
        (selectedProvider === 'youtube' && ytDirectConfigured) ||
        (selectedProvider === 'both' && (bufferConfigured || ytDirectConfigured));

    const handleScheduleAll = async () => {
        if (!canPost) return;
        if (selectedPlatforms.length === 0) return;

        const targets = schedule.filter(s => selectedClips.has(s.index));
        if (targets.length === 0) return;

        setScheduling(true);
        setDone(false);
        const total = targets.length;
        setProgress({ current: 0, total, results: [] });

        const results = [];
        for (let i = 0; i < targets.length; i++) {
            const { clip, index, date } = targets[i];
            const scheduledIso = date.toISOString();

            const actualProvider = selectedProvider === 'buffer' && bufferChannels.length === 0 && ytDirectConfigured
                ? 'youtube'
                : selectedProvider;

            const payload = {
                job_id: jobId,
                clip_index: index,
                scheduled_at: scheduledIso,
                platforms: selectedPlatforms,
                provider: actualProvider,
                title: clip.video_title_for_youtube_short || 'Viral Short',
                description: clip.video_description_for_instagram || clip.video_description_for_tiktok || '',
                privacy_status: 'public'
            };

            try {
                const res = await apiFetch('/api/schedule/clip', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload)
                });

                if (!res.ok) {
                    const errText = await res.text();
                    let detail = errText;
                    try { detail = JSON.parse(errText).detail || errText; } catch { /* not JSON */ }
                    throw new Error(detail);
                }

                results.push({ index, success: true });
            } catch (e) {
                results.push({ index, success: false, error: e.message });
            }

            setProgress({ current: i + 1, total, results: [...results] });
        }

        setDone(true);
        setScheduling(false);
    };

    const successCount = progress.results.filter(r => r.success).length;
    const failCount = progress.results.filter(r => !r.success).length;

    const footer = (
        <div className="flex flex-col sm:flex-row gap-3">
            <button
                onClick={onClose}
                disabled={scheduling}
                className="btn-ghost flex-1"
            >
                {done ? 'close' : 'cancel'}
            </button>
            {!done ? (
                <button
                    onClick={handleScheduleAll}
                    disabled={scheduling || !canPost || selectedPlatforms.length === 0 || selectedClips.size === 0}
                    className="btn-primary flex-1"
                >
                    {scheduling ? (
                        <>
                            <Loader2 size={16} className="animate-spin" />
                            scheduling...
                        </>
                    ) : (
                        <>
                            <Calendar size={16} />
                            schedule {selectedClips.size} selected {selectedClips.size === 1 ? 'clip' : 'clips'}
                        </>
                    )}
                </button>
            ) : (
                <button
                    onClick={onClose}
                    className="btn-primary flex-1 flex items-center justify-center gap-1.5"
                >
                    <Check size={16} />
                    done ({successCount} scheduled directly)
                </button>
            )}
        </div>
    );

    return (
        <Modal
            isOpen={isOpen}
            onClose={scheduling ? undefined : onClose}
            eyebrow="AUTO-SCHEDULE"
            title="schedule project clips"
            size="md"
            footer={footer}
        >
            <p className="readout mb-4">{clips?.length || 0} CLIPS · {intervalHours >= 24 ? `${Math.round(intervalHours / 24)} DAY(S) APART` : `EVERY ${intervalHours} HOURS`}</p>

            {!canPost && (
                <div className="mb-4 p-3 bg-warn/10 text-warn text-xs rounded-input flex items-start gap-2">
                    <AlertCircle size={14} className="mt-0.5 shrink-0" />
                    <div>Connect your YouTube channel, Buffer account, or set Upload-Post API key in Settings.</div>
                </div>
            )}

            {/* Publishing Service */}
            <div className="mb-5 p-3 rounded-input bg-paper border border-rule space-y-2">
                <div className="flex items-center justify-between">
                    <label className="eyebrow block">PUBLISHING SERVICE</label>
                    <span className="text-[11px] text-muted">
                        {selectedProvider === 'buffer' ? (bufferConfigured ? `${bufferChannels.length} Buffer channels ready` : 'Buffer not connected') :
                         selectedProvider === 'youtube' ? (ytDirectConfigured ? 'YouTube Direct ready' : 'YouTube OAuth required') :
                         'Both services'}
                    </span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                    <button
                        type="button"
                        onClick={() => setSelectedProvider('buffer')}
                        className={`py-2 px-2 text-xs rounded-input font-medium flex items-center justify-center gap-1.5 border transition-all ${
                            selectedProvider === 'buffer'
                                ? 'bg-brass/10 border-brass text-brass'
                                : 'bg-paper hover:bg-hover border-rule text-muted hover:text-ink'
                        }`}
                    >
                        <Share2 size={13} /> Buffer {bufferConfigured ? '✓' : ''}
                    </button>
                    <button
                        type="button"
                        onClick={() => setSelectedProvider('youtube')}
                        className={`py-2 px-2 text-xs rounded-input font-medium flex items-center justify-center gap-1.5 border transition-all ${
                            selectedProvider === 'youtube'
                                ? 'bg-red-500/10 border-red-500 text-red-500'
                                : 'bg-paper hover:bg-hover border-rule text-muted hover:text-ink'
                        }`}
                    >
                        <Youtube size={13} /> YouTube Direct {ytDirectConfigured ? '✓' : ''}
                    </button>
                    <button
                        type="button"
                        onClick={() => setSelectedProvider('both')}
                        className={`py-2 px-2 text-xs rounded-input font-medium flex items-center justify-center gap-1.5 border transition-all ${
                            selectedProvider === 'both'
                                ? 'bg-ink/10 border-ink text-ink font-semibold'
                                : 'bg-paper hover:bg-hover border-rule text-muted hover:text-ink'
                        }`}
                    >
                        Both / All
                    </button>
                </div>
            </div>

            {/* Interval Spacing */}
            <div className="mb-5">
                <label className="eyebrow block mb-2">post interval</label>
                <div className="grid grid-cols-4 gap-2">
                    {[
                        { label: 'Every 4h', hours: 4 },
                        { label: 'Every 8h', hours: 8 },
                        { label: 'Every 12h', hours: 12 },
                        { label: 'Daily (24h)', hours: 24 }
                    ].map(opt => (
                        <button
                            key={opt.hours}
                            type="button"
                            onClick={() => setIntervalHours(opt.hours)}
                            className={`py-1.5 px-2 text-xs rounded-input transition-colors ${intervalHours === opt.hours ? 'bg-brass text-paper font-semibold' : 'bg-paper3 text-ink2 hover:text-ink'}`}
                        >
                            {opt.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Time + Timezone */}
            <div className="mb-5 grid grid-cols-2 gap-3">
                <div>
                    <label className="eyebrow block mb-2">time</label>
                    <input
                        type="time"
                        value={time}
                        onChange={(e) => setTime(e.target.value)}
                        disabled={scheduling}
                        className="input-field [color-scheme:dark]"
                    />
                </div>
                <div>
                    <label className="eyebrow block mb-2">timezone</label>
                    <select
                        value={timezone}
                        onChange={(e) => setTimezone(e.target.value)}
                        disabled={scheduling}
                        className="input-field appearance-none cursor-pointer"
                    >
                        {TIMEZONES.map(tz => (
                            <option key={tz.value} value={tz.value}>{tz.label}</option>
                        ))}
                    </select>
                </div>
            </div>

            {/* Start day offset */}
            <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
                <span className="eyebrow">start from</span>
                <div className="flex items-center gap-2">
                    <button
                        onClick={() => setStartOffset(Math.max(1, startOffset - 1))}
                        disabled={startOffset <= 1 || scheduling}
                        className="btn-quiet px-2 py-2 disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                        <ChevronLeft size={16} />
                    </button>
                    <span className="readout text-ink2 min-w-[110px] text-center">
                        {(() => {
                            const d = new Date();
                            d.setDate(d.getDate() + startOffset);
                            return `${getDayLabel(d)} · ${formatDate(d)}`;
                        })()}
                    </span>
                    <button
                        onClick={() => setStartOffset(startOffset + 1)}
                        disabled={scheduling}
                        className="btn-quiet px-2 py-2 disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                        <ChevronRight size={16} />
                    </button>
                </div>
            </div>

            {/* Calendar list */}
            <div className="mb-2 flex items-center justify-between text-xs">
                <span className="eyebrow">SELECT CLIPS TO SCHEDULE</span>
                <button
                    type="button"
                    onClick={toggleAllClips}
                    className="text-brass hover:underline font-medium text-xs"
                >
                    {selectedClips.size === (clips || []).length ? 'Deselect All' : 'Select All'}
                </button>
            </div>
            <div className="mb-5 border-y border-rule divide-y divide-rule max-h-60 overflow-y-auto custom-scrollbar">
                {schedule.map(({ clip, index, date }) => {
                    const isSelected = selectedClips.has(index);
                    return (
                        <div key={index} className={`flex items-center gap-3 py-2.5 px-1 rounded transition-colors ${isSelected ? 'bg-paper/40' : 'opacity-60'}`}>
                            <input
                                type="checkbox"
                                checked={isSelected}
                                onChange={() => toggleClip(index)}
                                disabled={scheduling}
                                className="w-4 h-4 accent-brass cursor-pointer shrink-0"
                            />
                            <div className="w-24 shrink-0">
                                <span className="readout">{getDayLabel(date)} · {formatDate(date)}</span>
                            </div>

                            <div className="flex-1 min-w-0">
                                <div className="text-xs text-ink truncate font-medium">
                                    {clip.video_title_for_youtube_short || `Clip #${index + 1}`}
                                </div>
                                <div className="readout mt-0.5 truncate">
                                    {time} · {TIMEZONES.find(t => t.value === timezone)?.label || timezone}
                                </div>
                            </div>

                            <div className="shrink-0">
                                {progress.results.find(r => r.index === index)?.success === true && (
                                    <CheckCircle size={16} className="text-ok" />
                                )}
                                {progress.results.find(r => r.index === index)?.success === false && (
                                    <AlertCircle size={16} className="text-danger" />
                                )}
                                {scheduling && progress.current === index && (
                                    <Loader2 size={16} className="text-brass animate-spin" />
                                )}
                                {!scheduling && !progress.results.some(r => r.index === index) && (
                                    <Circle size={16} className={isSelected ? "text-brass" : "text-muted"} />
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Platforms */}
            <div className="mb-5">
                <label className="eyebrow block mb-2">platforms</label>
                <SegmentedControl
                    multi
                    options={PLATFORM_OPTIONS.map(opt => ({ ...opt, disabled: scheduling }))}
                    value={selectedPlatforms}
                    onChange={(arr) => setPlatforms(flagsFromList(arr))}
                />
            </div>

            {/* A whole week of tiktok posts is a whole week of silent drafts:
                this modal writes no captions of its own either (it sends the
                clip's generated title/description), and tiktok keeps none of
                them on a draft. Say it before the button, not after. */}
            {platforms.tiktok && !scheduling && !done && <TikTokDraftNotice />}

            {/* Progress bar */}
            {(scheduling || done) && (
                <div className="mb-1">
                    <div className="flex items-center justify-between mb-2">
                        <span className="text-xs text-muted lowercase">{scheduling ? 'scheduling...' : 'complete'}</span>
                        <span className="readout">{progress.current}/{progress.total}</span>
                    </div>
                    <div className="w-full h-1.5 bg-paper3 rounded-full overflow-hidden">
                        <div
                            className={`h-full rounded-full transition-all duration-500 ${done && failCount === 0 ? 'bg-ok' : done && failCount > 0 ? 'bg-danger' : 'bg-brass'}`}
                            style={{ width: `${(progress.current / progress.total) * 100}%` }}
                        />
                    </div>
                    {done && (
                        <div className="mt-3 text-xs text-center lowercase">
                            {failCount === 0 ? (
                                <span className="text-ok">all clips scheduled</span>
                            ) : (
                                <span className="text-danger">{successCount} scheduled, {failCount} failed</span>
                            )}
                        </div>
                    )}
                </div>
            )}
        </Modal>
    );
}
