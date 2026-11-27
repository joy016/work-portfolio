import type { IconType } from "react-icons";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { MdEmail } from "react-icons/md";

/** Contact links shared by the Contact section and the footer (from the original footer). */
export const socialLinks: { label: string; href: string; icon: IconType; external: boolean }[] = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/edijoy-lejas-28b02b1aa",
    icon: FaLinkedin,
    external: true,
  },
  {
    label: "GitHub",
    href: "https://github.com/joy016/work-portfolio",
    icon: FaGithub,
    external: true,
  },
  {
    label: "Email",
    href: "mailto:jhoylejas@gmail.com",
    icon: MdEmail,
    external: false,
  },
];
