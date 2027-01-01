type FooterProps = {
  leftText?: string;
  rightText?: string;
};

export function Footer({
  leftText = "© 2027 Pintara Platform",
  rightText = "PT Karya Cipta Merdeka",
}: FooterProps) {
  return (
    <footer className="flex shrink-0 flex-col items-center justify-between gap-1 border-t border-slate-200/80 bg-white px-4 py-3 text-xs sm:flex-row sm:px-6">
      <span className="text-slate-500">{leftText}</span>
      <span className="font-medium text-slate-900">{rightText}</span>
    </footer>
  );
}
