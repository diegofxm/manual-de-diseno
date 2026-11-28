// The brand mark: the owner's drawing (public/favicon.svg, 2026-11-27), a rounded tile with a
// white C, in the navbar's blue with a 1.5 px white ring so it shows on the bar of its own
// color. Colors from the --brand-mark tokens. Trial on branch try/favicon-brand.
export function BrandLogo({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="-0.2 -0.2 8.866666 8.866666" className={`shrink-0 ${className}`} aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
      <g transform="matrix(0.01421548,0,0,0.01421548,-20.405218,-5.3220272)">
        <path fill="var(--brand-mark)" stroke="var(--brand-mark-ring)" strokeWidth="27.9" d="m 1733.1971,374.38244 c 81.5591,-10e-4 192.7571,17.3647 236.1998,63.42512 43.4427,46.06041 61.6218,153.63281 61.6204,234.36971 0,80.7369 -9.1945,183.4337 -61.6266,234.36037 -52.4321,50.9267 -154.6128,63.4374 -236.1744,63.4398 -81.5617,0 -187.8538,-13.3123 -236.1975,-63.4312 -48.3438,-50.11897 -61.5984,-153.62597 -61.5965,-234.36297 0,-80.7369 11.6344,-184.26154 61.6125,-234.37713 49.9781,-50.11556 154.6032,-63.4223 236.1623,-63.4237 z" />
        <path fill="var(--brand-mark-ink)" d="m 1733.2988,572.31241 c -25.4399,0.004 -52.51,11.17359 -70.5493,29.11151 -17.9666,17.86557 -29.2652,44.76319 -29.3898,70.10015 -0.1257,25.55242 10.9392,52.85123 28.9427,70.9845 18.0586,18.1887 45.3604,29.53954 70.9913,29.54173 25.5146,0 48.5639,-7.41866 70.6742,-29.39542 16.3484,-16.2497 42.5381,-16.05352 58.3197,-0.57432 17.6855,17.34665 13.7019,44.81408 0.047,58.93925 -31.2173,32.29209 -82.4666,53.55824 -129.0361,53.55505 -46.6853,0 -96.402,-20.63057 -129.3495,-53.70592 -32.8958,-33.02339 -53.2457,-82.74125 -53.1212,-129.35304 0.124,-46.38747 20.7004,-95.69657 53.5527,-128.4462 32.931,-32.82811 82.4226,-53.27925 128.9214,-53.27769 46.3948,0.002 94.3293,18.92433 128.6296,53.16719 17.8482,17.81841 14.3365,44.03005 0.053,58.66316 -13.6126,13.94567 -40.18,17.9742 -58.4632,-0.35497 -20.0387,-20.08916 -44.903,-28.9583 -70.2222,-28.95498 z" />
      </g>
    </svg>
  );
}

// Lockup único (manual 01 §12): ícono 20px + gap 8px + palabra 16px semibold. Igual en Navbar y auth.
export function BrandLockup({ name, className = "" }: { name: string; className?: string }) {
  return (
    <span className={`flex items-center gap-2 ${className}`}>
      <BrandLogo className="h-5 w-5" />
      <span className="text-base font-semibold">{name}</span>
    </span>
  );
}
