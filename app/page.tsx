'use client'

import Image from "next/image";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationAbout
} from "@/components/ui/pagination"
import { useState, useMemo } from 'react';
import logoSVG from './logo.svg'


export default function Home() {
  const [paginationType, setPaginationType] = useState('about')

  const PaginationResult = useMemo(() => {
    switch(paginationType) {
      case 'about':
        return <PaginationAbout/>
    }
  }, [paginationType])

  return (
    <div className="grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20 font-[family-name:var(--font-geist-sans)] bg-default-background">
      <main className="flex flex-col gap-8 row-start-2 items-center sm:items-start">
          <Image
            aria-hidden
            src={logoSVG}
            alt="Omni X icon"
            width={40}
            height={40}
            className='fixed left-3 top-3 cursor-pointer'
            onClick={() => {setPaginationType('about')}}
          />
        <h1 className="font-large">Explore Omni X</h1>
        <Pagination>
          <PaginationContent>
            <PaginationItem>
              <PaginationLink href="#" onClick={() => setPaginationType('about')} isActive={paginationType === 'about'}>ABOUT</PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationLink href="#" onClick={() => setPaginationType('send')} isActive={paginationType === 'send'}>SEND</PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationLink href="#" onClick={() => setPaginationType('dvn')} isActive={paginationType === 'dvn'}>DVN</PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationLink href="#" onClick={() => setPaginationType('onfts')} isActive={paginationType === 'onfts'}>ONFTs</PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationLink href="#" onClick={() => setPaginationType('arena')} isActive={paginationType === 'arena'}>ᓂᐲᕐᑕᐦ</PaginationLink>
            </PaginationItem>
          </PaginationContent>
        </Pagination>
        <div className="flex gap-4 items-center flex-col sm:flex-row border-[#52525B] border rounded-6">
          <h2>{paginationType === 'arena' ? 'ᓂᐲᕐᑕᐦ' : paginationType.toUpperCase()}</h2>
          {PaginationResult}
        </div>
      </main>
      <footer className="row-start-3 flex gap-6 flex-wrap items-center justify-center absolute bottom-4">
        <a
          className="flex items-center gap-2 hover:underline hover:underline-offset-4"
          href="https://omni-x.io/terms"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            aria-hidden
            src="https://nextjs.org/icons/file.svg"
            alt="Terms of Service icon"
            width={16}
            height={16}
          />
          Terms of Service
        </a>
        <a
          className="flex items-center gap-2 hover:underline hover:underline-offset-4"
          href="https://docs.omni-x.io/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            aria-hidden
            src="https://nextjs.org/icons/window.svg"
            alt="Window icon"
            width={16}
            height={16}
          />
          Docs
        </a>
      </footer>
    </div>
  );
}
