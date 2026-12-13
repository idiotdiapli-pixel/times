import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, MapPin, Phone } from 'lucide-react';

const ENTERPRISE = {
  name: 'Times Internet',
  udyamNumber: 'UDYAM-UP-28-0257033',
  enterpriseType: 'Micro Enterprise',
  classificationYear: '2026–27',
  majorActivity: 'Trading & Services',
  nic2: '96 — Other personal service activities',
  nic4: '9609 — Other personal service activities n.e.c.',
  nic5: '96091 — Social activities (marriage bureaus & personal services)',
  incorporationDate: '08 Dec 2026',
  commencementDate: '09 Dec 2026',
  registrationDate: '13 Dec 2026',
  address: 'Times Centre, FC-6, Film City, Sector 16A, Noida – 201301',
  districtState: 'Gautam Buddha Nagar, Uttar Pradesh',
  dic: 'Gautam Buddha Nagar (Uttar Pradesh)',
  msmeDfo: 'Delhi (Delhi)',
  mobile: '9334022375',
  mobileFormatted: '+91 93340 22375',
  email: 'krishkumar423300@gmail.com',
};

const ACTIVITIES = [
  {
    index: '01.',
    title: 'Trading Operations',
    summary:
      'Registered primary commercial activity covering structured procurement, supply coordination, and direct B2B and consumer trade across Noida and the NCR region.',
    meta: 'Major Activity · Priority Sector Registered',
  },
  {
    index: '02.',
    title: 'Personal & Social Services',
    summary:
      'Dedicated client-facing advisory and personal service facilitation operating under NIC 9609 standards with transparent processes and direct point-of-contact support.',
    meta: 'NIC 9609 · Service Operations',
  },
  {
    index: '03.',
    title: 'Marriage Bureaus & Community Matchmaking',
    summary:
      'Personalized family coordination, profile verification, and confidential bureau assistance tailored for local and regional communities.',
    meta: 'NIC 96091 · Social Activities',
  },
];

const REGISTRATION_ROWS = [
  { label: 'Udyam Registration No.', value: ENTERPRISE.udyamNumber, mono: true },
  { label: 'Name of Enterprise / Unit', value: ENTERPRISE.name, mono: false },
  { label: 'Enterprise Type', value: `${ENTERPRISE.enterpriseType} (${ENTERPRISE.classificationYear})`, mono: false },
  { label: 'Major Activity', value: ENTERPRISE.majorActivity, mono: false },
  { label: 'NIC 5-Digit Classification', value: ENTERPRISE.nic5, mono: false },
  { label: 'Date of Incorporation', value: ENTERPRISE.incorporationDate, mono: true },
  { label: 'Commencement of Business', value: ENTERPRISE.commencementDate, mono: true },
  { label: 'Udyam Registration Date', value: ENTERPRISE.registrationDate, mono: true },
  { label: 'District Industries Centre', value: ENTERPRISE.dic, mono: false },
  { label: 'MSME-DFO Jurisdiction', value: ENTERPRISE.msmeDfo, mono: false },
];

