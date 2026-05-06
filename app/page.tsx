import { Metadata } from 'next'

import { Container } from '@/components/shared/container'
import Image from 'next/image'
import { spacegrotesk } from '@/components/common/fonts'
import {
  MainTitle,
  BlackBtn,
  SecondTitle,
  HighlightText,
} from '@/components/common'
import Arrow from '@/public/assets/home/arrow.png'
import Foundtion1 from '@/public/assets/home/foundtion1.png'
import Foundtion2 from '@/public/assets/home/foundtion2.png'
import Foundtion3 from '@/public/assets/home/foundtion3.png'
import Work1 from '@/public/assets/home/work1.png'
import Work2 from '@/public/assets/home/work2.png'
import Work3 from '@/public/assets/home/work3.png'
import Work4 from '@/public/assets/home/work4.png'
import Wold from '@/public/assets/home/word.png'
import WordMobile from '@/public/assets/home/wordMobile.png'
import Momentum from '@/public/assets/home/momentum.png'
import ArrowTop from '@/public/assets/home/arrowTop.png'
import Vision from '@/public/assets/home/vision.png'
import Home1 from '@/public/assets/home/home1.png'
import Link from 'next/link'
import { Motion } from '@/components/common/Motion'
import { MarketItem } from '@/components/common/highlightText/types'

const title = 'NUVO | Empowering Web3 Through Blockchain, AI, and DeFi'
const description =
  "Explore NUVO's journey from data sovereignty to decentralized trading leadership."
const image = '/share.jpg'

