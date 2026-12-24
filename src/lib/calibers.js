/** The calibers of the search, similar ones together, each group from small to large. The heading is a key in i18n.js. */
const GROUPS = {
  calRimfire: ['.17 HMR', '.22 Short', '.22 Long', '.22 LR', '.22 WMR'],
  calHandgun: ['.25 ACP', '7.62×25mm Tokarev', '.32 ACP', '.32 S&W Long', '.380 ACP', '9×18mm Makarov', '9mm Luger', '9×21mm', '.38 Super', '.38 Special', '.357 Magnum', '.357 SIG', '.40 S&W', '10mm Auto', '.44-40 WIN', '.44 Magnum', '.45 ACP', '.45 Colt'],
  calRifle5: ['5.45×39mm', '.223 Rem', '5.56×45 NATO', '.22-250 Rem', '.243 Win', '6.5 Creedmoor', '6.5mm PRC'],
  calRifle7: ['.270 Win', '7mm-08 Rem', '7×57mm Mauser', '7mm Remington Magnum', '7mm PRC'],
  calRifle8: ['7.5×55 Swiss', '7.62×39mm', '7.62×51 NATO', '.308 Win', '7.62×54mmR', '.30-06 Springfield', '.300 AAC Blackout', '.300 Win Mag', '.300 PRC', '.303 British', '8×57mm IS'],
  calRifleBig: ['.338 Lapua Magnum', '9.3×62', '.45-70 Government', '.50 BMG', '12.7×108mm'],
  calShotgun: ['12 Gauge', '16 Gauge', '20 Gauge', '28 Gauge', '.410 Bore'],
  calAir: ['4.5mm', '5.0mm', '5.5mm', '6.35mm'],
};

/** Groups `list`, which is sorted by how often a caliber occurs: the five most common first (they also stand in their group). */
export function groupCalibers(list) {
  const known = new Set(Object.values(GROUPS).flat());
  return [
    ['calTop', list.slice(0, 5)],
    ...Object.entries(GROUPS).map(([key, all]) => [key, all.filter((c) => list.includes(c))]),
    ['calOther', list.filter((c) => !known.has(c))],
  ].filter(([, all]) => all.length > 0);
}
