const products = [
  { name: 'Obsidian Focus Ring', price: 19.99, desc: '用于专注与边界感的日常戒饰。' },
  { name: 'Moonstone Transit Pendant', price: 29.99, desc: '适合情绪调节与周期提醒。' },
  { name: 'Saturn Discipline Bracelet', price: 39.99, desc: '强调承诺、节奏与长期主义。' }
];

export function ShopTab({ couponEnabled }: { couponEnabled: boolean }) {
  return (
    <div className="retro-panel space-y-4">
      <h3 className="text-lg font-bold uppercase">Mystic Jewelry Shop</h3>
      <div className="grid gap-3 md:grid-cols-3">
        {products.map((item) => (
          <div key={item.name} className="border border-ink bg-[#fffdf7] p-3 text-sm">
            <div className="mb-2 h-24 border border-dashed border-ink/50 bg-[#f4ead3] text-center leading-[6rem] text-xs">Image</div>
            <p className="font-bold">{item.name}</p>
            <p>${item.price.toFixed(2)}</p>
            <p className="text-xs text-ink/75">{item.desc}</p>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <input className="retro-input max-w-xs" placeholder="Enter coupon code" defaultValue={couponEnabled ? 'SUB50' : ''} />
        <button className="retro-button">Apply Coupon</button>
        {couponEnabled ? <span className="font-semibold text-burgundy">Subscription coupon available: 50% OFF</span> : null}
      </div>
    </div>
  );
}
