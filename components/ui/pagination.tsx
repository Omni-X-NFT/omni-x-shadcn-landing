import * as React from "react"
import { ChevronLeft, ChevronRight, MoreHorizontal } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button, ButtonProps, buttonVariants } from "@/components/ui/button"
import Image from 'next/image'
import ONFTPNG from '../../app/omnichain-nft.png'
import RoadmapPNG from '../../app/roadmap.png'
import { ArrowTopRightIcon } from '@radix-ui/react-icons'
import { DownloadIcon } from 'lucide-react'
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { GachaAnimation } from './gacha-animation'

const Pagination = ({ className, ...props }: React.ComponentProps<"nav">) => (
  <nav
    role="navigation"
    aria-label="pagination"
    className={cn("flex justify-center", className)}
    {...props}
  />
)
Pagination.displayName = "Pagination"

const PaginationContent = React.forwardRef<
  HTMLUListElement,
  React.ComponentProps<"ul">
>(({ className, ...props }, ref) => (
  <ul
    ref={ref}
    className={cn("flex flex-row items-center gap-[8px]", className)}
    {...props}
  />
))
PaginationContent.displayName = "PaginationContent"

const PaginationItem = React.forwardRef<
  HTMLLIElement,
  React.ComponentProps<"li">
>(({ className, ...props }, ref) => (
  <li ref={ref} className={cn("my-2", className)} {...props} />
))
PaginationItem.displayName = "PaginationItem"

type PaginationLinkProps = {
  isActive?: boolean
} & Pick<ButtonProps, "size"> &
  React.ComponentProps<"a">

const PaginationLink = ({
  className,
  isActive,
  size = "default",
  ...props
}: PaginationLinkProps) => (
  <a
    aria-current={isActive ? "page" : undefined}
    className={cn(
      buttonVariants({
        variant: isActive ? "default" : "outline",
        size,
      }),
      className
    )}
    {...props}
  />
)
PaginationLink.displayName = "PaginationLink"

const PaginationPrevious = ({
  className,
  ...props
}: React.ComponentProps<typeof PaginationLink>) => (
  <PaginationLink
    aria-label="Go to previous page"
    size="default"
    className={cn("gap-1 pl-2.5", className)}
    {...props}
  >
    <ChevronLeft className="h-4 w-4" />
    <span>Previous</span>
  </PaginationLink>
)
PaginationPrevious.displayName = "PaginationPrevious"

const PaginationNext = ({
  className,
  ...props
}: React.ComponentProps<typeof PaginationLink>) => (
  <PaginationLink
    aria-label="Go to next page"
    size="default"
    className={cn("gap-1 pr-2.5", className)}
    {...props}
  >
    <span>Next</span>
    <ChevronRight className="h-4 w-4" />
  </PaginationLink>
)
PaginationNext.displayName = "PaginationNext"

const PaginationEllipsis = ({
  className,
  ...props
}: React.ComponentProps<"span">) => (
  <span
    aria-hidden
    className={cn("flex h-9 w-9 items-center justify-center", className)}
    {...props}
  >
    <MoreHorizontal className="h-4 w-4" />
    <span className="sr-only">More pages</span>
  </span>
)
PaginationEllipsis.displayName = "PaginationEllipsis"

interface PaginationAboutProps extends React.ComponentProps<'div'> {
  onButtonClick?: () => void;
}

const PaginationAbout: React.FC<PaginationAboutProps> = ({ className, onButtonClick }) => (
  <div className={className + ' flex flex-col items-center mb-2'} >
    <div className='mb-2'>OmniX is more than a NFT launchpad. We create positive-sum onchain experiences powered by a unified interoperability engine. Click Ready below to get started with our latest release on HyperEVM or explore more options around the website.</div>
    <Image src={RoadmapPNG} height={600} width={1000} className='my-2 mb-3' alt='OmniX Roadmap'></Image>
    <Button onClick={onButtonClick}> READY <ArrowTopRightIcon/></Button>
  </div>
)

const PaginationGacha = ({className }: React.ComponentProps<"div">) => (
  <div className={className + ' flex flex-col items-center mb-2'} >
    <div className=''>Coming soon! OmniX Gachas are soulbond open editions that help you win big on HyperEVM. Most of the mint proceeds go back to ~1% of winning gachas via a fair VRF powered process. To experience gacha firsthand we highly reccomend to check out our pilot gacha with a $1-2 min deposit, and mint in $OMNIX, $HYPE or other currencies via partner integrations.</div>
    <GachaAnimation />
    <a href='https://gacha.omni-x.io/' target='blank _noref'><Button disabled> PLAY <ArrowTopRightIcon/></Button></a>
  </div>
)

