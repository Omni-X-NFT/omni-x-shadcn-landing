'use client'
import { useState, useMemo } from 'react';
import Image from "next/image";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationAbout,
  PaginationArena,
  PaginationSend,
  PaginationDVN,
  PaginationONFTs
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
import { DiscordLogoIcon, TwitterLogoIcon, GitHubLogoIcon, PaperPlaneIcon, FileTextIcon, ListBulletIcon } from '@radix-ui/react-icons';
import { Button } from '@/components/ui/button'
import { ScrollArea } from '@/components/ui/scroll-area';
import Terms from '@/components/ui/terms'


export default function Home() {
  const [paginationType, setPaginationType] = useState('about')

  const PaginationResult = useMemo(() => {
    switch(paginationType) {
      case 'about':
        return <PaginationAbout/>
      case 'send':
        return <PaginationSend/>
      case 'dvn':
        return <PaginationDVN/>
      case 'onfts':
        return <PaginationONFTs/>
      case 'arena':
        return <PaginationArena/>
    }
  }, [paginationType])

  return (
    <div className="flex flex-col items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20 font-[family-name:var(--font-geist-sans)]">
      <div className='absolute h-screen w-screen -z-10 bg-center bg-cover bg-no-repeat bg-default-background blur-md'></div>
      <Image
            aria-hidden
            src={logoSVG}
            alt="Omni X icon"
            width={40}
            height={40}
            className='fixed left-12 top-6 cursor-pointer hidden sm:block'
            onClick={() => {setPaginationType('about')}}
          />
      <main className="flex flex-col relative gap-8 items-center justify-start w-full max-w-lg">  
        <div className="text-5xl text-[#FAFAFA] text-center">Explore Omni X</div>
        <Pagination>
          <PaginationContent className='flex flex-wrap'>
            <PaginationItem>
              <PaginationLink href="#" onClick={() => setPaginationType('about')} isActive={paginationType === 'about'}>ABOUT</PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationLink href="#" onClick={() => setPaginationType('send')} isActive={paginationType === 'send'}>SEND</PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationLink href="#" onClick={() => setPaginationType('onfts')} isActive={paginationType === 'onfts'}>ONFTs</PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationLink href="#" onClick={() => setPaginationType('dvn')} isActive={paginationType === 'dvn'}>DVN</PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationLink href="#" onClick={() => setPaginationType('arena')} isActive={paginationType === 'arena'}>ᓂᐲᕐᑕᐦ</PaginationLink>
            </PaginationItem>
          </PaginationContent>
        </Pagination>
        <div className="flex bg-black/75 items-center flex-col border-[#52525B] border rounded-6 px-4 py-2">
          <h2 className='text-[#52525B] py-1'>{paginationType === 'arena' ? 'ᓂᐲᕐᑕᐦ' : paginationType.toUpperCase()}</h2>
          <div className='my-[-1] flex flex-col'>
            {PaginationResult}
          </div>
        </div>
      </main>
      <footer className="flex gap-6 flex-wrap items-center justify-center fixed bottom-4 p-1 bg-black/80 rounded-xl">
        <Drawer>
        <DrawerTrigger asChild>
          <span
            className="flex items-center gap-2 hover:underline hover:underline-offset-4 cursor-pointer"
          >
            <FileTextIcon
              aria-hidden
              width={16}
              height={16}
            />
            <span className='hidden md:inline'>Terms of Service</span>
          </span>
        </DrawerTrigger>
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle className='text-xl'>Terms of Service and Privacy Policy</DrawerTitle>
          </DrawerHeader>
            <ScrollArea className="h-64 w-96 sm:w-screen rounded-md px-2 text-sm" onMouseDown={e => e.stopPropagation()} onScroll={e => e.stopPropagation()}>
              <Terms/>
            </ScrollArea>
          <DrawerFooter>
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
            width={16}
            height={16}
          />
          <span className='hidden md:inline'>Docs</span>
        </a>
        <a
          className="flex items-center gap-2 hover:underline hover:underline-offset-4"
          href="https://twitter.com/omnix_nft"
          target="_blank"
          rel="noopener noreferrer"
        >
          <TwitterLogoIcon
            aria-hidden
            width={16}
            height={16}
          />
          <span className='hidden md:inline'>Twitter</span>
        </a>
        <a
          className="flex items-center gap-2 hover:underline hover:underline-offset-4"
          href="https://discord.gg/omni-x-836656795736473600"
          target="_blank"
          rel="noopener noreferrer"
        >
          <DiscordLogoIcon
            aria-hidden
            width={16}
            height={16}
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
            width={16}
            height={16}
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
            width={16}
            height={16}
          />
          <span className='hidden md:inline'>Telegram</span>
        </a>
        

      </footer>
    </div>
  );
}
