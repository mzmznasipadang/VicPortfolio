'use client';
/* oxlint-disable next/no-html-link-for-pages -- Static hosting serves HTML files without an RSC navigation endpoint. */

import { ArrowDown, ArrowUpRight, Code2, Mail } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

import { cn } from '@/lib/utils';
import { AboutBento } from '@/components/about-bento';
import { Badge } from '@/components/ui/badge';
import { Button, buttonVariants } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { ExperienceTimeline, type Role } from '@/components/experience-timeline';
import { FilterTabs } from '@/components/filter-tabs';
import { FlyLink } from '@/components/fly-link';
import { HeroScene } from '@/components/hero-scene';
import { MorphTitle } from '@/components/morph-title';
import { Portrait } from '@/components/portrait';
import { CookiePreferences } from '@/components/cookie-consent';
import { ProjectShot } from '@/components/project-shots';
import { SelfHostedShot } from '@/components/self-hosted-shots';
import { ResumeButton } from '@/components/resume-button';
import { PillNav, type WorkGroup } from '@/components/pill-nav';
import { type Branch, StackMindmap } from '@/components/stack-mindmap';
import { ThemeToggle } from '@/components/theme-toggle';

const projects = [
  { name: 'Reflax', platforms: ['iOS'], detail: 'Health companion app using HealthKit, adaptive scheduling, accessibility support, and secure on-device health-data handling.', stack: 'SwiftUI · HealthKit', href: 'https://testflight.apple.com/join/J77sp3K5' },
  { name: 'Coco', platforms: ['iOS'], detail: 'A native iOS travel activity booking app with discovery, search, booking flows, and trip management.', stack: 'UIKit · MVVM', href: 'https://github.com/mzmznasipadang/LinCoCoCooo' },
  { name: 'CountDown', platforms: ['macOS'], detail: 'A lightweight macOS menu bar app that counts down to upcoming calendar events in real time, with meeting links, snooze controls, and calendar-aware alerts.', stack: 'macOS · Swift', href: 'https://github.com/mzmznasipadang/CountDown' },
  { name: 'ADASayembara', platforms: ['iOS', 'Web'], detail: 'A real-time queue management system for the Shoot & Win event, with live queue status across attendees and admins, QR access, notifications, and protected admin controls.', stack: 'iOS · Web', href: 'https://github.com/mzmznasipadang/ADASayembara' },
  { name: 'AshMap', platforms: ['Web'], detail: 'A live Indonesian volcanic ash advisory map that plots real Darwin VAAC ash polygons, wind vectors, forecast drift, airport impacts, and GIS-ready data.', stack: 'Web · GIS', href: 'https://github.com/mzmznasipadang/ash-map' },
  { name: 'Sigantara Cargo', platforms: ['Web'], detail: 'A flight simulation tool for planning multi-leg cargo routes, building UTC schedules, and preparing SimBrief dispatches.', stack: 'JavaScript · SimBrief', href: 'https://repo.naspadstudio.id/mzmznasipadang/sigantaracargo' },
  { name: 'Sigantara ACARS', platforms: ['macOS'], detail: 'A native macOS client that tracks X-Plane flights, records simulator telemetry, and submits pilot reports to Sigantara.', stack: 'SwiftUI · X-Plane', href: 'https://repo.naspadstudio.id/mzmznasipadang/SigantaraAcars' },
  { name: 'IJV Electronic Flight Bag', platforms: ['Web'], detail: 'A web flight bag for Indonesia Journey Virtual crews, bringing SimBrief dispatches, aviation weather, charts, checklists, and Hoppie ACARS into one workspace.', stack: 'React · PHP', href: 'https://github.com/mzmznasipadang/IJV_EFB' },
  { name: 'A380 for X-Plane 12', platforms: ['macOS'], detail: 'macOS build and testing support for an unofficial port of the FlyByWire A380X to X-Plane 12.', stack: 'macOS · X-Plane 12', href: 'https://github.com/mzmznasipadang/A380-Xp12-FBW--Mac' },
  { name: 'KOL Report', platforms: ['Web'], detail: 'A WeliJayaJaya campaign dashboard that organizes creator posts, collects TikTok and Instagram metrics, and exports customizable CSV reports.', stack: 'React · Supabase', href: 'https://github.com/mzmznasipadang/kol-report' },
];

