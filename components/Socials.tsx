import { IconContra, IconGithub, IconMail, IconXing } from "@/components/Icons";
import { profile } from "@/lib/profile";

const links = [
  { href: profile.github, label: "GitHub", Icon: IconGithub },
  { href: profile.contra, label: "Contra", Icon: IconContra },
  { href: profile.xing, label: "Xing", Icon: IconXing },
  { href: `mailto:${profile.email}`, label: "Email", Icon: IconMail },
];

export function Socials({ withLabels = false }: { withLabels?: boolean }) {
  return (
    <ul className={`socials${withLabels ? " socials-labeled" : ""}`}>
      {links.map(({ href, label, Icon }) => {
        const mail = href.startsWith("mailto:");
        return (
          <li key={label}>
            <a
              href={href}
              aria-label={label}
              title={label}
              {...(mail ? {} : { target: "_blank", rel: "noreferrer" })}
            >
              <Icon />
              {withLabels ? <span>{label}</span> : null}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
