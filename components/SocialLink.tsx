interface SocialLinkProps {
  label: string;
  href: string;
}

export default function SocialLink({ label, href }: SocialLinkProps) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className="text-sm font-medium text-slate-300 transition hover:text-indigo-200">
      {label}
    </a>
  );
}