const projectFilters = ['All', 'iOS', 'macOS', 'Web'];
const giteaRepositories = 'https://repo.naspadstudio.id/mzmznasipadang?tab=repositories';
const selfHosted = [
  { name: 'Portfolio', detail: 'This site, built by me and hosted on my own server.', status: 'Live', href: 'https://victorch.dev' },
  { name: 'Gitea', detail: 'My self-hosted Git service for project repositories, including this portfolio.', status: 'Live', href: giteaRepositories, linkLabel: 'Browse repositories' },
  { name: 'Project + Invoice SaaS', detail: 'Project tracking and invoicing in one app.', status: 'Live' },
  { name: 'JobTracker', detail: 'Keeps track of job applications and where each one stands.', status: 'Live', href: 'https://tracking.naspadstudio.id/demo' },
];
// Nav menu: each app under its first platform, then the self-hosted list.
const workMenu: WorkGroup[] = [
  ...['iOS', 'macOS', 'Web'].map((label) => ({ label, items: projects.filter((p) => p.platforms[0] === label).map((p) => ({ name: p.name, caption: p.stack, shot: <ProjectShot name={p.name} />, href: p.href })) })),
  { label: 'Self-hosted', items: selfHosted.map((item) => ({ name: item.name, caption: item.status, shot: <SelfHostedShot height={220} name={item.name} />, href: item.href ?? '#self-hosted' })) },
];
// Header controls share one look with the nav items: same height, the blue hint on hover, press feedback.
const headerItem = 'flex h-11 min-w-11 items-center justify-center gap-2 rounded-full text-sm font-medium text-muted-foreground transition-[color,background-color,scale] duration-200 hover:bg-ring/15 hover:text-foreground active:scale-[0.97] dark:hover:text-ring';
const contactLink = 'inline-flex h-14 items-center gap-2 rounded-full px-7 text-base font-medium transition-[background-color,scale] duration-200 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring';
const heroTitles = ['iOS Developer', 'SwiftUI Developer', 'AI Software Engineer', 'Product Builder'];
const experience: Role[] = [
  { org: 'Dotcross AI', period: 'Dec 2025 – Present', role: 'Junior AI Software Engineer', detail: 'Production Python and AWS services, LLM API integration, and monitoring that reduced per-case processing costs by 78%.' },
  { org: 'Apple Developer Academy', period: 'Mar – Dec 2025', role: 'iOS Developer', detail: 'Selected from 10,000+ applicants; shipped six apps, worked in two-week release cycles, and progressed to leading 4-person teams.' },
  { org: 'Sycomora Welfare Center', period: '2021–2022', role: 'Technical Lead & UI Designer', detail: 'Directed a 5-person team launching the company website and mobile app in two-month delivery cycles.' },
];
const skillBranches: Branch[] = [
  // Three-skill branches sit at the top and bottom, where chips have the least room; the longer ones take the sides.
  { label: 'Ship', skills: ['Xcode Cloud', 'TestFlight', 'App Store'] },
  { label: 'Build iOS', skills: ['Swift', 'SwiftUI', 'UIKit', 'HealthKit', 'Xcode'] },
  { label: 'Architecture', skills: ['MVVM', 'MVC', 'Unit tests', 'Integration tests'] },
  { label: 'Data', skills: ['PostgreSQL', 'MySQL', 'Supabase'] },
  { label: 'Tooling', skills: ['GitHub Actions', 'Jenkins', 'Docker', 'Git', 'Postman'] },
  { label: 'Backend', skills: ['Python', 'AWS Lambda', 'REST APIs', 'LLM APIs'] },
];
// Where each skill shows up in the projects and roles above. Skills left out show a generic line.
const skillUsedIn: Record<string, string[]> = {
  Swift: ['Reflax', 'Coco', 'CountDown', 'Apple Developer Academy'],
  SwiftUI: ['Reflax', 'Apple Developer Academy'],
  UIKit: ['Coco'],
  HealthKit: ['Reflax'],
  Xcode: ['Reflax', 'Coco', 'CountDown', 'Apple Developer Academy'],
  MVVM: ['Coco', 'Apple Developer Academy'],
  'Unit tests': ['Apple Developer Academy'],
  'Integration tests': ['Apple Developer Academy'],
  'App Store': ['Apple Developer Academy'],
  TestFlight: ['Reflax', 'Apple Developer Academy'],
  'Xcode Cloud': ['Apple Developer Academy'],
  Docker: ['Self-hosted homelab', 'Portfolio (self-hosted)'],
  Jenkins: ['Self-hosted homelab'],
  Python: ['Dotcross AI'],
  'AWS Lambda': ['Dotcross AI'],
  'REST APIs': ['Dotcross AI'],
  'LLM APIs': ['Dotcross AI'],
};

