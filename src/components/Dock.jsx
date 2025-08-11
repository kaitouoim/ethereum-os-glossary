import React from "react";
import DockIcon from "./DockIcon";
import telegramIcon from "../assets/telegram.svg";
import githubIcon from "../assets/github.svg";
import twitterIcon from "../assets/twitter.svg";
import websiteIcon from "../assets/play.svg";

export default function Dock() {
  const links = [
    {
      href: "https://x.com/SwordEyz",
      icon: twitterIcon,
      label: "Twitter",
    },
    { href: "https://t.me/KaitouOim", icon: telegramIcon, label: "Telegram" },
    {
      href: "https://github.com/kaitouoim",
      icon: githubIcon,
      label: "GitHub",
    },
    {
      href: "https://ethereum-os-gridventure.vercel.app/",
      icon: websiteIcon,
      label: "Website",
    },
  ];

  return (
    <div className="dock">
      {links.map((link, i) => (
        <DockIcon
          key={i}
          href={link.href}
          icon={link.icon}
          label={link.label}
        />
      ))}
    </div>
  );
}