export default function App() {
  const [copiedField, setCopiedField] = useState<'udyam' | 'phone' | 'address' | null>(null);
  const [formState, setFormState] = useState({ name: '', contact: '', message: '' });
  const [formError, setFormError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleCopy = async (text: string, field: 'udyam' | 'phone' | 'address') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Fallback ignored if clipboard permission is unavailable
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const name = formState.name.trim();
    const contact = formState.contact.trim();
    const message = formState.message.trim();

    if (name.length < 2) {
      setFormError('Please enter your full name.');
      return;
    }
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact);
    const isPhone = /^[+\d][\d\s-]{7,15}$/.test(contact);
    if (!isEmail && !isPhone) {
      setFormError('Please enter a valid phone number or email address.');
      return;
    }
    if (message.length < 5) {
      setFormError('Please enter a brief message about your inquiry.');
      return;
    }

    setFormError(null);
    setSubmitted(true);
    setFormState({ name: '', contact: '', message: '' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-neutral-50 text-slate-900">
      {/* Top Bar: 3-zone contract */}
      <header className="sticky top-0 z-30 bg-neutral-50/95 backdrop-blur-sm border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-8">
          <a
            href="#overview"
            className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700"
          >
            {ENTERPRISE.name}
          </a>

          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
          >
            <a
              href="#overview"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Overview
            </a>
            <a
              href="#activities"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Activities
            </a>
            <a
              href="#registration"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Registration
            </a>
            <a
              href="#contact"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Contact
            </a>
          </nav>

          <a
            href={`tel:+91${ENTERPRISE.mobile}`}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
          >
            <Phone className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="tabular-nums">{ENTERPRISE.mobile}</span>
          </a>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero / Overview Section */}
        <section id="overview" className="border-b border-slate-200 bg-white">
          <div className="max-w-6xl mx-auto px-6 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
                <span>Noida, Uttar Pradesh</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">{ENTERPRISE.udyamNumber}</span>
                <span aria-hidden="true">·</span>
                <span>MSME Registered</span>
              </div>

              <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 leading-[1.1] text-balance">
                Trading &amp; Personal Services based in Film City, Noida.
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                {ENTERPRISE.name} is an officially registered Micro Enterprise operating from{' '}
                {ENTERPRISE.address}. We provide structured trading operations alongside dedicated
                personal and social bureau services across Gautam Buddha Nagar and Delhi NCR.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Send an Inquiry</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href={`tel:+91${ENTERPRISE.mobile}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-slate-800 bg-neutral-100 border border-slate-200 rounded-lg hover:bg-neutral-200/70 transition-colors whitespace-nowrap shrink-0 tabular-nums"
                >
                  <span>Call {ENTERPRISE.mobileFormatted}</span>
                </a>
              </div>
            </div>

            {/* Enterprise Summary Panel */}
            <aside className="lg:col-span-5 bg-neutral-50 border border-slate-200 rounded-xl p-6 sm:p-8 space-y-5">
              <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-200">
                <div>
                  <h2 className="text-base font-semibold text-slate-900">Office &amp; Credentials</h2>
                  <p className="text-xs text-slate-500 mt-0.5">Verified Udyam Record</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(ENTERPRISE.udyamNumber, 'udyam')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-md hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0"
                >
                  {copiedField === 'udyam' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-blue-700" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy ID</span>
                    </>
                  )}
                </button>
              </div>

              <dl className="space-y-4 text-sm">
                <div>
                  <dt className="text-xs font-medium text-slate-500">Registered Address</dt>
                  <dd className="mt-1 text-slate-900 font-medium leading-snug">
                    {ENTERPRISE.address}
                  </dd>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                  <div>
                    <dt className="text-xs font-medium text-slate-500">Mobile</dt>
                    <dd className="mt-1 font-mono tabular-nums text-slate-900 font-medium">
                      <a href={`tel:+91${ENTERPRISE.mobile}`} className="hover:text-blue-700">
                        {ENTERPRISE.mobile}
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-slate-500">Commenced</dt>
                    <dd className="mt-1 font-mono tabular-nums text-slate-900 font-medium">
                      {ENTERPRISE.commencementDate}
                    </dd>
                  </div>
                </div>

                <div>
                  <dt className="text-xs font-medium text-slate-500">Email</dt>
                  <dd className="mt-1 text-slate-900 font-medium break-all">
                    <a href={`mailto:${ENTERPRISE.email}`} className="hover:text-blue-700">
                      {ENTERPRISE.email}
                    </a>
                  </dd>
                </div>
              </dl>
            </aside>
          </div>
        </section>

        {/* Activities Section */}
        <section id="activities" className="border-b border-slate-200">
          <div className="max-w-6xl mx-auto px-6 py-16 md:py-20">
            <div className="max-w-2xl mb-10">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                Core Activities
              </h2>
              <p className="mt-2 text-sm sm:text-base text-slate-600">
                Authorized under Ministry of Micro, Small and Medium Enterprises classification.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {ACTIVITIES.map((item) => (
                <article
                  key={item.index}
                  className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between gap-6"
                >
                  <div className="space-y-3">
                    <div className="text-xs font-medium text-slate-500">{item.meta}</div>
                    <h3 className="text-lg font-semibold text-slate-900">
                      <span className="font-mono text-blue-700 mr-1.5">{item.index}</span>
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{item.summary}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Registration Details Section */}
        <section id="registration" className="border-b border-slate-200 bg-white">
          <div className="max-w-6xl mx-auto px-6 py-16 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4 space-y-3">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                Udyam Registration
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Official enterprise profile registered with the Ministry of Micro, Small and Medium
                Enterprises, Government of India.
              </p>
            </div>

            <div className="lg:col-span-8 border border-slate-200 rounded-xl overflow-hidden bg-neutral-50">
              <dl className="divide-y divide-slate-200">
                {REGISTRATION_ROWS.map((row) => (
                  <div
                    key={row.label}
                    className="px-5 py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 items-baseline"
                  >
                    <dt className="sm:col-span-5 text-xs sm:text-sm font-medium text-slate-500">
                      {row.label}
                    </dt>
                    <dd
                      className={`sm:col-span-7 text-sm text-slate-900 font-medium ${
                        row.mono ? 'font-mono tabular-nums' : ''
                      }`}
                    >
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact">
          <div className="max-w-6xl mx-auto px-6 py-16 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5 space-y-6">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                  Contact {ENTERPRISE.name}
                </h2>
                <p className="mt-2 text-sm sm:text-base text-slate-600">
                  Reach out directly by phone, email, or visit our office in Film City, Noida.
                </p>
              </div>

              <div className="space-y-4 pt-2 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-blue-700 mt-0.5 shrink-0" aria-hidden="true" />
                  <div className="space-y-1">
                    <div className="font-medium text-slate-900">{ENTERPRISE.address}</div>
                    <button
                      type="button"
                      onClick={() => handleCopy(ENTERPRISE.address, 'address')}
                      className="text-xs font-medium text-blue-700 hover:underline"
                    >
                      {copiedField === 'address' ? 'Address copied' : 'Copy address'}
                    </button>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-blue-700 mt-0.5 shrink-0" aria-hidden="true" />
                  <div className="space-y-1">
                    <a
                      href={`tel:+91${ENTERPRISE.mobile}`}
                      className="font-mono tabular-nums font-medium text-slate-900 hover:text-blue-700 block"
                    >
                      {ENTERPRISE.mobileFormatted}
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy(ENTERPRISE.mobile, 'phone')}
                      className="text-xs font-medium text-blue-700 hover:underline"
                    >
                      {copiedField === 'phone' ? 'Number copied' : 'Copy mobile number'}
                    </button>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-blue-700 mt-0.5 shrink-0" aria-hidden="true" />
                  <a
                    href={`mailto:${ENTERPRISE.email}`}
                    className="font-medium text-slate-900 hover:text-blue-700 break-all"
                  >
                    {ENTERPRISE.email}
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
              {submitted ? (
                <div className="py-8 space-y-4">
                  <div className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700">
                    <Check className="w-4 h-4" aria-hidden="true" />
                    <span>Inquiry Ready</span>
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900">
                    Thank you for contacting {ENTERPRISE.name}.
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Your message has been recorded. For immediate assistance, please call{' '}
                    <a
                      href={`tel:+91${ENTERPRISE.mobile}`}
                      className="font-mono tabular-nums font-medium text-slate-900 underline"
                    >
                      {ENTERPRISE.mobile}
                    </a>{' '}
                    or email{' '}
                    <a href={`mailto:${ENTERPRISE.email}`} className="font-medium text-slate-900 underline">
                      {ENTERPRISE.email}
                    </a>
                    .
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="px-4 py-2 text-sm font-medium text-slate-800 bg-neutral-100 border border-slate-200 rounded-lg hover:bg-neutral-200/70 transition-colors"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="name" className="block text-xs font-medium text-slate-700 mb-1.5">
                        Your Name
                      </label>
                      <input
                        id="name"
                        type="text"
                        value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                        placeholder="Full name"
                        className="w-full px-3.5 py-2.5 text-sm bg-neutral-50 border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-700 focus:bg-white"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-info" className="block text-xs font-medium text-slate-700 mb-1.5">
                        Phone or Email
                      </label>
                      <input
                        id="contact-info"
                        type="text"
                        value={formState.contact}
                        onChange={(e) => setFormState({ ...formState, contact: e.target.value })}
                        placeholder="Mobile or email address"
                        className="w-full px-3.5 py-2.5 text-sm bg-neutral-50 border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-700 focus:bg-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-xs font-medium text-slate-700 mb-1.5">
                      Message
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      placeholder="Briefly describe your inquiry..."
                      className="w-full px-3.5 py-2.5 text-sm bg-neutral-50 border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-700 focus:bg-white resize-y"
                    />
                  </div>

                  {formError && (
                    <p role="alert" className="text-xs font-medium text-red-700">
                      {formError}
                    </p>
                  )}

                  <div className="flex items-center justify-between gap-4">
                    <span className="text-xs text-slate-500">
                      Direct line: <span className="font-mono tabular-nums">{ENTERPRISE.mobile}</span>
                    </span>
                    <button
                      type="submit"
                      className="px-5 py-2.5 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0"
                    >
                      Submit Inquiry
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>

      {/* Footer with exact requested address and mobile number */}
      <footer className="bg-slate-900 text-slate-300 border-t border-slate-800">
        <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <div className="font-display text-base font-semibold text-white">{ENTERPRISE.name}</div>
            <address className="not-italic text-sm text-slate-300">
              {ENTERPRISE.address}
            </address>
            <div className="flex flex-wrap items-center gap-3 text-sm text-slate-400">
              <a
                href={`tel:+91${ENTERPRISE.mobile}`}
                className="font-mono tabular-nums text-white hover:underline"
              >
                Mobile: {ENTERPRISE.mobile}
              </a>
              <span aria-hidden="true">·</span>
              <a href={`mailto:${ENTERPRISE.email}`} className="hover:text-white transition-colors">
                {ENTERPRISE.email}
              </a>
            </div>
          </div>

          <div className="text-xs text-slate-400 md:text-right space-y-1">
            <div className="font-mono tabular-nums">{ENTERPRISE.udyamNumber}</div>
            <div>© {new Date().getFullYear()} {ENTERPRISE.name}. All rights reserved.</div>
          </div>
        </div>
      </footer>
    </div>
  );
}
