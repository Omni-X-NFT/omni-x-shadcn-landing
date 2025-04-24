import * as React from "react"
import { ChevronLeft, ChevronRight, MoreHorizontal } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button, ButtonProps, buttonVariants } from "@/components/ui/button"
import Image from 'next/image'
import ONFTPNG from '../../app/omnichain-nft.png'
import MultisenderPNG from '../../app/multisender.png'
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
import { ImageIcon } from '@radix-ui/react-icons'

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
    className={cn("flex flex-row items-center gap-[9px]", className)}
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
    <div className='mb-2'>Omni X is the first natively omnichain NFT launchpad and ecosystem of interoperability solutions powered by LayerZero. As the world of digital collectibles and onchain worlds continues to evolve, we believe it&apos;s essential to offer a user-friendly platform for interacting with them anywhere, at once.</div>
    <Image src={RoadmapPNG} height={600} width={1000} className='my-2 mb-3' alt='Omni X Roadmap'></Image>
    <Button onClick={onButtonClick}> EXPLORE <ArrowTopRightIcon/></Button>
  </div>
)

const PaginationSend = ({className }: React.ComponentProps<"div">) => (
  <div className={className + ' flex flex-col items-center mb-2'} >
    <div className='mb-2'><a href='https://x.com/0xBoobavelli/status/1827095629924819081' target='blank' className='underline'>Omni X Send</a> is a free omnichain multisender tool that allows you to seamlessly top up gas on 40+ EVM compatible networks at once. Unlike its competitors, the protocol does not charge any extra fee, hidden or not, and utilizes Omni X DVN to power routes between 8+ most popular networks.</div>
    <Image src={MultisenderPNG} className='mt-[-3rem] mb-[-2rem]' height={420} width={420} alt='Omni X Send Graphic'></Image>
    <a href='https://send.omni-x.io/' target='blank _noref'><Button> SEND <ArrowTopRightIcon/></Button></a>
  </div>
)

const PaginationDVN = ({className }: React.ComponentProps<"div">) => (
  <div className={className + ' flex flex-col items-center mb-2'} >
    <div className='mb-2'>Omni X DVN validates arbitrary cross-chain messages between supported chains and powers all Omni X products built on top of LayerZero V2. It helps Omni X to capture value on the message passing level, decrease the end fees for the users and make sure that a core piece of the infrastructure is owned and operated in-house.</div>
    <iframe src="https://dune.com/embeds/3982110/6710392/" className='mb-2 min-h-[360px]'/>
    <a href='https://docs.omni-x.io/omni-x/omnichain-infrastructure/omni-x-dvn' target='blank _noref'><Button> BUILD <ArrowTopRightIcon/></Button></a>
  </div>
)

const PaginationONFTs = ({className }: React.ComponentProps<"div">) => (
  <div className={className + ' flex flex-col items-center mb-2'} >
    <div className='mb-2'> Omni X is one of the largest omnichain NFT deployers in the LayerZero ecosystem. From being the first to demonstrate how to bridge ONFTs, to releasing open editions that have taken L2s by storm, we have seen it all when it comes to launching a NFT collection on many chains at once. And we do our best to share whatever rewards we get with our community! Join 3500+ holders by minting one of <a href='https://mirror.xyz/omni-x.eth/gSTTQtaiPf8H1Q6ouYvoaeXi92lVpJ-AjRU_xp_806Y' target='blank' className='underline'>Omni Elements</a>, our main PFP collection powered by a gasless mint on Polygon and BNB chains (sold out on Arbitrum, Ethereum and Moonbeam). </div>
    <Image src={ONFTPNG} height={280} width={420} className='my-1' alt='Onft Graphic'/>
    <a href='https://elements.omni-x.io/' target='blank _noref'><Button> BRIDGE <ArrowTopRightIcon/></Button></a>
  </div>
)