export default function Home() {
  const page = useRef<HTMLElement>(null);
  const grid = useRef<HTMLDivElement>(null);
  const [filter, setFilter] = useState('All');
  const shown = projects.filter((project) => filter === 'All' || project.platforms.includes(filter));

  function selectFilter(next: string) {
    setFilter(next);
    // Re-reveal the cards that stay visible after React applies the filter.
    requestAnimationFrame(() => {
      if (!grid.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      gsap.fromTo(grid.current.querySelectorAll('.motion-project:not([hidden])'), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.35, stagger: 0.05, ease: 'power2.out', overwrite: true });
    });
  }

  useEffect(() => {
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const timeline = gsap.timeline({ defaults: { ease: 'power3.out' } });
      timeline
        .from('.motion-hero', { duration: 0.7, opacity: 0, y: 24 })
        .from('.motion-aside', { duration: 0.6, opacity: 0, y: 16 }, '<0.18')
        .from('.motion-project', { duration: 0.5, opacity: 0, stagger: 0.08, y: 16 }, '<0.2');
    }, page);
    return () => media.revert();
  }, []);

  return (
    <main ref={page}>
      <header className="fixed inset-x-0 top-4 z-50 flex items-center justify-center gap-2 px-4">
        <PillNav work={workMenu} />
        {/* Same pill as the nav: one outline, one height, one hover fill across the bar. */}
        <div className="rounded-full border border-border bg-background/70 p-1 shadow-sm backdrop-blur-md"><ThemeToggle className={headerItem} /></div>
        <div className="rounded-full border border-border bg-background/70 p-1 shadow-sm backdrop-blur-md">
          <ResumeButton className={cn(headerItem, 'px-3 sm:px-4')} />
        </div>
      </header>

      <section className="relative isolate flex min-h-svh items-center overflow-hidden" id="top">
        <HeroScene />
        <div className="relative mx-auto grid w-full max-w-6xl items-center gap-10 px-6 pb-[22svh] pt-24 lg:grid-cols-[1fr_auto_1fr] lg:gap-12 lg:px-8 lg:pb-[24svh]">
          <div className="motion-hero">
            <h1 className="text-balance text-5xl font-semibold leading-[1.02] tracking-[-0.04em] sm:text-6xl"><span className="sr-only">Victor Chandra, {heroTitles[0]}</span><MorphTitle words={heroTitles} /></h1>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button className="rounded-full" nativeButton={false} render={<a aria-label="Jump to selected work" href="#work" />} size="lg">Selected work <ArrowDown /></Button>
              <Button className="rounded-full bg-background/60 backdrop-blur" nativeButton={false} render={<a aria-label="Visit Victor's GitHub profile" href="https://github.com/mzmznasipadang" rel="noreferrer" target="_blank" />} size="lg" variant="outline"><Code2 /> GitHub</Button>
            </div>
          </div>
          <Portrait className="motion-aside order-first w-40 justify-self-center sm:w-60 lg:order-none lg:w-72" />
          <aside className="motion-aside lg:max-w-sm lg:justify-self-end">
            <p className="font-medium tracking-tight">Hi, I&apos;m Victor Chandra</p>
            <p className="mt-3 text-base leading-7 text-black dark:text-white">An iOS developer trained at Apple Developer Academy. I&apos;ve shipped six Swift and SwiftUI apps, and built delivery automation that cut manual release overhead by 35%.</p>
            <p className="mt-5 text-sm leading-6 text-muted-foreground">Tangerang Selatan, Indonesia<br />Dotcross AI</p>
          </aside>
        </div>
      </section>

      <section className="border-y border-border bg-card" id="work">
        <div className="mx-auto max-w-6xl px-6 py-20 lg:px-8 lg:py-28">
          <div className="mb-10 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
            <h2 className="text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">Apps, and the servers behind them.</h2>
            <div className="flex flex-wrap gap-x-5 text-sm font-medium text-muted-foreground [&>a]:inline-flex [&>a]:min-h-11 [&>a]:items-center [&>a]:gap-1 [&>a]:transition-colors [&>a]:hover:text-foreground">
              <a href="https://github.com/mzmznasipadang" rel="noreferrer" target="_blank">View GitHub <ArrowUpRight className="size-3.5" /></a>
              <a href={giteaRepositories} rel="noreferrer" target="_blank">Browse Gitea <ArrowUpRight className="size-3.5" /></a>
            </div>
          </div>
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4"><FilterTabs label="Filter projects by platform" onChange={selectFilter} options={projectFilters} value={filter} /><p aria-live="polite" className="text-sm text-muted-foreground">{filter === 'All' ? '' : `Showing ${shown.length} of ${projects.length} projects`}</p></div>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3" ref={grid}>
            {projects.map((project) => <Card className="motion-project border border-border bg-background shadow-none transition-transform duration-200 hover:-translate-y-1" hidden={!shown.includes(project)} key={project.name}>
              <CardHeader className="flex-1"><Badge variant="secondary">{project.stack}</Badge><CardTitle className="mt-7 text-2xl tracking-[-0.04em]">{project.name}</CardTitle><CardDescription className="max-w-sm leading-6">{project.detail}</CardDescription></CardHeader>
              <CardContent className="mt-8 p-0"><ProjectShot name={project.name} /></CardContent>
              <CardFooter><a aria-label={`View ${project.name} repository`} className={buttonVariants({ variant: 'link' })} href={project.href} rel="noreferrer" target="_blank">View repository <ArrowUpRight /></a></CardFooter>
            </Card>)}
          </div>

          <div className="mt-20 border-t border-border pt-12" id="self-hosted">
            <h3 className="text-2xl font-semibold tracking-[-0.03em]">Also running on my own server</h3>
            <p className="mt-2 max-w-xl text-base leading-7 text-muted-foreground">A multi-node Raspberry Pi homelab I run as personal production infrastructure, with containerised services, self-hosted Jenkins CI/CD and a Tailscale mesh for secure remote access.</p>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {selfHosted.map((item) => <li className="flex flex-col overflow-hidden rounded-2xl border border-border bg-background" key={item.name}>
                <SelfHostedShot name={item.name} />
                <div className="flex flex-1 flex-col gap-3 p-5">
                <div className="flex items-center justify-between gap-3"><span className="text-lg font-semibold tracking-tight">{item.name}</span><Badge variant={item.status === 'Live' ? 'secondary' : 'outline'}>{item.status}</Badge></div>
                <p className="text-sm leading-6 text-muted-foreground">{item.detail}</p>
                {item.href && <a aria-label={item.linkLabel ? `${item.linkLabel} on ${item.name}` : `Visit ${item.name}`} className="mt-auto inline-flex min-h-11 items-center gap-1 text-sm font-medium text-primary" href={item.href} rel="noreferrer" target="_blank">{item.linkLabel ?? 'Visit site'} <ArrowUpRight className="size-3.5" /></a>}
                </div>
              </li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20 lg:px-8 lg:py-28" id="experience">
        <h2 className="text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">Mobile craft with production depth.</h2>
        <div className="mt-10 flex flex-wrap items-center gap-x-10 gap-y-4 border-y border-border py-6">
          <p className="text-sm text-muted-foreground">Built and learned at</p>
          {['Dotcross AI', 'Apple Developer Academy', 'Sycomora'].map((name) => <span className="text-lg font-semibold tracking-[-0.03em] text-foreground/70" key={name}>{name}</span>)}
        </div>
        <ExperienceTimeline roles={experience} />
      </section>

      <section className="mx-auto grid max-w-6xl gap-14 px-6 py-20 lg:grid-cols-[0.7fr_1.3fr] lg:px-8 lg:py-28" id="stack">
        <div>
          <h2 className="text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">Mobile first.<br />Useful everywhere.</h2>
          <p className="mt-6 max-w-sm text-base leading-7 text-muted-foreground">From native mobile experiences to the services and interfaces that support them, I enjoy turning an idea into a polished, practical product.</p>
          <p className="mt-6 text-sm font-medium">Bina Nusantara University · Information Systems (Applied ERP) · GPA 3.42/4.00</p>
          <p className="mt-1 text-sm text-muted-foreground">Sep 2022 – Apr 2026</p>
        </div>
        <StackMindmap branches={skillBranches} usedIn={skillUsedIn} />
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-20 lg:px-8 lg:pb-28" id="about">
        <h2 className="max-w-3xl text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">I build the app, and the server it talks to.</h2>
        <p className="mt-6 max-w-2xl text-base leading-7 text-muted-foreground">I&apos;m Victor, an iOS developer trained at the Apple Developer Academy, now writing Python services on AWS at Dotcross AI. Working on both sides is why I run my own homelab: Raspberry Pi nodes hosting the tools and side projects above, built and deployed with Jenkins and Docker.</p>
        <AboutBento />
      </section>

      <section className="bg-primary text-primary-foreground dark:border-t dark:border-border dark:bg-card dark:text-foreground" id="contact">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 lg:grid-cols-[1fr_auto] lg:px-8 lg:py-28">
          <div>
            <h2 className="max-w-2xl text-balance text-4xl font-semibold tracking-[-0.04em] sm:text-6xl">Let&apos;s make the next interaction feel effortless.</h2>
            <p className="mt-6 text-base text-primary-foreground/80 dark:text-muted-foreground">Based in Tangerang Selatan, Indonesia · GMT+7 · English, Indonesian and Mandarin (HSK 5)</p>
            <div className="mt-10 flex flex-wrap items-center gap-3">
              {/* The envelope flies off to the right like a sent letter; LinkedIn's arrow leaves the way it points. */}
              <FlyLink aria-label="Email Victor at hello@victorch.dev" className={cn(contactLink, 'bg-background text-foreground hover:bg-background/90 dark:bg-primary dark:text-primary-foreground dark:hover:bg-primary/90')} href="mailto:hello@victorch.dev" icon={<Mail />} label="hello@victorch.dev" toward={{ x: 14, y: 0 }} />
              <FlyLink aria-label="Victor on LinkedIn" className={cn(contactLink, 'border border-primary-foreground/40 text-primary-foreground hover:bg-primary-foreground/10 dark:border-border dark:text-foreground dark:hover:bg-muted')} external href="https://linkedin.com/in/mzmznasipadang" icon={<ArrowUpRight />} iconAfter label="LinkedIn" toward={{ x: 10, y: -10 }} />
            </div>
          </div>
          {/* Second portrait: it follows the cursor, so it turns toward the buttons as you reach for them. */}
          <Portrait className="hidden w-56 lg:block" />
        </div>
      </section>
      <footer className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-7 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between lg:px-8"><span>© {new Date().getFullYear()} Victor Chandra</span><div className="flex flex-wrap gap-x-5 [&>*]:inline-flex [&>*]:min-h-11 [&>*]:items-center [&>*]:hover:text-foreground"><a href="privacy.html">Privacy</a><a href="terms.html">Terms</a><CookiePreferences /><a href="#self-hosted">Self-hosted</a><a href="https://github.com/mzmznasipadang" rel="noreferrer" target="_blank">GitHub</a><a href="https://linkedin.com/in/mzmznasipadang" rel="noreferrer" target="_blank">LinkedIn</a></div></footer>
    </main>
  );
}
