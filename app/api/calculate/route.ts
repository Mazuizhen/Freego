import { NextResponse } from 'next/server';
import type { BirthFormData, ReportResponse } from '@/lib/types';

function seededSign(seed: number) {
  const signs = ['Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo', 'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'];
  return signs[Math.abs(seed) % signs.length];
}

export async function POST(req: Request) {
  const payload = (await req.json()) as BirthFormData;

  if (!payload.name || !payload.email || !payload.date || !payload.time || !payload.place || !payload.timezone) {
    return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
  }

  const seed = `${payload.name}${payload.date}${payload.time}`.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const sun = seededSign(seed + 1);
  const moon = seededSign(seed + 7);
  const rising = seededSign(seed + 11);

  const report: ReportResponse = {
    chartSvgPath: 'M200 20 A180 180 0 1 1 199.9 20 M200 50 L200 350 M50 200 L350 200 M95 95 L305 305 M95 305 L305 95',
    core: { sun, moon, rising },
    freeLayer: {
      risingAnalysis: `你呈现给世界的第一印象是 ${rising}：谨慎而有结构，强调边界、秩序与可验证的事实。`,
      sunMoonSummary: `太阳在 ${sun} 代表你的核心驱动力，月亮在 ${moon} 则描述你在关系中的安全感模式。`,
      currentOverview: '接下来 4-6 周适合收敛战线、做决策清单，先稳定现金流与时间分配，再扩大行动。'
    },
    paidLayer: {
      houses: '第 2 宫与第 10 宫联动增强，主题聚焦在收入结构重组、职业定位重塑与长期资产布局。',
      aspects: '土星与个人行星形成紧张相位，意味着你会被迫面对效率、承诺和边界管理的问题。',
      forecast: '2026-2028：先压缩后扩张；2029：关键合作窗口；2030：成果固化与品牌化阶段。'
    },
    geocoded: {
      latitude: payload.latitude ? Number(payload.latitude) : 0,
      longitude: payload.longitude ? Number(payload.longitude) : 0
    }
  };

  return NextResponse.json(report);
}
