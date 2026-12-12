import React, { useState, useEffect, useRef } from 'react';
import { Cookie, Youtube, Upload, Check, AlertCircle, Trash2, ExternalLink, Loader2, FileText, Shield } from 'lucide-react';

export default function YouTubeCookieCard({ onUpdated }) {
    const [cookiesText, setCookiesText] = useState('');
    const [status, setStatus] = useState(null);
    const [loading, setLoading] = useState(false);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState(null);
    const fileInputRef = useRef(null);

    const fetchStatus = async () => {
        setLoading(true);
        try {
            const res = await fetch('/api/youtube/cookies');
            if (res.ok) {
                const data = await res.json();
                setStatus(data);
            }
        } catch (e) {
            console.error('Failed to fetch cookies status:', e);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchStatus();
    }, []);

    const handleFileUpload = (e) => {
        const file = e.target.files?.[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (event) => {
            const content = event.target?.result;
            if (typeof content === 'string') {
                setCookiesText(content);
                setMessage({ type: 'success', text: `Loaded file "${file.name}" (${(file.size / 1024).toFixed(1)} KB)` });
            }
        };
        reader.onerror = () => {
            setMessage({ type: 'error', text: 'Failed to read file.' });
        };
        reader.readAsText(file);
    };

    const handleSave = async () => {
        if (!cookiesText.trim()) {
            setMessage({ type: 'error', text: 'Please paste your Netscape cookies or upload a cookies.txt file.' });
            return;
        }

        setSaving(true);
        setMessage(null);
        try {
            const res = await fetch('/api/youtube/cookies', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ cookies: cookiesText }),
            });

            const data = await res.json();
            if (res.ok) {
                setMessage({ type: 'success', text: data.message || 'YouTube cookies saved successfully!' });
                setCookiesText('');
                fetchStatus();
                if (onUpdated) onUpdated();
            } else {
                setMessage({ type: 'error', text: data.detail || 'Failed to save cookies.' });
            }
        } catch (e) {
            setMessage({ type: 'error', text: 'Network error saving cookies: ' + e.message });
        } finally {
            setSaving(false);
        }
    };

    const handleDelete = async () => {
        if (!window.confirm('Are you sure you want to remove your saved YouTube cookies?')) return;

        setSaving(true);
        setMessage(null);
        try {
            const res = await fetch('/api/youtube/cookies', { method: 'DELETE' });
            if (res.ok) {
                setMessage({ type: 'success', text: 'YouTube cookies removed.' });
                setCookiesText('');
                fetchStatus();
                if (onUpdated) onUpdated();
            } else {
                const data = await res.json();
                setMessage({ type: 'error', text: data.detail || 'Failed to remove cookies.' });
            }
        } catch (e) {
            setMessage({ type: 'error', text: 'Error removing cookies: ' + e.message });
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="card p-4 sm:p-6 mb-8 animate-fade space-y-4">
            {/* Header */}
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-paper3 rounded-input text-red-500">
                        <Youtube size={20} />
                    </div>
                    <div>
                        <h2 className="font-display lowercase text-lg text-ink flex items-center gap-2">
                            <span>YouTube Session &amp; Cookies</span>
                            <Cookie size={16} className="text-brass" />
                        </h2>
                        <p className="text-xs text-muted">Bypass YouTube bot checks on datacenter/cloud IPs</p>
                    </div>
                </div>
                {loading ? (
                    <span className="badge-quiet text-xs flex items-center gap-1">
                        <Loader2 size={12} className="animate-spin" /> checking...
                    </span>
                ) : status?.configured ? (
                    <span className="badge-ok text-xs py-1 px-2.5 flex items-center gap-1">
                        <Check size={12} /> Active ({status.cookie_count} cookies)
                    </span>
                ) : (
                    <span className="badge-quiet text-xs py-1 px-2.5">
                        Not Configured
                    </span>
                )}
            </div>

            {/* Status Information Banner */}
            {status?.configured ? (
                <div className="flex items-center justify-between p-3.5 bg-paper3 border border-ok/30 rounded-input text-xs">
                    <div className="flex items-center gap-2">
                        <div className="p-1 bg-ok/20 text-ok rounded-full">
                            <Check size={14} />
                        </div>
                        <div>
                            <span className="font-semibold text-ink">Authenticated YouTube Session Active</span>
                            <p className="text-muted text-[11px] mt-0.5">
                                YouTube URLs will download using your session cookies to bypass bot challenges.
                            </p>
                        </div>
                    </div>
                    <button
                        type="button"
                        onClick={handleDelete}
                        disabled={saving}
                        className="text-danger hover:underline text-xs flex items-center gap-1 font-medium shrink-0 ml-2"
                    >
                        <Trash2 size={13} />
                        <span>Remove</span>
                    </button>
                </div>
            ) : (
                <div className="p-3 bg-brass/10 border border-brass/20 rounded-input text-xs text-ink space-y-1">
                    <div className="flex items-center gap-1.5 font-medium text-brass">
                        <AlertCircle size={14} />
                        <span>Why are cookies needed?</span>
                    </div>
                    <p className="text-muted leading-relaxed">
                        YouTube blocks downloads from cloud VPS IPs with <em>"Sign in to confirm you're not a bot"</em>.
                        To avoid Google session rotation, log into YouTube in an <strong>Incognito / Private window</strong>, export <code>cookies.txt</code>, and <strong>close the window without logging out</strong>.
                    </p>
                </div>
            )}

            {/* Feedback message */}
            {message && (
                <div className={`p-3 rounded-input text-xs flex items-start gap-2 ${
                    message.type === 'success' ? 'bg-ok/10 border border-ok/30 text-ok' : 'bg-danger/10 border border-danger/30 text-danger'
                }`}>
                    {message.type === 'success' ? <Check size={15} className="shrink-0 mt-0.5" /> : <AlertCircle size={15} className="shrink-0 mt-0.5" />}
                    <span className="leading-snug">{message.text}</span>
                </div>
            )}

            {/* Upload or Paste Form */}
            <div className="space-y-3 pt-1">
                <div className="flex items-center justify-between">
                    <label className="text-xs font-medium text-ink flex items-center gap-1.5">
                        <FileText size={14} className="text-brass" />
                        <span>Paste Netscape Cookies or Upload File</span>
                    </label>
                    <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="btn-secondary !text-xs !py-1 px-3 flex items-center gap-1.5"
                    >
                        <Upload size={13} />
                        <span>Upload cookies.txt</span>
                    </button>
                    <input
                        ref={fileInputRef}
                        type="file"
                        accept=".txt"
                        onChange={handleFileUpload}
                        className="hidden"
                    />
                </div>

                <textarea
                    rows={4}
                    value={cookiesText}
                    onChange={(e) => setCookiesText(e.target.value)}
                    placeholder={`# Netscape HTTP Cookie File\n# Paste exported cookies here, or click "Upload cookies.txt" above...\n.youtube.com\tTRUE\t/\tTRUE\t...\tLOGIN_INFO\t...`}
                    className="input-field font-mono text-[11px] w-full p-2.5 leading-tight resize-y"
                />

                <div className="flex items-center justify-between pt-1">
                    <div className="text-[11px] text-muted">
                        Export using{' '}
                        <a
                            href="https://chromewebstore.google.com/detail/get-cookiestxt-locally/cclelndahbckbenkjhflpdbgdldlbecc"
                            target="_blank"
                            rel="noreferrer"
                            className="text-brass underline hover:text-ink inline-flex items-center gap-0.5"
                        >
                            Get cookies.txt locally <ExternalLink size={10} />
                        </a>
                    </div>
                    <button
                        type="button"
                        onClick={handleSave}
                        disabled={saving || !cookiesText.trim()}
                        className="btn-primary !text-xs !py-1.5 px-4 flex items-center gap-1.5 disabled:opacity-50"
                    >
                        {saving ? (
                            <>
                                <Loader2 size={13} className="animate-spin" />
                                <span>Saving...</span>
                            </>
                        ) : (
                            <>
                                <Check size={13} />
                                <span>Save YouTube Cookies</span>
                            </>
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
}
