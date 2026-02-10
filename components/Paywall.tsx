export function Paywall({ unlocked, onUnlock }: { unlocked: boolean; onUnlock: (plan: 'single' | 'sub') => void }) {
  return (
    <div className="retro-panel space-y-3">
      <h3 className="text-lg font-bold uppercase">Premium Reading</h3>
      {!unlocked ? (
        <>
          <div className="space-y-1 text-sm text-ink/85">
            <p className="font-bold">Option 1: Single Report — $9.90</p>
            <p className="font-bold">Option 2: Monthly Subscription — $4.99 first month, then $9.99/mo</p>
          </div>
          <div className="grid gap-2 sm:grid-cols-2">
            <button className="retro-button" onClick={() => onUnlock('single')}>
              Unlock Single Report
            </button>
            <button className="retro-button bg-[#e5c2ff]" onClick={() => onUnlock('sub')}>
              Start Subscription
            </button>
          </div>
          <p className="text-xs text-ink/70">Demo mode: 点击按钮模拟支付成功并即时解锁内容。</p>
        </>
      ) : (
        <p className="text-sm font-semibold text-burgundy">Payment successful. Full report unlocked and PDF delivery queued.</p>
      )}
    </div>
  );
}
