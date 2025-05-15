'use client'
import { useState, useMemo, useEffect } from 'react';
import Image from "next/image";
import { useRouter, usePathname } from 'next/navigation';
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationAbout,
  PaginationGacha,
  PaginationToken,
  PaginationONFTs,
  PaginationMore,
  PaginationBranding,
  PaginationOxiBranding
} from "@/components/ui/pagination"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"
import logoSVG from './logo.svg'
import { DiscordLogoIcon, TwitterLogoIcon, GitHubLogoIcon, PaperPlaneIcon, FileTextIcon, ListBulletIcon, ImageIcon } from '@radix-ui/react-icons';
import { Button } from '@/components/ui/button'
import { ScrollArea } from '@/components/ui/scroll-area';
import Terms from '@/components/ui/terms'
import { cn } from '@/lib/utils'


export default function Home() {
  const router = useRouter();
  const pathname = usePathname();

  const initialPaginationType = pathname === '/brandkit' ? 'branding' : 'about';
  const initialShowHeader = pathname !== '/brandkit';

  const [paginationType, setPaginationType] = useState(initialPaginationType);
  const [showHeader, setShowHeader] = useState(initialShowHeader);
  const [brandingKitTab, setBrandingKitTab] = useState<'omniX' | 'oxi'>('omniX');

  useEffect(() => {
    if (pathname === '/brandkit' && paginationType !== 'branding') {
      setPaginationType('branding');
      setShowHeader(false);
    } else if (pathname === '/' && paginationType === 'branding') {
      setPaginationType('about'); 
      setShowHeader(true);
    }
  }, [pathname, paginationType]);

  const PaginationResult = useMemo(() => {
    switch(paginationType) {
      case 'about':
        return <PaginationAbout onButtonClick={() => { setPaginationType('gacha'); setShowHeader(true); }}/>
      case 'gacha':
        return <PaginationGacha/>
      case 'token':
        return <PaginationToken/>
      case 'onfts':
        return <PaginationONFTs/>
      case 'more':
        return <PaginationMore/>
      case 'branding':
        if (brandingKitTab === 'omniX') {
          return <PaginationBranding/>;
        } else if (brandingKitTab === 'oxi') {
          return <PaginationOxiBranding />;
        }
        return null;
    }
  }, [paginationType, brandingKitTab])

  return (
    <div className="flex flex-col items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-16 font-[family-name:var(--font-geist-sans)]">
      <Image
            aria-hidden
            src={logoSVG}
            alt="Omni X Logo"
            width={84}
            height={84}
            className='fixed left-12 top-6 cursor-pointer hidden sm:block'
            onClick={() => { router.push('/'); }}
          />
      <main className={cn(
        "flex flex-col relative gap-8 items-center justify-start w-full",
        paginationType !== 'branding' && "max-w-lg"
      )}>
        {paginationType !== 'branding' && (
          <div className="text-5xl text-[#FAFAFA] text-center">Explore OmniX</div>
        )}
        {showHeader && paginationType !== 'branding' && (
          <Pagination>
            <PaginationContent className='flex flex-wrap'>
              <PaginationItem>
                <PaginationLink href="#" onClick={() => { setPaginationType('about'); router.push('/'); }} isActive={paginationType === 'about'}>ABOUT</PaginationLink>
              </PaginationItem>
              <PaginationItem>
                <PaginationLink href="#" onClick={() => { setPaginationType('gacha'); router.push('/'); }} isActive={paginationType === 'gacha'}>GACHA</PaginationLink>
              </PaginationItem>
              <PaginationItem className='legendary-card'>
                <PaginationLink href="#" onClick={() => { setPaginationType('token'); router.push('/'); }} isActive={paginationType === 'token'}>TOKEN</PaginationLink>
              </PaginationItem>
              <PaginationItem>
                <PaginationLink href="#" onClick={() => { setPaginationType('onfts'); router.push('/'); }} isActive={paginationType === 'onfts'}>ONFTs</PaginationLink>
              </PaginationItem>
              <PaginationItem>
                <PaginationLink href="#" onClick={() => { setPaginationType('more'); router.push('/'); }} isActive={paginationType === 'more'}>MORE</PaginationLink>
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        )}
        {paginationType === 'branding' && (
          <Pagination>
            <PaginationContent className='flex flex-wrap'>
              <PaginationItem>
                <PaginationLink href="#" onClick={(e) => { e.preventDefault(); setBrandingKitTab('omniX'); }} isActive={brandingKitTab === 'omniX'}>OMNI X</PaginationLink>
              </PaginationItem>
              <PaginationItem>
                <PaginationLink href="#" onClick={(e) => { e.preventDefault(); setBrandingKitTab('oxi'); }} isActive={brandingKitTab === 'oxi'}>OXI</PaginationLink>
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        )}
        <div className={cn(
          "flex items-center flex-col",
          paginationType !== 'branding' && "bg-black/75 border-[#52525B] border rounded-6 px-4",
          paginationType === 'branding' && "w-full max-w-4xl"
        )}>
          {paginationType !== 'branding' && (
             <h2 className='mt-2 p-0'>{paginationType.toUpperCase()}</h2>
          )}
          <div className='mt-2 p-0 flex flex-col w-full'>
            {PaginationResult}
          </div>
        </div>
      </main>
      <footer className="flex gap-6 flex-wrap items-center justify-center fixed bottom-4 py-1 px-3 bg-black/80 rounded-xl">
        <Drawer>
        <DrawerTrigger asChild>
          <span
            className="flex items-center gap-2 hover:underline hover:underline-offset-4 cursor-pointer"
          >
            <FileTextIcon
              aria-hidden
              width={20}
              height={20}
            />
            <span className='hidden md:inline'>Terms of Service</span>
          </span>
        </DrawerTrigger>
        <DrawerContent>
          <DrawerHeader className='my-2'>
            <DrawerTitle className='text-xl'>Terms of Service and Privacy Policy</DrawerTitle>
          </DrawerHeader>
            <ScrollArea className="h-64 w-96 sm:w-screen rounded-md px-2 text-sm" onMouseDown={e => e.stopPropagation()} onScroll={e => e.stopPropagation()}>
              <Terms/>
            </ScrollArea>
          <DrawerFooter className='my-2'>
            <DrawerClose>
              <Button variant={'secondary'}>Close</Button>
            </DrawerClose>
          </DrawerFooter>
        </DrawerContent>
        </Drawer>
        <a
          className="flex items-center gap-2 hover:underline hover:underline-offset-4"
          href="https://docs.omni-x.io/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <ListBulletIcon
            aria-hidden
            width={20}
            height={20}
          />
          <span className='hidden md:inline'>Docs</span>
        </a>
        <span
          className="flex items-center gap-2 hover:underline hover:underline-offset-4 cursor-pointer"
          onClick={() => { router.push('/brandkit'); }}
        >
          <ImageIcon
            aria-hidden
            width={20}
            height={20}
          />
          <span className='hidden md:inline'>Branding kit</span>
        </span>
        <a
          className="flex items-center gap-2 hover:underline hover:underline-offset-4"
          href="https://twitter.com/omnix_nft"
          target="_blank"
          rel="noopener noreferrer"
        >
          <TwitterLogoIcon
            aria-hidden
            width={20}
            height={20}
          />
          <span className='hidden md:inline'>Twitter</span>
        </a>
        <a
          className="flex items-center gap-2 hover:underline hover:underline-offset-4"
          href="https://discord.gg/omnix"
          target="_blank"
          rel="noopener noreferrer"
        >
          <DiscordLogoIcon
            aria-hidden
            width={20}
            height={20}
          />
          <span className='hidden md:inline'>Discord</span>
        </a>
        <a
          className="flex items-center gap-2 hover:underline hover:underline-offset-4"
          href="https://github.com/Omni-X-NFT"
          target="_blank"
          rel="noopener noreferrer"
        >
          <GitHubLogoIcon
            width={20}
            height={20}
          />
          <span className='hidden md:inline'>Github</span>
        </a>
        <a
          className="flex items-center gap-2 hover:underline hover:underline-offset-4"
          href="https://t.me/omni_x_nft"
          target="_blank"
          rel="noopener noreferrer"
        >
          <PaperPlaneIcon
            width={20}
            height={20}
          />
          <span className='hidden md:inline'>Telegram</span>
        </a>
        

      </footer>
    </div>
  );
}
