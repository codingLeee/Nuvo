import { Metadata } from 'next'
import { Container } from '@/components/shared/container'
import Image from 'next/image'
import { spacegrotesk } from '@/components/common/fonts'
import {
  MainTitle,
  BlackBtn,
  Trapezium,
  PayItem,
  SecondTitle,
  Motion,
  HighlightText,
} from '@/components/common'
import Pay1 from '@/public/assets/payments/pay1.png'
import Pay2 from '@/public/assets/payments/pay2.png'
import Pay3 from '@/public/assets/payments/pay3.png'
import Pay4 from '@/public/assets/payments/pay4.png'
import Pay5 from '@/public/assets/payments/pay5.png'
import Pay6 from '@/public/assets/payments/pay6.png'
import Pay7 from '@/public/assets/payments/pay7.png'
import Pay8 from '@/public/assets/payments/pay8.png'
import Pay9 from '@/public/assets/payments/pay9.png'
import Link from 'next/link'
import { MarketItem } from '@/components/common/highlightText/types'

export const metadata: Metadata = {
  title: 'NUVO | Payments & Stablecoins',
  description: 'Payments & Stablecoins',
}

export default function Payments() {
  const whatGets: MarketItem[] = [
    {
      icon: Pay3,
      title: 'One Settlement Standard Across Chains',
      des: 'Stop bolting on new logic for every L2. Integrate NuOrbit once, and you automatically support every new chain we add.',
    },
    {
      icon: Pay4,
      title: 'Higher Acceptance Without Fragile Checkout Flows',
      des: 'Eliminate "Wrong Network" friction. Users pay in the asset they hold; you settle in the asset you want via Stablecoin Fusion.',
      highlights: ['Stablecoin Fusion.'],
    },
    {
      icon: Pay5,
      title: 'A Real Treasury and Risk View',
      des: 'Stop stitching together logs from 10 different explorers. Every payment arrives with standardized metadata, giving you a "Single Source of Truth."',
    },
    {
      icon: Pay6,
      title: 'Compliance That Scales',
      des: 'Every settlement proof is cryptographically anchored. Show your auditors exactly what happened, step-by-step, without the manual spreadsheet work.',
    },
  ]
  return (
    <div className="bg-[#fff] text-[#000]">
      <div className="w-full ">
        <Container className="relative pt-0 h-auto md:h-[776px] text-left text-[#000] flex flex-col justify-center text-[16px] md:text-[20px]">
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
            <Image src={Pay9} alt="" width={820} height={547} />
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
            className="relative w-full md:w-[800px]"
          >
            <MainTitle text="One Integration. Every Stablecoin." />
            <p className="text-[20px] text-[#425466] w-full md:w-[700px]">
              <span className="text-[#000] font-bold">
                Stop building a new integration for every chain.
              </span>{' '}
              Your merchants want to accept everything. Your team can’t build
              fast enough. NuOrbit is the{' '}
              <span className="text-[#000] font-bold">
                Universal Stablecoin Rail
              </span>{' '}
              that lets you accept payments from any chain, any asset, and any
              wallet—without changing your code.
            </p>
          </Motion>
        </Container>
      </div>
      <Container className="pt-0 h-auto md:h-[604px] text-left text-[#425466] text-[18px] my-10 md:my-0">
        <PayItem title="The Integration Trap" reverse={false} imgSrc={Pay1}>
          <p>
            Every time a merchant asks for a new chain (like Base or Sui), you
            inherit a nightmare: a new node, a new explorer, a new
            reconciliation script.
            <br />
            <span className="text-[#000] font-bold">
              • You become the "Not Yet" Network:
            </span>{' '}
            You are forced to say "no" to new volume because your roadmap is
            clogged with plumbing.
            <br />
            <span className="text-[#000] font-bold">
              • Conversion Killer:
            </span>{' '}
            Users hit "wrong network" errors and abandon the cart.
            <br />
            <span className="text-[#000] font-bold">
              • Treasury Chaos:
            </span>{' '}
            Your finance team is stuck managing 50 different fragmented balances
            instead of one clean dollar rail.
          </p>
        </PayItem>
      </Container>
      <Container className="pt-0 h-auto md:h-[654px] text-left text-[#425466] text-[18px] mb-10 md:mb-0">
        <PayItem
          title="The Universal Settlement Standard."
          reverse
          imgSrc={Pay2}
        >
          <p>
            NuOrbit stops the madness. We give you{' '}
            <span className="text-[#000] font-bold">one single proof</span>{' '}
            format for every payment, no matter where it comes from.
            <br />{' '}
            <span className="text-[#000] font-bold">
              • Users pay from anywhere:
            </span>{' '}
            They use the wallets and chains they already love. <br />
            <span className="text-[#000] font-bold">
              • You see one stream:
            </span>{' '}
            NuOrbit normalizes the chaos into a standardized Settlement Proof.{' '}
            <br />
            <span className="text-[#000] font-bold">
              • Instant Finality:
            </span>{' '}
            We detect the payment, verify it, and (optionally) teleport the
            funds to your preferred chain instantly.
          </p>
          <p className="text-[#000] font-bold mt-3">
            Don't build for the chain. Build for the standard.
          </p>
        </PayItem>
      </Container>
      <Trapezium
        isParallel
        angle={86}
        className="w-full h-auto md:h-[950px] bg-[#FBFBFB]"
      >
        <Container className="flex flex-col justify-center items-center h-full">
          <p
            className={`${spacegrotesk.className} text-[48px] text-[#000] mb-20`}
          >
            What You Get
          </p>
          <div className="flex flex-col md:flex-row justify-between gap-10">
            {whatGets.map((t, i) => (
              <Motion
                motionProps={{
                  initial: { y: 200, opacity: 0 },
                  whileInView: { opacity: 1, y: 0 },
                  transition: {
                    type: 'spring',
                    stiffness: 100,
                    damping: 10,
                    mass: 0.5,
                    delay: 0.3 * i,
                  },
                }}
                key={i}
                className="flex-1 shrink-0"
              >
                <Image
                  src={t.icon}
                  alt=""
                  width={40}
                  height={40}
                  className="mb-6"
                />
                <p
                  className={`mb-2 ${spacegrotesk.className} text-[18px] font-bold`}
                >
                  {t.title}
                </p>
                <p className="text-[16px] text-[#425466]">
                  <HighlightText text={t.des} highlights={t.highlights} />
                </p>
              </Motion>
            ))}
          </div>
        </Container>
      </Trapezium>
      <Container className="pt-0 h-auto md:h-[560px] text-left text-[#425466] text-[18px] my-10 md:my-0">
        <p
          className={`${spacegrotesk.className} text-[48px] text-[#000] mb-20 text-center`}
        >
          Who Wins with NuOrbit?
        </p>
        <PayItem
          title="For Stablecoin Issuers Become the Default."
          reverse={false}
          imgSrc={Pay7}
        >
          <p>
            Don't let your stablecoin get trapped on one chain. Run issuance and
            redemption across the entire ecosystem under one proof-based view.
            Make your asset harder to displace.
          </p>
        </PayItem>
      </Container>
      <Container className="pt-0 h-auto md:h-[560px] text-left text-[#425466] text-[18px] flex items-center mb-10 md:mb-0">
        <PayItem
          title='For Wallets & PSPs The "Pay Anywhere" Superpower.'
          reverse
          imgSrc={Pay8}
        >
          <p>
            Give your merchants a checkout experience that just works. You
            become the rail that abstracts away the complexity, winning the
            volume from competitors who are still forcing users to bridge.
          </p>
        </PayItem>
      </Container>
      <div className="w-full bg-[#FBFBFB]">
        <Container className="h-auto md:h-[600px] flex items-center">
          <div className="flex items-center justify-between gap-20">
            <div className="w-full md:w-[740px]">
              <SecondTitle text="Don't Get Left Behind." className=" mb-4" />
              <p className="text-[18px] text-[#425466] mb-2">
                The market is moving to a Chain-Agnostic standard. If you keep
                wiring each chain manually, you are building "legacy tech" in
                real-time. You will lose the fastest-growing merchants to PSPs
                who moved to a shared settlement standard first.
              </p>
              <p className="text-[18px] text-[#425466] mb-2">
                <span className="text-[#000] font-bold">
                  NuOrbit is that standard.
                </span>{' '}
                Adopt it now, and every new chain becomes an opportunity, not a
                burden.
              </p>
              <Link href={'/contact'}>
                <div className="flex gap-5 mt-10">
                  <BlackBtn txt={'Schedule a Pilot'} />
                </div>
              </Link>
            </div>
          </div>
        </Container>
      </div>
    </div>
  )
}
