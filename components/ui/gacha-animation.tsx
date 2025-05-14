import { useState } from 'react';
import Image from 'next/image';
import { cn } from "@/lib/utils";

export const GachaAnimation = () => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className="relative w-[200px] h-[200px] mx-auto my-4 cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className={cn(
        "absolute inset-0 transition-all duration-500 transform",
        isHovered ? "opacity-0 rotate-180 scale-0" : "opacity-100 rotate-0 scale-100"
      )}>
        <Image
          src="/OmniXGachaBox.png"
          alt="Gacha Box"
          width={200}
          height={200}
          className="object-contain"
        />
      </div>
      <div className={cn(
        "absolute inset-0 transition-all duration-500 transform",
        isHovered ? "opacity-100 rotate-0 scale-100" : "opacity-0 -rotate-180 scale-0"
      )}>
        <Image
          src="/OpenEdition.JPG"
          alt="Open Edition"
          width={200}
          height={200}
          className="object-contain"
        />
      </div>
    </div>
  );
}; 