const PaginationMore = ({className }: React.ComponentProps<"div">) => (
  <div className={className + ' flex flex-col items-center mb-2'} >
    <div className='mb-2'>OmniX runs infrastructure that quietly powers the user facing products. OmniX DVN validates cross-chain messages between HyperEVM, Ethereum and other chains and powers everything built on top of LayerZero V2. OmniX Send is a free multisender tool that lets you seamlessly top up gas on 40+ EVM compatible networks at once. Check out DVN stats below or click on the button to start bridging on OmniX Send now!</div>
    <iframe src="https://dune.com/embeds/3982110/6710392/" className='mb-2 min-h-[360px]'/>
    <a href='https://send.omni-x.io/' target='blank _noref'><Button> SEND <ArrowTopRightIcon/></Button></a>
  </div>
)

const PaginationONFTs = ({className }: React.ComponentProps<"div">) => (
  <div className={className + ' flex flex-col items-center mb-2'} >
    <div className='mb-2'> OmniX is one of the largest omnichain NFT deployers in the LayerZero ecosystem. From being the first to demonstrate ONFTs, to releasing open editions that had taken L2s by storm, we have seen it all when it comes to launching a NFT collection on many chains at once. Join the community of 2.5k+ Omni Elements holders by securing a piece of our main omnichain PFP collection below!</div>
    <Image src={ONFTPNG} height={280} width={420} className='my-1' alt='Onft Graphic'/>
    <a href='https://opensea.io/collection/omni-elements-1' target='blank _noref'><Button> COLLECT <ArrowTopRightIcon/></Button></a>
  </div>
)

const PaginationToken: React.FC<PaginationAboutProps> = ({ className}) => (
  <div className={className + ' flex flex-col items-center mb-2'}>
    <div className='mb-2'> $OMNIX is a utility token within the omnichain ecosystem. OmniX ONFTs and OApps integrate $OMNIX for transaction and utility fees, while brand new onchain experiences will treat the token as a core part of their design. OmniX Foundation is also exploring the potential for $OMNIX to be used as a governance token and a medium for revenue redistribution of the protocol in the future. </div>
    <iframe id="dexscreener-widget"
        title="DexScreener Trading Chart"
        width="500" height="400"
        className="my-4"
        src="https://dexscreener.com/hyperliquid/0x8355a9369ddc9b33c70201b3f193bcfd?embed=1&theme=light&info=0&trades=0"></iframe>
    <a href='https://app.hyperliquid.xyz/trade/0x216a1428334ac9e908e76a02a1812416' target='blank _noref'><Button> TRADE <ArrowTopRightIcon/></Button></a>
  </div>
)

type BrandAsset = {
  previewUrl: string;
  name: string;
  svgUrl: string;
  pngUrl: string;
  notes: string;
};

// Updated asset data based on files in /public
const brandAssets: BrandAsset[] = [
  {
    previewUrl: "/omnix-color-full-d.svg",
    name: "OmniX Logo - Color Full",
    svgUrl: "/omnix-color-full-d.svg",
    pngUrl: "/omnix-color-full-d.png",
    notes: "Primary logo. Use on dark backgrounds.",
  },
  {
    previewUrl: "/omnix-black-full-d.svg",
    name: "OmniX Logo - Black Full",
    svgUrl: "/omnix-black-full-d.svg",
    pngUrl: "/omnix-black-full-d.png",
    notes: "Use on light backgrounds.",
  },
  {
    previewUrl: "/omnix-white-full-d.svg",
    name: "OmniX Logo - White Full",
    svgUrl: "/omnix-white-full-d.svg",
    pngUrl: "/omnix-white-full-d.png",
    notes: "Monochrome version.",
  },
  {
    previewUrl: "/omnix-color-small-d.svg",
    name: "OmniX Icon - Color",
    svgUrl: "/omnix-color-small-d.svg",
    pngUrl: "/omnix-color-small-d.png",
    notes: "Icon/favicon. Use on dark backgrounds.",
  },
  {
    previewUrl: "/omnix-black-small-d.svg",
    name: "OmniX Icon - Black",
    svgUrl: "/omnix-black-small-d.svg",
    pngUrl: "/omnix-black-small-d.png",
    notes: "Icon/favicon. Use on light backgrounds.",
  },
  {
    previewUrl: "/omnix-white-small-d.svg",
    name: "OmniX Icon - White",
    svgUrl: "/omnix-white-small-d.svg",
    pngUrl: "/omnix-white-small-d.png",
    notes: "Monochrome icon/favicon.",
  },
];

