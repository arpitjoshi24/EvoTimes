import type { IconType } from "react-icons";
import {
  FaDiscord,
  FaFacebookF,
  FaGithub,
  FaInstagram,
  FaLinkedinIn,
  FaLink,
  FaReddit,
  FaTelegram,
  FaWhatsapp,
  FaXTwitter,
  FaYoutube,
} from "react-icons/fa6";

const ICONS: { match: string; icon: IconType }[] = [
  { match: "facebook", icon: FaFacebookF },
  { match: "instagram", icon: FaInstagram },
  { match: "linkedin", icon: FaLinkedinIn },
  { match: "youtube", icon: FaYoutube },
  { match: "github", icon: FaGithub },
  { match: "telegram", icon: FaTelegram },
  { match: "whatsapp", icon: FaWhatsapp },
  { match: "reddit", icon: FaReddit },
  { match: "discord", icon: FaDiscord },
  { match: "twitter", icon: FaXTwitter },
];

export default function SocialIcon({ name }: { name: string }) {
  const key = name.trim().toLowerCase();

  // "x" is matched exactly so it doesn't catch other names containing the letter x
  const found =
    key === "x" ? FaXTwitter : ICONS.find((i) => key.includes(i.match))?.icon;

  const Icon = found ?? FaLink;
  return <Icon className="h-4 w-4" aria-hidden="true" />;
}