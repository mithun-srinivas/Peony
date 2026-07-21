import { useState } from "react";
import { WHATSAPP_NUMBER, STAY } from "./config";

const todayStr = () => {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
};

const nightsBetween = (a, b) => {
  if (!a || !b) return 0;
  const ms = new Date(b) - new Date(a);
  return ms > 0 ? Math.round(ms / 86400000) : 0;
};

const prettyDate = (s) =>
  s
    ? new Date(s + "T00:00:00").toLocaleDateString("en-IN", {
        weekday: "short",
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : "";

const initialForm = {
  name: "",
  phone: "",
  checkin: "",
  checkout: "",
  adults: 2,
  children: 0,
  requests: "",
};

export default function BookingForm() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});

  const nights = nightsBetween(form.checkin, form.checkout);

  const set = (key) => (e) => {
    const value = e.target.value;
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((prev) => (prev[key] ? { ...prev, [key]: undefined } : prev));
  };

  const step = (key, delta, min, max) => () =>
    setForm((f) => {
      const next = Math.min(max, Math.max(min, Number(f[key]) + delta));
      return { ...f, [key]: next };
    });

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Please tell us your name";
    if (!/^[0-9+\s-]{7,15}$/.test(form.phone.trim()))
      e.phone = "Enter a valid phone number";
    if (!form.checkin) e.checkin = "Pick a check-in date";
    if (!form.checkout) e.checkout = "Pick a check-out date";
    if (form.checkin && form.checkout && nights <= 0)
      e.checkout = "Check-out must be after check-in";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const buildMessage = () => {
    const lines = [
      `*New Booking Request — ${STAY.name}*`,
      ``,
      `👤 Name: ${form.name.trim()}`,
      `📞 Phone: ${form.phone.trim()}`,
      `📅 Check-in: ${prettyDate(form.checkin)}`,
      `📅 Check-out: ${prettyDate(form.checkout)}`,
      `🌙 Nights: ${nights}`,
      `👥 Guests: ${form.adults} adult${form.adults > 1 ? "s" : ""}${
        Number(form.children) > 0
          ? `, ${form.children} child${form.children > 1 ? "ren" : ""}`
          : ""
      }`,
    ];
    if (form.requests.trim()) {
      lines.push(``, `📝 Special requests:`, form.requests.trim());
    }
    lines.push(``, `Sent from the ${STAY.name} website.`);
    return lines.join("\n");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      buildMessage()
    )}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const inputBase =
    "w-full rounded-xl border bg-white/80 px-4 py-3 text-base text-moss-800 placeholder-moss-400/70 outline-none transition focus:border-moss-500 focus:ring-2 focus:ring-moss-200";
  const labelBase =
    "mb-1.5 block text-sm font-medium text-moss-700";
  const errClass = (k) =>
    errors[k] ? "border-clay/70 ring-1 ring-clay/30" : "border-moss-100";

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-3xl border border-moss-100 bg-white/70 p-6 shadow-xl shadow-moss-800/5 backdrop-blur sm:p-8"
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {/* Name */}
        <div className="sm:col-span-1">
          <label className={labelBase} htmlFor="name">Full name</label>
          <input
            id="name"
            type="text"
            value={form.name}
            onChange={set("name")}
            placeholder="Your name"
            className={`${inputBase} ${errClass("name")}`}
          />
          {errors.name && <p className="mt-1 text-xs text-clay-dark">{errors.name}</p>}
        </div>

        {/* Phone */}
        <div className="sm:col-span-1">
          <label className={labelBase} htmlFor="phone">Phone / WhatsApp</label>
          <input
            id="phone"
            type="tel"
            value={form.phone}
            onChange={set("phone")}
            placeholder="+91 ..."
            className={`${inputBase} ${errClass("phone")}`}
          />
          {errors.phone && <p className="mt-1 text-xs text-clay-dark">{errors.phone}</p>}
        </div>

        {/* Check-in */}
        <div>
          <label className={labelBase} htmlFor="checkin">Check-in</label>
          <input
            id="checkin"
            type="date"
            min={todayStr()}
            value={form.checkin}
            onChange={set("checkin")}
            className={`${inputBase} ${errClass("checkin")}`}
          />
          {errors.checkin && <p className="mt-1 text-xs text-clay-dark">{errors.checkin}</p>}
        </div>

        {/* Check-out */}
        <div>
          <label className={labelBase} htmlFor="checkout">Check-out</label>
          <input
            id="checkout"
            type="date"
            min={form.checkin || todayStr()}
            value={form.checkout}
            onChange={set("checkout")}
            className={`${inputBase} ${errClass("checkout")}`}
          />
          {errors.checkout && <p className="mt-1 text-xs text-clay-dark">{errors.checkout}</p>}
        </div>

        {/* Adults */}
        <div>
          <label className={labelBase}>Adults</label>
          <Stepper
            value={form.adults}
            onDec={step("adults", -1, 1, 20)}
            onInc={step("adults", 1, 1, 20)}
          />
        </div>

        {/* Children */}
        <div>
          <label className={labelBase}>Children</label>
          <Stepper
            value={form.children}
            onDec={step("children", -1, 0, 20)}
            onInc={step("children", 1, 0, 20)}
          />
        </div>

        {/* Requests */}
        <div className="sm:col-span-2">
          <label className={labelBase} htmlFor="requests">
            Special requests <span className="font-normal text-moss-400">(optional)</span>
          </label>
          <textarea
            id="requests"
            rows={3}
            value={form.requests}
            onChange={set("requests")}
            placeholder="Anniversary, dietary needs, early check-in…"
            className={`${inputBase} resize-none border-moss-100`}
          />
        </div>
      </div>

      {/* Summary */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-moss-50 px-4 py-3 text-sm text-moss-700">
        <span>
          {nights > 0
            ? `${nights} night${nights > 1 ? "s" : ""} · ${Number(form.adults) + Number(form.children)} guest${
                Number(form.adults) + Number(form.children) > 1 ? "s" : ""
              }`
            : "Select your dates to see the length of stay"}
        </span>
        <span className="text-moss-400">We'll confirm availability on WhatsApp</span>
      </div>

      <button
        type="submit"
        className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-moss-600 px-6 py-4 text-base font-semibold text-cream transition hover:bg-moss-700 active:scale-[0.99]"
      >
        <WhatsAppIcon className="h-5 w-5" />
        Send booking request on WhatsApp
      </button>
      <p className="mt-3 text-center text-xs text-moss-400">
        Opens WhatsApp with your details pre-filled. Just hit send.
      </p>
    </form>
  );
}

function Stepper({ value, onDec, onInc }) {
  return (
    <div className="flex items-center justify-between rounded-xl border border-moss-100 bg-white/80 px-2 py-1.5">
      <button
        type="button"
        onClick={onDec}
        className="flex h-9 w-9 items-center justify-center rounded-lg text-lg font-semibold text-moss-600 transition hover:bg-moss-50"
        aria-label="decrease"
      >
        −
      </button>
      <span className="min-w-8 text-center text-base font-medium text-moss-800">{value}</span>
      <button
        type="button"
        onClick={onInc}
        className="flex h-9 w-9 items-center justify-center rounded-lg text-lg font-semibold text-moss-600 transition hover:bg-moss-50"
        aria-label="increase"
      >
        +
      </button>
    </div>
  );
}

function WhatsAppIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.71.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.247-.694.247-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
    </svg>
  );
}
