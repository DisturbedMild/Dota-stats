"use client";

import Image from "next/image";

import TalentsPopup from "@/components/hero/abilities/TalentsPopup";
import HoverPopover from "@/components/ui/popover/HoverPopover";
import { Talent } from "@/types/index";

type TalentsProps = {
  talents: Talent[];
};

const Talents = ({ talents }: TalentsProps) => {
  return (
    <HoverPopover
      className="relative w-12 h-12 bg-base/60 border border-line/70 rounded cursor-pointer opacity-70 hover:opacity-100 transition-all hover:scale-110 shadow-xl  hover:shadow-black/40"
      popupClassName="w-[440px]"
      content={<TalentsPopup talents={talents} />}
    >
      <Image
        src={"/icons/talent_tree.svg"}
        width={48}
        height={48}
        alt="Talent Tree"
        className="w-full h-full"
      />
    </HoverPopover>
  );
};

export default Talents;