// Define Oxi brand assets
const oxiBrandAssets: BrandAsset[] = [
  {
    previewUrl: "/oxi-logo.svg",
    name: "Oxi Logo",
    svgUrl: "/oxi-logo.svg",
    pngUrl: "/oxi-logo.png",
    notes: "Oxi logo",
  },
  {
    previewUrl: "/oxi-mascot-1.png",
    name: "Oxi Mascot 1",
    svgUrl: "",
    pngUrl: "/oxi-mascot-1.png",
    notes: "Oxi mascot variant 1",
  },
  {
    previewUrl: "/oxi-mascot-2.png",
    name: "Oxi Mascot 2",
    svgUrl: "",
    pngUrl: "/oxi-mascot-2.png",
    notes: "Oxi mascot variant 2",
  },
  {
    previewUrl: "/oxi-mascot-3.png",
    name: "Oxi Mascot 3",
    svgUrl: "",
    pngUrl: "/oxi-mascot-3.png",
    notes: "Oxi mascot variant 3",
  },
  {
    previewUrl: "/oxi-mascot-4.png",
    name: "Oxi Mascot 4",
    svgUrl: "",
    pngUrl: "/oxi-mascot-4.png",
    notes: "Oxi mascot variant 4",
  },
  {
    previewUrl: "/oxi-mascot-5.png",
    name: "Oxi Mascot 5",
    svgUrl: "",
    pngUrl: "/oxi-mascot-5.png",
    notes: "Oxi mascot variant 5",
  }
];

const PaginationBranding = ({ className }: React.ComponentProps<"div">) => (
  <div className={cn("flex flex-col items-center mb-2 w-full", className)}>
    <Table>
      <TableCaption>Official OmniX Brand Assets</TableCaption>
      <TableHeader>
        <TableRow className="hover:bg-transparent">
          <TableHead className="w-[100px] text-center text-white">Preview</TableHead>
          <TableHead className="w-[200px] text-center text-white">Name</TableHead>
          <TableHead className="w-[80px] text-center text-white">SVG</TableHead>
          <TableHead className="w-[80px] text-center text-white">PNG</TableHead>
          <TableHead className="w-[250px] text-right text-white">Notes</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {brandAssets.map((asset) => (
          <TableRow key={asset.name} className="hover:bg-transparent">
            <TableCell>
              <Image src={asset.previewUrl} alt={`${asset.name} preview`} width={60} height={60} className="p-1 rounded mx-auto" />
            </TableCell>
            <TableCell className="font-medium">{asset.name}</TableCell>
            <TableCell>
              <a href={asset.svgUrl} download title={`Download ${asset.name} SVG`}>
                <Button variant="outline" size="icon">
                  <DownloadIcon className="h-4 w-4" />
                </Button>
              </a>
            </TableCell>
            <TableCell>
              <a href={asset.pngUrl} download title={`Download ${asset.name} PNG`}>
                <Button variant="outline" size="icon">
                  <DownloadIcon className="h-4 w-4" />
                </Button>
              </a>
            </TableCell>
            <TableCell className="text-right">{asset.notes}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  </div>
);

// New component for Oxi Branding
const PaginationOxiBranding = ({ className }: React.ComponentProps<"div">) => (
  <div className={cn("flex flex-col items-center mb-2 w-full", className)}>
    <Table>
      <TableCaption>Official Oxi Brand Assets</TableCaption>
      <TableHeader>
        <TableRow className="hover:bg-transparent">
          <TableHead className="w-[100px] text-center text-white">Preview</TableHead>
          <TableHead className="w-[200px] text-center text-white">Name</TableHead>
          <TableHead className="w-[80px] text-center text-white">SVG</TableHead>
          <TableHead className="w-[80px] text-center text-white">PNG</TableHead>
          <TableHead className="w-[250px] text-right text-white">Notes</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {oxiBrandAssets.map((asset) => (
          <TableRow key={asset.name} className="hover:bg-transparent">
            <TableCell>
              <Image src={asset.previewUrl} alt={`${asset.name} preview`} width={60} height={60} className="p-1 rounded mx-auto" />
            </TableCell>
            <TableCell className="font-medium">{asset.name}</TableCell>
            <TableCell>
              {asset.svgUrl ? (
                <a href={asset.svgUrl} download title={`Download ${asset.name} SVG`}>
                  <Button variant="outline" size="icon">
                    <DownloadIcon className="h-4 w-4" />
                  </Button>
                </a>
              ) : (
                <Button variant="outline" size="icon" disabled title="SVG not available">
                  <DownloadIcon className="h-4 w-4" />
                </Button>
              )}
            </TableCell>
            <TableCell>
              <a href={asset.pngUrl} download title={`Download ${asset.name} PNG`}>
                <Button variant="outline" size="icon">
                  <DownloadIcon className="h-4 w-4" />
                </Button>
              </a>
            </TableCell>
            <TableCell className="text-right">{asset.notes}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  </div>
);

export {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
  PaginationAbout,
  PaginationGacha,
  PaginationToken,
  PaginationONFTs,
  PaginationMore,
  PaginationBranding,
  PaginationOxiBranding
}