export const metadata: Metadata = {
  title:
    'NUVO | Empowering Web3 Through Blockchain, AI, and Decentralized Finance',
  description:
    'Discover NUVO, the innovation powerhouse behind NuDEX Exchange, NuMarket, NuScriptions, and Nuvosphere. We build real solutions at the intersection of blockchain, AI, and data sovereignty.',
  openGraph: {
    type: 'website',
    url: 'https://www.nuvosphere.io/',
    title,
    description,
    images: [
      {
        url: image,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: [
      {
        url: image,
      },
    ],
  },
}

export default function Home() {
  const markets: MarketItem[] = [
    {
      icon: Work1,
      title: 'Chains & Ecosystems',
      des: 'Solve the "Empty Ferrari" Problem. You built a high-performance chain, but liquidity is stuck on Ethereum. NUVO acts as your Liquidity Injection Layer. We abstract the bridging complexity, allowing users from any ecosystem to onboard to your apps instantly, without the latency tax.',
      highlights: [
        'Solve the "Empty Ferrari" Problem.',
        'liquidity is stuck on Ethereum.',
      ],
    },
    {
      icon: Work2,
      title: 'Payments & Stablecoin Networks',
      des: 'The "Teleport" Experience. Eliminate the friction of cross-chain hops. With Nuvo Settlement, your users pay on any chain, and we instantly settle the asset on your rail. No "wrong network" errors. No waiting for blocks. Just instant, atomic value transfer that feels like Web2.',
      highlights: ['The "Teleport" Experience.', 'Nuvo Settlement'],
    },
    {
      icon: Work3,
      title: 'Exchanges & Trading Venues',
      des: 'Unified Treasury Management. Stop reconciling 50 wallets across 10 chains. NUVO’s Stablecoin Fusion aggregates fragmented stablecoin flows into a single "Unified Treasury View." We deliver a clean, consolidated settlement stream directly to your finance team.',
      highlights: ['Unified Treasury Management.', 'Stablecoin Fusion'],
    },
    {
      icon: Work4,
      title: 'Institutions & Custodians',
      des: 'The Regulatory Safe Harbor. Access DeFi without touching "black box" bridges. With Nuvo Verify, assets remain in your qualified custody (e.g., Fireblocks). We simply act as the data verification layer, generating audit-grade settlement proofs to update your internal ledgers.',
      highlights: ['The Regulatory Safe Harbor.', 'Nuvo Verify'],
    },
  ]
  return (
    <div className="bg-[#fff] text-[#000]">
      <div className="w-full">
        <Container className="relative z-10 pt-0 h-auto md:h-[776px] text-[16px] md:text-[20px]  text-left text-[#000] flex flex-col justify-center">
          <Motion
            motionProps={{
              initial: { x: 200, opacity: 0 },
              whileInView: { opacity: 1, x: 0 },
              transition: {
                type: 'spring',
                stiffness: 100,
                damping: 10,
                mass: 0.5,
                delay: 0.2,
              },
            }}
            className="absolute right-[5%] md:right-0 top-5 md:top-[50%] translate-y-0 md:translate-y-[-50%]"
          >
            <Image src={Home1} alt="" width={820} height={547} />
          </Motion>
          <Motion
            motionProps={{
              initial: { x: -200, opacity: 0 },
              whileInView: { opacity: 1, x: 0 },
              transition: {
                type: 'spring',
                stiffness: 100,
                damping: 10,
                mass: 0.5,
                delay: 0.2,
              },
            }}
            className="relative w-full md:w-[840px]"
          >
            <MainTitle text="Settlement At The Speed Of The Internet." />
            <p className="text-[#000] font-bold w-full md:w-[700px] mb-2">
              Turn fragmented stablecoin demand into one rail.
            </p>
            <p className="text-[#425466] w-full md:w-[700px]">
              Stop paying the "Latency Tax." NUVO unifies fragmented liquidity
              into a single, deterministic rail. Whether you need instant
              execution or audit-grade verification, we orchestrate the
              settlement so you don’t have to.
            </p>
            <div className="flex flex-col md:flex-row gap-5 mt-6 items-start md:items-center">
              <Link
                href={'https://galacticpools.io/nuorbit-demo'}
                target={'_blank'}
              >
                <BlackBtn txt={'See NuOrbit in Action'} />
              </Link>
              <Link href={'/contact'}>
                <div className="flex items-center gap-2 cursor-pointer">
                  <p className=" text-[#425466]">{`Contact Institutional Sales`}</p>
                  <Image src={Arrow} alt="" width={16} height={16} />
                </div>
              </Link>
            </div>
          </Motion>
        </Container>
      </div>
      <Container className="pt-0 text-left text-[#425466] text-[20px]">
        <SecondTitle
          text="The Liquidity Paradox, Solved."
          className="py-10 md:py-20"
        />
        <div className="flex flex-col-reverse md:flex-row justify-between gap-[20px] md:gap-[160px] items-center mb-5">
          <Motion
            motionProps={{
              initial: { x: -200, opacity: 0 },
              whileInView: { opacity: 1, x: 0 },
              transition: {
                type: 'spring',
                stiffness: 100,
                damping: 10,
                mass: 0.5,
                delay: 0.2,
              },
            }}
            className="flex-1"
          >
            {' '}
            <p>
              We live in a real-time world, but your capital is stuck on a
              20-minute delay. This "Latency Tax" kills conversion, traps
              liquidity in silos, and forces institutions to choose between
              speed and compliance.
              <br />
              <span className="text-[#000] font-bold">
                Enter NuOrbit Horizon.
              </span>{' '}
              We are not just a bridge; we are an intelligent orchestration
              layer. We decouple value transfer into two paths to match your
              risk profile:
              <br /> ● Nuvo Settlement: For speed. We teleport liquidity
              instantly to the destination. 0-conf. No waiting.
              <br />● Nuvo Verify: For compliance. We provide
              Verification-as-a-Service, generating audit-grade receipts while
              assets stay in your custody.
            </p>
          </Motion>
          <Motion
            motionProps={{
              initial: { x: 200, opacity: 0 },
              whileInView: { opacity: 1, x: 0 },
              transition: {
                type: 'spring',
                stiffness: 100,
                damping: 10,
                mass: 0.5,
                delay: 0.2,
              },
            }}
          >
            {' '}
            <Image src={Foundtion1} alt="" width={400} height={400} />
          </Motion>
        </div>
        <div className="flex flex-col md:flex-row justify-between gap-[20px] md:gap-[160px] items-center mb-5">
          <Motion
            motionProps={{
              initial: { x: -200, opacity: 0 },
              whileInView: { opacity: 1, x: 0 },
              transition: {
                type: 'spring',
                stiffness: 100,
                damping: 10,
                mass: 0.5,
                delay: 0.2,
              },
            }}
          >
            <Image src={Foundtion2} alt="" width={400} height={400} />
          </Motion>
          <Motion
            motionProps={{
              initial: { x: 200, opacity: 0 },
              whileInView: { opacity: 1, x: 0 },
              transition: {
                type: 'spring',
                stiffness: 100,
                damping: 10,
                mass: 0.5,
                delay: 0.2,
              },
            }}
            className="flex-1"
          >
            {' '}
            <p>
              <Link href={'/nuorbits'}>
                <span className="text-[#000] font-bold cursor-pointer">
                  NuOrbit
                </span>{' '}
              </Link>
              NuOrbit turns that sprawl into a single settlement fabric for
              stablecoins. When a payment finalises on any supported ledger, we
              turn it into a structured proof that your systems and partners can
              verify and clear against. Value moves where it needs to go. User
              and client assets stay on ledgers and with custodians you already
              trust, or are funded from NuOrbit’s own liquidity when cross-chain
              delivery is required — without exposing end-users to public
              bridges or wrapped tokens.
            </p>
          </Motion>
        </div>
        <div className="flex flex-col-reverse md:flex-row justify-between gap-[20px] md:gap-[160px] items-center mb-5">
          <Motion
            motionProps={{
              initial: { x: -200, opacity: 0 },
              whileInView: { opacity: 1, x: 0 },
              transition: {
                type: 'spring',
                stiffness: 100,
                damping: 10,
                mass: 0.5,
                delay: 0.2,
              },
            }}
            className="flex-1"
          >
            <p className="mb-2">
              • Confirmations are designed for settlement, not just for UI.
            </p>
            <p className="mb-2">
              • Proofs move instead of user-facing bridge hops, reducing cost
              and risk.
            </p>
            <p>
              • Where possible, assets remain on native chains and under
              existing custody; when cross-chain funding is needed, NuOrbit uses
              its own liquidity rather than lock-and-mint bridges.
            </p>
          </Motion>
          <Motion
            motionProps={{
              initial: { x: 200, opacity: 0 },
              whileInView: { opacity: 1, x: 0 },
              transition: {
                type: 'spring',
                stiffness: 100,
                damping: 10,
                mass: 0.5,
                delay: 0.2,
              },
            }}
          >
            <Image src={Foundtion3} alt="" width={400} height={400} />
          </Motion>
        </div>
      </Container>

      <Container className="h-auto md:h-[1400px]">
        <SecondTitle text="Who Works With NUVO" className="py-10 md:py-20" />
        <div className="flex flex-col md:flex-row justify-between items-center gap-5 md:gap-[115px] mt-10">
          <div className="flex-[1.22] order-2 md:order-1">
            <div className="flex flex-col gap-0">
              {markets.map((t, i) => (
                <Motion
                  motionProps={{
                    initial: { x: -200, opacity: 0 },
                    whileInView: { opacity: 1, x: 0 },
                    transition: {
                      type: 'spring',
                      stiffness: 100,
                      damping: 10,
                      mass: 0.5,
                      delay: 0.2,
                    },
                  }}
                  key={i}
                  className="p-4 flex gap-4 border-b-[1px] border-[#E4E4E4] hover:shadow-[0px_2px_4px_0px_#00000005,0px_10px_8px_0px_#00000008,0px_10px_16px_0px_#00000014,0px_40px_32px_0px_#0000000D,0px_80px_60px_0px_#0000000F,0px_120px_100px_0px_#00000012]"
                >
                  <div className="shrink-0">
                    <Image src={t.icon} alt="logo" width={30} height={30} />
                  </div>
                  <div className="text-left">
                    <p
                      className={` ${spacegrotesk.className} text-[20px] leading-[30px] mb-2 font-bold`}
                    >
                      {t.title}
                    </p>
                    <p className="text-[#425466]">
                      <HighlightText text={t.des} highlights={t.highlights} />
                    </p>
                  </div>
                </Motion>
              ))}
              <div className="w-[fit-content] mt-5">
                <Link href={'/contact'}>
                  <BlackBtn txt={'Talk to Business Development'} />
                </Link>
              </div>
            </div>
          </div>
          <Motion
            motionProps={{
              initial: { x: 200, opacity: 0 },
              whileInView: { opacity: 1, x: 0 },
              transition: {
                type: 'spring',
                stiffness: 100,
                damping: 10,
                mass: 0.5,
                delay: 0.2,
              },
            }}
            className="flex-[1] order-1 md:order-2"
          >
            <Image
              src={Wold}
              alt=""
              width={640}
              height={956}
              style={{
                width: '100%',
                height: 'auto',
              }}
              className="hidden md:block"
            />
            <Image
              src={WordMobile}
              alt=""
              width={640}
              height={640}
              style={{
                width: '100%',
                height: 'auto',
              }}
              className="block md:hidden"
            />
          </Motion>
        </div>
      </Container>

      <div className="w-full">
        <Container className="h-auto md:h-[640px]">
          <SecondTitle
            text="Built For The Agentic Economy."
            className="pt-10 md:pt-0"
          />
          <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-20">
            <Motion
              motionProps={{
                initial: { x: -200, opacity: 0 },
                whileInView: { opacity: 1, x: 0 },
                transition: {
                  type: 'spring',
                  stiffness: 100,
                  damping: 10,
                  mass: 0.5,
                  delay: 0.2,
                },
              }}
              className="w-full md:w-[526px]"
            >
              <p className="text-[18px] text-[#425466]">
                The future isn't just human—it’s machine-to-machine. NUVO is the
                first rail natively compatible with the x402 (Payment Required)
                protocol. We are the programmable "Receipt Printer" for AI
                Agents, allowing them to autonomously pay for compute and data
                across any chain. NuOrbit is live today. Don't build for the
                last cycle. Integrate the rail built for the next billion users.
              </p>
              <Link href={'/contact'}>
                <div className="flex items-center gap-2 cursor-pointer underline mt-8">
                  <p className={`${spacegrotesk.className}`}>
                    Start Integrating NuOrbit
                  </p>
                  <Image src={ArrowTop} alt="" width={10} height={20} />
                </div>
              </Link>
            </Motion>
            <Motion
              motionProps={{
                initial: { x: 200, opacity: 0 },
                whileInView: { opacity: 1, x: 0 },
                transition: {
                  type: 'spring',
                  stiffness: 100,
                  damping: 10,
                  mass: 0.5,
                  delay: 0.2,
                },
              }}
            >
              <Image src={Momentum} alt="" width={480} height={480} />
            </Motion>
          </div>
        </Container>
      </div>
      <div className="w-full bg-[#FBFBFB]">
        <Container className="h-auto md:h-[700px]">
          <SecondTitle text="Web3’s Swift Moment." className="pt-10 md:pt-20" />
          <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-20">
            <Motion
              motionProps={{
                initial: { x: -200, opacity: 0 },
                whileInView: { opacity: 1, x: 0 },
                transition: {
                  type: 'spring',
                  stiffness: 100,
                  damping: 10,
                  mass: 0.5,
                  delay: 0.2,
                },
              }}
              className="w-full md:w-[526px]"
            >
              <p className="text-[18px] text-[#425466] mb-2">
                We are moving from the era of "Fat Protocols" to the era of the
                "Service Layer." Just as Swift orchestrates banking data without
                moving physical cash, NUVO orchestrates the truth of value
                transfer across the decentralized web. We envision a world where
                "cross-chain" is an obsolete term. A world where value moves as
                easily as data—orchestrated by a neutral, verifiable settlement
                layer.
              </p>
              <div className="flex gap-5 mt-10">
                {/* <BlackBtn txt={'Investor Briefing'} /> */}
                <Link href={'/contact'}>
                  <div className="flex items-center gap-2 cursor-pointer">
                    <p className=" text-[#425466]">{`Contact NUVO`}</p>
                    <Image src={Arrow} alt="" width={16} height={16} />
                  </div>
                </Link>
              </div>
            </Motion>
            <Motion
              motionProps={{
                initial: { x: 200, opacity: 0 },
                whileInView: { opacity: 1, x: 0 },
                transition: {
                  type: 'spring',
                  stiffness: 100,
                  damping: 10,
                  mass: 0.5,
                  delay: 0.2,
                },
              }}
            >
              <Image src={Vision} alt="" width={630} height={420} />
            </Motion>
          </div>
        </Container>
      </div>
    </div>
  )
}
