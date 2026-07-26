"use client";

import React from "react";
import Typewriter from "typewriter-effect";
import { useTranslations } from "next-intl";

const Type: React.FC = () => {
  const t = useTranslations("Home");
  const strings = t.raw("typewriterStrings") as string[];

  return (
    <Typewriter
      options={{
        strings,
        autoStart: true,
        loop: true,
        deleteSpeed: 50,
      }}
    />
  );
};

export default Type;
