"use client";

import { MotionConfig } from "framer-motion";
import { useState } from "react";
import { music } from "@/data/content";
import Almost from "./Almost";
import BirthdayGift from "./BirthdayGift";
import EnvelopeIntro from "./EnvelopeIntro";
import FinalMessage from "./FinalMessage";
import FlowerGarden from "./FlowerGarden";
import LoveLetter from "./LoveLetter";
import MemoryScrapbook from "./MemoryScrapbook";
import MusicToggle from "./MusicToggle";
import NewYearPromises from "./NewYearPromises";
import SmoothScroll from "./SmoothScroll";
import StemProgress from "./StemProgress";
import WinterMorning from "./WinterMorning";

/** Nothing past the envelope exists until it is opened,
 *  and the final screen stays hidden until it is asked for. */
export default function Experience() {
  const [opened, setOpened] = useState(false);
  const [finale, setFinale] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll />
      {music.src && <MusicToggle />}
      <main>
        <EnvelopeIntro onOpened={() => setOpened(true)} />
        {opened && (
          <>
            <StemProgress finale={finale} />
            <FlowerGarden />
            <BirthdayGift />
            <MemoryScrapbook />
            <WinterMorning />
            <LoveLetter />
            <NewYearPromises />
            <Almost done={finale} onContinue={() => setFinale(true)} />
            {finale && <FinalMessage />}
          </>
        )}
      </main>
    </MotionConfig>
  );
}