const PaginationToken: React.FC<PaginationAboutProps> = ({ className}) => (
  <div className={className + ' flex flex-col items-center mb-2'}>
    <div className='mb-2'> $OMNIX is a utility token within the omnichain ecosystem. Omni X ONFTs and OApps integrate $OMNIX for transaction and utility fees, while brand new on-chain experiences will treat the token as a core part of their design. Omni X Foundation is also exploring the potential for $OMNIX to be used as a governance token and a medium for revenue redistribution of the protocol in the future. </div>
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
    name: "Omni X Logo - Color Full",
    svgUrl: "/omnix-color-full-d.svg",
    pngUrl: "/omnix-color-full-d.png",
    notes: "Primary logo. Use on dark backgrounds.",
  },
  {
    previewUrl: "/omnix-black-full-d.svg",
    name: "Omni X Logo - Black Full",
    svgUrl: "/omnix-black-full-d.svg",
    pngUrl: "/omnix-black-full-d.png",
    notes: "Use on light backgrounds.",
  },
  {
    previewUrl: "/omnix-white-full-d.svg",
    name: "Omni X Logo - White Full",
    svgUrl: "/omnix-white-full-d.svg",
    pngUrl: "/omnix-white-full-d.png",
    notes: "Monochrome version.",
  },
  {
    previewUrl: "/omnix-color-small-d.svg",
    name: "Omni X Icon - Color",
    svgUrl: "/omnix-color-small-d.svg",
    pngUrl: "/omnix-color-small-d.png",
    notes: "Icon/favicon. Use on dark backgrounds.",
  },
  {
    previewUrl: "/omnix-black-small-d.svg",
    name: "Omni X Icon - Black",
    svgUrl: "/omnix-black-small-d.svg",
    pngUrl: "/omnix-black-small-d.png",
    notes: "Icon/favicon. Use on light backgrounds.",
  },
  {
    previewUrl: "/omnix-white-small-d.svg",
    name: "Omni X Icon - White",
    svgUrl: "/omnix-white-small-d.svg",
    pngUrl: "/omnix-white-small-d.png",
    notes: "Monochrome icon/favicon.",
  },
];

// Define Oxi brand assets
const oxiBrandAssets: BrandAsset[] = [
  {
    previewUrl: "/placeholder.svg", // Placeholder
    name: "Oxi Logo - Sample 1",
    svgUrl: "/placeholder.svg", // Placeholder
    pngUrl: "/placeholder.png", // Placeholder
    notes: "Sample Oxi asset 1. Replace with real data.",
  },
  {
    previewUrl: "/placeholder.svg", // Placeholder
    name: "Oxi Icon - Sample 2",
    svgUrl: "/placeholder.svg", // Placeholder
    pngUrl: "/placeholder.png", // Placeholder
    notes: "Sample Oxi asset 2. Replace with real data.",
  },
];

const PaginationBranding = ({ className }: React.ComponentProps<"div">) => (
  <div className={cn("flex flex-col items-center mb-2 w-full", className)}>
    <Table>
      <TableCaption>Official Omni X Brand Assets</TableCaption>
      <TableHeader>
        <TableRow className="hover:bg-transparent">
          <TableHead className="w-[100px] text-center text-white">Preview</TableHead>
          <TableHead className="text-center text-white">Name</TableHead>
          <TableHead className="text-center text-white">SVG</TableHead>
          <TableHead className="text-center text-white">PNG</TableHead>
          <TableHead className="text-center text-white">Notes</TableHead>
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
          <TableHead className="text-center text-white">Name</TableHead>
          <TableHead className="text-center text-white">SVG</TableHead>
          <TableHead className="text-center text-white">PNG</TableHead>
          <TableHead className="text-center text-white">Notes</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {oxiBrandAssets.map((asset) => (
          <TableRow key={asset.name} className="hover:bg-transparent">
            <TableCell>
              {/* Using generic icon until previews are available */}
              <div className="w-[60px] h-[60px] flex items-center justify-center bg-muted rounded mx-auto p-1">
                <ImageIcon className="h-6 w-6 text-muted-foreground" />
              </div>
            </TableCell>
            <TableCell className="font-medium">{asset.name}</TableCell>
            <TableCell>
              <a href={asset.svgUrl} download title={`Download ${asset.name} SVG`}>
                <Button variant="outline" size="icon" disabled>
                  <DownloadIcon className="h-4 w-4" />
                </Button>
              </a>
            </TableCell>
            <TableCell>
              <a href={asset.pngUrl} download title={`Download ${asset.name} PNG`}>
                <Button variant="outline" size="icon" disabled>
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
  PaginationToken,
  PaginationDVN,
  PaginationSend,
  PaginationONFTs,
  PaginationBranding,
  PaginationOxiBranding
}
