import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { AlertTriangle, ExternalLink, LocateFixed, MapPin, MessageSquareText, Phone, ShieldAlert } from "lucide-react";
import { SOS_QUICK_MESSAGES } from "@/lib/justice-access-content";

type LocationPoint = { latitude: number; longitude: number };

export function TranaSOSSection() {
  const [contactName, setContactName] = useState("");
  const [contactNumber, setContactNumber] = useState("");
  const [message, setMessage] = useState("");
  const [locationConsent, setLocationConsent] = useState(false);
  const [location, setLocation] = useState<LocationPoint | null>(null);
  const [status, setStatus] = useState("");
  const smsHref = useMemo(() => {
    if (!contactNumber.trim() || !message.trim()) return undefined;
    const body = `${message}${locationConsent && location ? `\nMy location: https://maps.google.com/?q=${location.latitude},${location.longitude}` : ""}`;
    return `sms:${contactNumber.replace(/[^+\d]/g, "")}?body=${encodeURIComponent(body)}`;
  }, [contactNumber, location, locationConsent, message]);

  function prepareLocation() {
    if (!locationConsent) { setStatus("First confirm that you want to share your current location with the contact you choose."); return; }
    if (!navigator.geolocation) { setStatus("Location is not available in this browser. You can still send a message without it."); return; }
    setStatus("Requesting location permission from your device…");
    navigator.geolocation.getCurrentPosition(
      (position) => { setLocation({ latitude: position.coords.latitude, longitude: position.coords.longitude }); setStatus("Location is ready to add to your message. It has not been sent. Review it before opening your messaging app."); },
      () => setStatus("Your device did not provide a location. You can continue without location sharing."),
      { enableHighAccuracy: false, timeout: 12000, maximumAge: 60000 },
    );
  }

  return <div className="space-y-5">
    <section className="overflow-hidden rounded-3xl border border-rose-300/25 bg-gradient-to-br from-[#2b1017] via-[#17121a] to-[#11141b] p-5 shadow-[0_20px_60px_rgba(244,63,94,0.08)] sm:p-7">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between"><div className="max-w-2xl"><span className="inline-flex items-center gap-2 rounded-full border border-rose-300/25 bg-rose-300/10 px-3 py-1.5 text-[10px] font-mono uppercase tracking-wider text-rose-100"><AlertTriangle className="h-3.5 w-3.5" /> Emergency assistance</span><h2 className="mt-3 text-2xl font-semibold text-white sm:text-3xl">If you are in immediate danger, call 112.</h2><p className="mt-2 text-sm leading-6 text-neutral-300">This page is not monitored and cannot dispatch help. Your device starts the call only when you tap the button; TRANA cannot confirm that it connected.</p></div><a href="tel:112" className="inline-flex min-h-14 shrink-0 items-center justify-center gap-3 rounded-2xl bg-rose-400 px-6 text-base font-bold text-black transition hover:bg-rose-300"><Phone className="h-5 w-5" />Call 112</a></div>
    </section>
    <section className="apple-glass-card space-y-5 p-5 sm:p-6">
      <div className="flex items-start gap-3"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-sky-300/20 bg-sky-300/10 text-sky-200"><MessageSquareText className="h-5 w-5" /></span><div><p className="text-[10px] font-mono uppercase tracking-wider text-sky-200">Silent assistance</p><h2 className="mt-1 text-xl font-semibold text-white">Prepare a discreet message</h2><p className="mt-2 text-sm leading-6 text-neutral-300">Choose a message and a contact. TRANA will open your device’s messaging app; you review and send it there. Nothing is sent automatically.</p></div></div>
      <div className="grid gap-2 sm:grid-cols-2">{SOS_QUICK_MESSAGES.map((item) => <button key={item} type="button" onClick={() => setMessage(item)} className={`min-h-11 rounded-xl border px-3 py-2 text-left text-sm transition ${message === item ? "border-sky-300/35 bg-sky-300/10 text-white" : "border-white/10 bg-white/[0.025] text-neutral-300 hover:border-sky-300/25"}`}>{item}</button>)}</div>
      <label className="block space-y-1.5 text-xs text-neutral-300"><span>Custom message</span><textarea className="min-h-20 w-full rounded-xl border border-white/10 bg-black/25 p-3 text-sm text-white placeholder:text-neutral-500 focus:border-sky-300/40 focus:outline-none" value={message} onChange={(event) => setMessage(event.target.value)} maxLength={500} placeholder="Type a short message" /></label>
      <div className="grid gap-3 sm:grid-cols-2"><label className="block space-y-1.5 text-xs text-neutral-300"><span>Trusted contact name (optional)</span><input className="min-h-11 w-full rounded-xl border border-white/10 bg-black/25 px-3 text-sm text-white placeholder:text-neutral-500 focus:border-sky-300/40 focus:outline-none" value={contactName} onChange={(event) => setContactName(event.target.value)} maxLength={80} placeholder="Name" /></label><label className="block space-y-1.5 text-xs text-neutral-300"><span>Trusted contact phone</span><input className="min-h-11 w-full rounded-xl border border-white/10 bg-black/25 px-3 text-sm text-white placeholder:text-neutral-500 focus:border-sky-300/40 focus:outline-none" value={contactNumber} onChange={(event) => setContactNumber(event.target.value)} maxLength={30} inputMode="tel" autoComplete="tel" placeholder="Enter a number you choose" /></label></div>
      <div className="rounded-2xl border border-white/10 bg-black/20 p-4"><label className="flex cursor-pointer items-start gap-2.5 text-sm leading-5 text-neutral-200"><input className="mt-0.5 h-4 w-4 shrink-0 accent-sky-300" type="checkbox" checked={locationConsent} onChange={(event) => { setLocationConsent(event.target.checked); if (!event.target.checked) setLocation(null); }} /><span>I choose to include my current location in the message to this contact. My coordinates will be added only to the message that I review in my messaging app.</span></label><button type="button" disabled={!locationConsent} onClick={prepareLocation} className="mt-3 inline-flex min-h-10 items-center gap-2 rounded-xl border border-sky-300/20 px-3 text-xs text-sky-100 transition enabled:hover:bg-sky-300/10 disabled:cursor-not-allowed disabled:opacity-40"><LocateFixed className="h-4 w-4" />Get my location</button>{location && <p className="mt-2 flex items-start gap-2 text-xs leading-5 text-emerald-200"><MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0" />Location prepared locally: {location.latitude.toFixed(5)}, {location.longitude.toFixed(5)}. Not sent.</p>}</div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center"><a aria-disabled={!smsHref} href={smsHref} onClick={(event) => { if (!smsHref) event.preventDefault(); else setStatus("Your messaging app was requested. Check it, review the recipient and message, then choose whether to send. Delivery is not confirmed here."); }} className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 text-xs font-semibold uppercase tracking-wider transition ${smsHref ? "bg-white text-black hover:bg-sky-100" : "pointer-events-none bg-white/10 text-neutral-500"}`}><MessageSquareText className="h-4 w-4" />Open message app</a><p role="status" aria-live="polite" className="text-xs leading-5 text-neutral-400">{status || (contactName ? `Selected contact: ${contactName}.` : "No contact or location is sent to TRANA. You choose the recipient and decide whether to send.")}</p></div>
      <p className="text-xs leading-5 text-neutral-500">SMS support varies by device. If you cannot speak and cannot safely message someone, use your device’s available emergency features or seek help from a nearby trusted person. No integration with India’s 112 ERSS is available here.</p>
    </section>
    <div className="grid gap-3 sm:grid-cols-2"><a href="tel:15100" className="apple-glass-card flex min-h-16 items-center justify-between p-4 text-sm text-white hover:border-emerald-300/25"><span><Phone className="mr-2 inline h-4 w-4 text-emerald-200" />Free legal aid · NALSA 15100</span><ExternalLink className="h-4 w-4 text-neutral-400" /></a><div className="apple-glass-card flex flex-col items-start gap-2 p-4"><Link to="/dashboard" className="inline-flex min-h-9 items-center gap-2 text-xs font-semibold text-white underline underline-offset-4">Leave this page</Link><p className="text-xs leading-5 text-neutral-400">This quick exit cannot erase browser history or guarantee a safe device.</p></div></div>
  </div>;
}
