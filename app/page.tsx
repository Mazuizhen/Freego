'use client';

import { useMemo, useState } from 'react';
import { ChartPreview } from '@/components/ChartPreview';
import { Paywall } from '@/components/Paywall';
import { ShopTab } from '@/components/ShopTab';
import type { BirthFormData, ReportResponse } from '@/lib/types';

const initialForm: BirthFormData = {
  name: '',
  email: '',
  address: '',
  date: '',
  time: '',
  place: '',
  latitude: '',
  longitude: '',
  timezone: ''
};

export default function Home() {
  const [form, setForm] = useState<BirthFormData>(initialForm);
  const [loading, setLoading] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [report, setReport] = useState<ReportResponse | null>(null);
  const [unlocked, setUnlocked] = useState(false);
  const [activeTab, setActiveTab] = useState<'report' | 'shop'>('report');
  const [selectedPlan, setSelectedPlan] = useState<'single' | 'sub' | null>(null);

  const canSubmit = useMemo(() => {
    return Boolean(form.name && form.email && form.date && form.time && form.place && form.timezone);
  }, [form]);

  const updateField = (key: keyof BirthFormData, value: string) => setForm((prev) => ({ ...prev, [key]: value }));

  const resolveGeoIfNeeded = async () => {
    if (form.latitude && form.longitude) {
      return { latitude: Number(form.latitude), longitude: Number(form.longitude), timezone: form.timezone };
    }

    const res = await fetch('/api/geocode', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ place: form.place })
    });

    if (!res.ok) throw new Error('Failed geocoding');

    const data = (await res.json()) as { latitude: number; longitude: number; timezone: string };
    setForm((prev) => ({
      ...prev,
      latitude: String(data.latitude),
      longitude: String(data.longitude),
      timezone: data.timezone
    }));

    return data;
  };

  const onCalculate = async () => {
    if (!canSubmit) return;

    setLoading(true);
    setShowResult(true);
    setUnlocked(false);
    setSelectedPlan(null);

    try {
      const geo = await resolveGeoIfNeeded();

      const payload: BirthFormData = {
        ...form,
        latitude: String(geo.latitude),
        longitude: String(geo.longitude),
        timezone: form.timezone || geo.timezone
      };

      const response = await fetch('/api/calculate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!response.ok) throw new Error('Failed to calculate chart');
      const data = (await response.json()) as ReportResponse;

      await new Promise((resolve) => setTimeout(resolve, 2400));
      setReport(data);
    } catch (error) {
      console.error(error);
      alert('生成失败，请检查输入后重试。');
      setShowResult(false);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="mx-auto min-h-screen max-w-6xl space-y-5 p-4 md:p-6">
      <header className="retro-panel">
        <h1 className="text-2xl font-bold uppercase tracking-wide">Project RetroStar</h1>
        <p className="mt-1 text-sm">A retro-professional astrology lab with AI generated reports, paywall, and jewelry commerce.</p>
      </header>

      <section className="retro-panel">
        <div className="mb-3 flex gap-2 text-sm">
          <button className={`retro-button ${activeTab === 'report' ? '' : 'bg-[#f2e5cb]'}`} onClick={() => setActiveTab('report')}>
            Report
          </button>
          <button className={`retro-button ${activeTab === 'shop' ? '' : 'bg-[#f2e5cb]'}`} onClick={() => setActiveTab('shop')}>
            Shop
          </button>
        </div>

        {activeTab === 'report' ? (
          <div className="space-y-4">
            <div className="grid gap-3 md:grid-cols-2">
              <label className="text-sm">Name* <input className="retro-input mt-1" value={form.name} onChange={(e) => updateField('name', e.target.value)} /></label>
              <label className="text-sm">Email* <input className="retro-input mt-1" type="email" value={form.email} onChange={(e) => updateField('email', e.target.value)} /></label>
              <label className="text-sm md:col-span-2">Address <input className="retro-input mt-1" value={form.address} onChange={(e) => updateField('address', e.target.value)} /></label>
              <label className="text-sm">Date* <input className="retro-input mt-1" type="date" value={form.date} onChange={(e) => updateField('date', e.target.value)} /></label>
              <label className="text-sm">Time* <input className="retro-input mt-1" type="time" value={form.time} onChange={(e) => updateField('time', e.target.value)} /></label>
              <p className="-mt-1 text-xs text-ink/70 md:col-span-2">Use 12:00 PM if unknown.</p>
              <label className="text-sm">Place* <input className="retro-input mt-1" value={form.place} onChange={(e) => updateField('place', e.target.value)} /></label>
              <label className="text-sm">
                Time Zone*
                <select className="retro-input mt-1" value={form.timezone} onChange={(e) => updateField('timezone', e.target.value)}>
                  <option value="">Select timezone</option>
                  <option value="Asia/Shanghai">Asia/Shanghai</option>
                  <option value="Europe/London">Europe/London</option>
                  <option value="America/New_York">America/New_York</option>
                  <option value="America/Los_Angeles">America/Los_Angeles</option>
                </select>
              </label>
              <label className="text-sm">Latitude <input className="retro-input mt-1" value={form.latitude} onChange={(e) => updateField('latitude', e.target.value)} /></label>
              <label className="text-sm">Longitude <input className="retro-input mt-1" value={form.longitude} onChange={(e) => updateField('longitude', e.target.value)} /></label>
            </div>

            <button className="retro-button" onClick={onCalculate} disabled={!canSubmit || loading}>
              {loading ? 'Calculating...' : 'Calculate'}
            </button>
          </div>
        ) : (
          <ShopTab couponEnabled={selectedPlan === 'sub'} />
        )}
      </section>

      {showResult ? (
        <section className="grid gap-4 lg:grid-cols-2">
          <ChartPreview path={report?.chartSvgPath ?? 'M200 20 A180 180 0 1 1 199.9 20'} animate={loading} />

          <div className="space-y-4">
            <div className="retro-panel space-y-2 text-sm">
              <h2 className="text-lg font-bold uppercase">Free Preview</h2>
              <p><b>Sun:</b> {report?.core.sun ?? '...'} | <b>Moon:</b> {report?.core.moon ?? '...'} | <b>Rising:</b> {report?.core.rising ?? '...'}</p>
              <p>{report?.freeLayer.risingAnalysis ?? '正在生成上升分析...'}</p>
              <p>{report?.freeLayer.sunMoonSummary ?? '正在生成日月分析...'}</p>
              <p>{report?.freeLayer.currentOverview ?? '正在生成近期运势概述...'}</p>
            </div>

            <div className="retro-panel space-y-2 text-sm">
              <h3 className="text-lg font-bold uppercase">Locked Layer: Houses · Aspects · 3-5 Year Forecast</h3>
              <div className={unlocked ? '' : 'select-none blur-[3px]'}>
                <p>{report?.paidLayer.houses ?? '第 2 宫与第 10 宫联动增强...'}</p>
                <p>{report?.paidLayer.aspects ?? '土星与个人行星形成紧张相位...'}</p>
                <p>{report?.paidLayer.forecast ?? '2026-2030 年将经历结构性转折...'}</p>
              </div>
            </div>

            <Paywall
              unlocked={unlocked}
              onUnlock={(plan) => {
                setUnlocked(true);
                setSelectedPlan(plan);
              }}
            />
          </div>
        </section>
      ) : null}
    </main>
  );
}
