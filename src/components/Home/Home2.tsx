"use client";

import React from "react";
import { useTranslations } from "next-intl";
import Tilt from "react-parallax-tilt";

const myImg = "/assets/avatar.svg";

const Home2: React.FC = () => {
  const t = useTranslations("Home2");

  return (
    <div className="relative w-full pb-[70px] pt-[70px]" id="about">
      <div className="max-w-5xl mx-auto px-6">
        <div className="grid md:grid-cols-[auto_1fr] gap-12 items-center">

          {/* Avatar — LEFT */}
          <div className="flex justify-center">
            <Tilt tiltMaxAngleX={10} tiltMaxAngleY={10} glareEnable={false}>
              <div className="w-56 h-56 md:w-64 md:h-64 rounded-full ring-4 ring-accent/50 overflow-hidden">
                <img
                  src={myImg}
                  className="w-full h-full object-cover"
                  alt="avatar"
                />
              </div>
            </Tilt>
          </div>

          {/* Text — RIGHT */}
          <div className="text-left text-white space-y-5 pt-8 md:pt-0">
            <p className="text-xs uppercase tracking-[0.3em] text-accent/80">{t("sectionLabel")}</p>
            <h1 className="text-[2.2em] font-bold">
              {t.rich("heading", { accent: (chunks) => <span className="text-gradient">{chunks}</span> })}
            </h1>
            <p className="text-[1.05em] text-white/80 leading-relaxed">
              {t.rich("paragraph1", {
                api: (chunks) => <b className="text-accent">{chunks}</b>,
                automation: (chunks) => <b className="text-accent">{chunks}</b>,
              })}
            </p>
            <p className="text-[1.05em] text-white/80 leading-relaxed">
              {t.rich("paragraph2", {
                tech: (chunks) => (
                  <i>
                    <b className="text-accent">{chunks}</b>
                  </i>
                ),
              })}
            </p>
            <p className="text-[1.05em] text-white/80 leading-relaxed">
              {t.rich("paragraph3", {
                areas: (chunks) => (
                  <i>
                    <b className="text-accent">{chunks}</b>
                  </i>
                ),
              })}
            </p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Home2;
