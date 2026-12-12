import React, { useState, useEffect, useRef } from 'react';
import { Cookie, X, Upload, Check, AlertCircle, Trash2, ExternalLink, Loader2, FileText } from 'lucide-react';

export default function YouTubeCookieModal({ isOpen, onClose, onCookiesUpdated }) {
    const [cookiesText, setCookiesText] = useState('');
    const [status, setStatus] = useState(null); // { configured: bool, cookie_count: int, ... }
    const [loading, setLoading] = useState(false);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState(null); // { type: 'success' | 'error', text: '' }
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
        if (isOpen) {
            fetchStatus();
            setMessage(null);
            setCookiesText('');
        }
    }, [isOpen]);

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
                if (onCookiesUpdated) onCookiesUpdated();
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
                if (onCookiesUpdated) onCookiesUpdated();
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

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-paper/80 backdrop-blur-sm animate-fade">
            <div className="bg-paper border border-rule rounded-card max-w-xl w-full p-6 shadow-2xl space-y-4 animate-scaleUp max-h-[90vh] overflow-y-auto">
                <div className="flex items-center justify-between border-b border-rule pb-3">
                    <div className="flex items-center gap-2.5">
                        <div className="p-2 bg-brass/10 text-brass rounded-input">
                            <Cookie size={20} />
                        </div>
                        <div>
                            <h3 className="text-base font-semibold text-ink">YouTube Authentication (Cookies)</h3>
                            <p className="text-xs text-muted">Bypass YouTube datacenter IP bot checks</p>
                        </div>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        className="p-1.5 text-muted hover:text-ink rounded transition-colors"
                    >
                        <X size={18} />
                    </button>
                </div>

                {/* Status Banner */}
                {loading ? (
                    <div className="flex items-center gap-2 p-3 bg-paper3 rounded-input text-xs text-muted">
                        <Loader2 size={16} className="animate-spin text-brass" />
                        <span>Checking cookie status...</span>
                    </div>
                ) : status?.configured ? (
                    <div className="flex items-center justify-between p-3.5 bg-paper3 border border-ok/30 rounded-input text-xs">
                        <div className="flex items-center gap-2">
                            <div className="p-1 bg-ok/20 text-ok rounded-full">
                                <Check size={14} />
                            </div>
                            <div>
                                <span className="font-semibold text-ink">YouTube Session Active</span>
                                <span className="text-muted ml-2">({status.cookie_count} valid cookies loaded)</span>
                            </div>
                        </div>
                        <button
                            type="button"
                            onClick={handleDelete}
                            disabled={saving}
                            className="text-danger hover:underline text-xs flex items-center gap-1 font-medium"
                        >
                            <Trash2 size={13} />
                            <span>Remove</span>
                        </button>
                    </div>
                ) : (
                    <div className="p-3 bg-brass/10 border border-brass/20 rounded-input text-xs text-ink space-y-1">
                        <div className="flex items-center gap-1.5 font-medium text-brass">
                            <AlertCircle size={14} />
                            <span>No YouTube Cookies Configured</span>
                        </div>
                        <p className="text-muted leading-relaxed">
                            YouTube often blocks cloud server IPs with a bot challenge. Adding your signed-in YouTube cookies allows OpenShorts to download YouTube videos directly.
                        </p>
                    </div>
                )}

                {/* Feedback message */}
                {message && (
                    <div className={`p-3 rounded-input text-xs flex items-start gap-2 ${
                        message.type === 'success' ? 'bg-ok/10 border border-ok/30 text-ok' : 'bg-danger/10 border border-danger/30 text-danger'
                    }`}>
                        {message.type === 'success' ? <Check size={16} className="shrink-0 mt-0.5" /> : <AlertCircle size={16} className="shrink-0 mt-0.5" />}
                        <span className="leading-snug">{message.text}</span>
                    </div>
                )}

                {/* Upload or Paste Form */}
                <div className="space-y-3">
                    <div className="flex items-center justify-between">
                        <label className="text-xs font-medium text-ink flex items-center gap-1.5">
                            <FileText size={14} className="text-brass" />
                            <span>Upload or Paste Netscape Cookies</span>
                        </label>
                        <button
                            type="button"
                            onClick={() => fileInputRef.current?.click()}
                            className="btn-secondary !text-xs !py-1 px-2.5 flex items-center gap-1.5"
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
                        rows={6}
                        value={cookiesText}
                        onChange={(e) => setCookiesText(e.target.value)}
                        placeholder={`# Netscape HTTP Cookie File\n# Paste exported cookies here, or click "Upload cookies.txt" above...\n.youtube.com\tTRUE\t/\tTRUE\t...\tLOGIN_INFO\t...`}
                        className="input-field font-mono text-[11px] w-full p-2.5 leading-tight resize-y"
                    />
                </div>

                {/* Instructions Accordion / Help */}
                <div className="bg-paper3/60 border border-rule/70 rounded-input p-3 space-y-2 text-xs">
                    <div className="font-medium text-ink flex items-center justify-between">
                        <span>How to get YouTube cookies (1 minute):</span>
                    </div>
                    <ol className="list-decimal list-inside space-y-1 text-muted text-[11px] leading-relaxed pl-1">
                        <li>
                            In Chrome/Firefox, install{' '}
                            <a
                                href="https://chromewebstore.google.com/detail/get-cookiestxt-locally/cclelndahbckbenkjhflpdbgdldlbecc"
                                target="_blank"
                                rel="noreferrer"
                                className="text-brass underline hover:text-ink inline-flex items-center gap-0.5"
                            >
                                Get cookies.txt locally <ExternalLink size={10} />
                            </a>
                        </li>
                        <li>Open a <strong className="text-ink">Private / Incognito window</strong> and log into <strong className="text-ink">youtube.com</strong>.</li>
                        <li>Click the extension and click <strong className="text-ink">Export</strong> (saves <code>cookies.txt</code>).</li>
                        <li><strong className="text-brass">Important:</strong> Simply <strong className="text-ink">close the Incognito window</strong> (do NOT click "Log Out", or Google will invalidate the cookies).</li>
                        <li>Upload or paste the file here and click <strong className="text-ink">Save YouTube Cookies</strong>.</li>
                    </ol>
                </div>

                {/* Actions */}
                <div className="flex items-center justify-end gap-2 pt-2 border-t border-rule">
                    <button
                        type="button"
                        onClick={onClose}
                        className="btn-secondary !text-xs !py-2 px-4"
                    >
                        Close
                    </button>
                    <button
                        type="button"
                        onClick={handleSave}
                        disabled={saving || !cookiesText.trim()}
                        className="btn-primary !text-xs !py-2 px-5 flex items-center gap-1.5 disabled:opacity-50"
                    >
                        {saving ? (
                            <>
                                <Loader2 size={14} className="animate-spin" />
                                <span>Saving...</span>
                            </>
                        ) : (
                            <>
                                <Check size={14} />
                                <span>Save YouTube Cookies</span>
                            </>
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
}
