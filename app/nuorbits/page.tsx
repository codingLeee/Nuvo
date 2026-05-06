import { Metadata } from 'next'
import { Container } from '@/components/shared/container'
import Image from 'next/image'
import { spacegrotesk } from '@/components/common/fonts'
import Arrow from '@/public/assets/home/arrow.png'
import Exists from '@/public/assets/nuorbit/exists.png'
import Exists2 from '@/public/assets/nuorbit/exists2.png'
import Get1 from '@/public/assets/nuorbit/get1.png'
import Get2 from '@/public/assets/nuorbit/get2.png'
import Get3 from '@/public/assets/nuorbit/get3.png'
import Get4 from '@/public/assets/nuorbit/get4.png'
import Get5 from '@/public/assets/nuorbit/get5.png'
import Get6 from '@/public/assets/nuorbit/get6.png'
import GetInfo from '@/public/assets/nuorbit/getInfo.png'
import GetInfoMobile from '@/public/assets/nuorbit/getInfoMobile.png'

import GetInfo2 from '@/public/assets/nuorbit/getInfo2.png'
import GetInfo2Mobile from '@/public/assets/nuorbit/getInfo2Mobile.png'

import Nu1 from '@/public/assets/nuorbit/nu1.png'
import Nu1Mobile from '@/public/assets/nuorbit/nu1Mobile.png'
import {
  MainTitle,
  BlackBtn,
  Trapezium,
  SecondTitle,
  Motion,
} from '@/components/common'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'NUVO | Nuorbits',
  description: 'Nuorbits',
}

const Stack = ({
  text,
  number,
  className,
}: {
  text: string
  number: string
  className?: string
}) => {
  return (
    <div
      className={`${className} w-full h-auto md:h-15 border-[2px] border-[#000] flex items-center gap-2 pl-5 py-2 md:py-0`}
    >
      <div className="mt-[-14px] text-[#14141480] text-[12px]">{number}/</div>
      <div className="text-[16px] md:text-[20px]">{text}</div>
    </div>
  )
}

export default function Nuorbits() {
  const nuorbitGets = [
    {
      icon: Get1,
      title: 'One Rail, Every Chain',
      des: 'Handle stablecoin flows across multiple networks through a single API. New chains plug into the same rail instead of spawning a new integration project.',
    },
    {
      icon: Get2,
      title: 'Native Assets, No Wrappers',
      des: "User assets remain on the chains and with the custodians that already hold them. We don't wrap tokens; we simply verify that the value moved.",
    },
    {
      icon: Get3,
      title: 'Settlement-Grade Visibility',
      des: 'Turn raw blockchain data into structured, audit-ready proofs. Feed them directly into your ERP or risk system for a "Single Source of Truth."',
    },
    {
      icon: Get4,
      title: 'Zero Operational Drag',
      des: 'Eliminate custom polling scripts and manual checks. One proof format replaces fifty bespoke workflows.',
    },
    {
      icon: Get5,
      title: 'Infinite Scalability',
      des: 'Add new chains, issuers, and products without linear growth in complexity. Your infrastructure stays lean while your reach expands.',
    },
    {
      icon: Get6,
      title: 'Stablecoin Fusion',
      des: 'Treat multiple trusted stablecoins (USDC, USDT, etc.) as a single "USD Rail." Users pay with many assets; your treasury sees one unified balance.',
    },
  ]

  return (
    <div className="bg-[#fff] text-[#000]">
      <div className="w-full relative">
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
          className="absolute right-0 top-[50%] translate-y-[-50%] hidden md:block"
        >
          <Image src={Nu1} alt="" width={460} height={600} />
        </Motion>

        <Image
          src={Nu1Mobile}
          alt=""
          width={460}
          height={600}
          className="absolute left-[5%] w-[90%] top-3 block md:hidden z-0"
        />
        <Container className="pt-0 h-auto md:h-[776px] text-[16px] md:text-[20px] text-left text-[#000] flex flex-col justify-center">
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
            className="w-full md:w-[840px]"
          >
            <MainTitle text="One Rail. Infinite Settlement." />
            <p className="text-[20px] text-[#425466] w-full md:w-[700px] mb-2">
              <span className="text-[#000] font-bold">
                Connectivity is just the beginning. Settlement requires logic.
              </span>
              Every new chain and stablecoin adds friction. NuOrbit transforms
              this chaos into a single, programmable rail. Integrate once, and
              instantly accept stablecoins from any network through one
              intelligent service layer.
            </p>
            <p className="text-[20px] text-[#425466] w-full md:w-[700px]">
              Under the hood, NuOrbit doesn't just pass messages; it{' '}
              <span className="text-[#000] font-bold">orchestrates truth.</span>{' '}
              We observe stablecoin payments, convert them into "Economic
              Finality," and instantly execute the settlement you need—whether
              that means{' '}
              <span className="text-[#000] font-bold">
                teleporting liquidity
              </span>{' '}
              (Nuvo Settlement) or{' '}
              <span className="text-[#000] font-bold">verifying the data</span>{' '}
              (Nuvo Verify). You keep your custody and risk engine; we eliminate
              the latency tax.
            </p>
            <div className="flex flex-col md:flex-row gap-5 mt-6 items-start md:items-center">
              <Link
                href={'https://galacticpools.io/nuorbit-demo'}
                target={'_blank'}
              >
                <BlackBtn txt={'See How It Works'} />
              </Link>
              <Link href={'/contact'}>
                <div className="flex items-center gap-2 cursor-pointer">
                  <p className=" text-[#425466]">{`Talk to Business Development`}</p>
                  <Image src={Arrow} alt="" width={16} height={16} />
                </div>
              </Link>
            </div>
          </Motion>
        </Container>
      </div>
      <Trapezium
        isParallel
        angle={86}
        className="w-full h-auto md:h-[1680px] bg-[#fff] md:bg-[#FBFBFB] text-[#000]"
      >
        <Container>
          <SecondTitle
            text="Why NuOrbit Exists"
            className="block md:hidden pt-12"
          />
          <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-5 md:gap-20 h-auto md:h-[840px]">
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
              <SecondTitle
                text="Why NuOrbit Exists"
                className="mb-4 hidden md:block"
              />
              <p className="text-[18px] text-[#425466] mb-2">
                <span className="text-[#000] font-bold">
                  Your capital is trapped in the slow lane.
                </span>
                <br />
                <span className="text-[#000] font-bold">
                  • Fragmentation:
                </span>{' '}
                Each chain requires a bespoke integration, splitting your
                treasury into fifty different wallets.
                <br />
                <span className="text-[#000] font-bold">
                  • The Latency Tax:
                </span>{' '}
                High-performance chains are throttled by slow bridges. Money
                appears to move faster on a dashboard than it does in your
                actual accounts.
                <br />
                <span className="text-[#000] font-bold">
                  • Operational Drag:
                </span>{' '}
                Teams are stuck gluing together ad-hoc APIs just to confirm a
                payment.
              </p>
              <p className="text-[18px] text-[#425466] mb-2">
                NuOrbit lets you treat the entire multi-chain ecosystem as{' '}
                <span className="text-[#000] font-bold">
                  one unified clearing
                </span>{' '}
                network. Instead of wiring directly into every chain, you
                connect to a shared{' '}
                <span className="text-[#000] font-bold">
                  Settlement Service
                </span>{' '}
                Layer that orchestrates value and truth wherever you need them.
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
              <Image src={Exists} alt="" width={440} height={480} />
            </Motion>
          </div>
        </Container>
        <Container>
          <SecondTitle
            text="The State-Aware Financial Engine."
            className="block md:hidden pt-12 mb-10"
          />
          <div className="flex flex-col md:flex-row items-center justify-between gap-10 md:gap-20 h-auto md:h-[640px]">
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
              <Image src={Exists2} alt="" width={480} height={272} />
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
              className="w-full md:w-[526px]"
            >
              <SecondTitle
                text="What NuOrbit Is"
                className="hidden md:block mb-4"
              />
              <p className="text-[18px] text-[#425466] mb-2">
                NuOrbit is not a passive bridge; it is an active{' '}
                <span className="text-[#000] font-bold">
                  Settlement Intelligence.
                </span>
              </p>
              <p className="text-[18px] text-[#425466] mb-2">
                When a payment finalizes on any ledger, NuOrbit normalizes it
                into a standardized{' '}
                <span className="text-[#000] font-bold">"Proof of Truth."</span>{' '}
                Partners consume this proof to trigger two powerful outcomes:{' '}
                <br />
                <span className="text-[#000] font-bold">
                  1. Teleport Liquidity:
                </span>{' '}
                We use our own pools to fund your app instantly on the
                destination chain (Nuvo Settlement). <br />
                <span className="text-[#000] font-bold">
                  2. Verify Data:
                </span>{' '}
                We deliver a clean "Payment Confirmed" signal for assets you
                already hold (Nuvo Verify).
              </p>
              <p className="text-[18px] text-[#425466] mb-2">
                In both cases,{' '}
                <span className="text-[#000] font-bold">
                  user and client assets stay with the custodians you trust.
                </span>{' '}
                No public bridge risk. No wrapped token fragmentation. Just
                settlement.
              </p>
              <p className="text-[18px] text-[#425466]">
                <span className="text-[#000] font-bold">
                  You consume NuOrbit as a Service.
                </span>{' '}
                We are the "Intel Inside" for value transfer—a neutral layer
                that powers the next generation of financial applications and
                the emerging{' '}
                <span className="text-[#000] font-bold">Machine Economy</span>{' '}
                (x402).
              </p>
            </Motion>
          </div>
        </Container>
      </Trapezium>
      <Container className="pt-0 h-auto md:h-[1300px] text-center text-[#425466] text-[20px]">
        <SecondTitle
          text="What You Get With NuOrbit"
          className="mb-5 md:mb-20 pt-12 md:pt-[150px] text-left md:text-center"
        />
        <div className="grid grid-cols-1 md:grid-cols-3">
          {nuorbitGets.map((item, i) => (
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
              className={` px-5 border-none ${i !== 2 && i !== 5 ? 'md:border-r-[1px]' : ''} ${i < 3 ? 'md:border-b-[1px]' : ''}  border-[#EEEEEE] pb-5`}
            >
              <div className="h-[120px] flex justify-center mb-5 mt-2">
                <Image
                  src={item.icon}
                  alt=""
                  width={120}
                  height={272}
                  className="h-auto"
                />
              </div>
              <p
                className={`text-[#000] text-[18px] mb-2 font-bold ${spacegrotesk.className}`}
              >
                {item.title}
              </p>
              <p className="text-[16px] text-[#425466]">{item.des}</p>
            </Motion>
          ))}
        </div>
      </Container>
      <Container className="pt-0 h-auto md:h-[1200px] text-left text-[#425466] text-[18px]">
        <SecondTitle
          text="Built On NuOrbit"
          className="text-left md:text-center mb-5 pt-12 md:pt-20"
        />
        <p className="w-full md:w-[740px] mx-auto text-left md:text-center mb-12 md:mb-20">
          Two Products. One Rail.
        </p>
        <p
          className={`text-[#101438] text-[32px] mb-4 ${spacegrotesk.className}`}
        >
          Nuvo Settlement
        </p>
        <p className="mb-2">
          <span className="text-[#000] font-bold">
            The "Teleport" Experience. For High-Frequency Apps & DeFi.
          </span>{' '}
          Users pay on a source chain, and your app receives funds instantly on
          the destination chain.
        </p>
        <p className="mb-2">
          <span className="text-[#000] font-bold">How it works:</span> NuOrbit
          proves the payment and uses its own liquidity pools to{' '}
          <span className="text-[#000] font-bold">teleport funds</span> to your
          contract. Your risk engine sees a normal deposit; the bridge
          complexity remains invisible.
        </p>
        <p>
          <span className="text-[#000] font-bold">Use this for:</span>
          <br />{' '}
          <span className="text-[#000] font-bold">
            • Payment Networks:
          </span>{' '}
          Accept any stablecoin, settle in your preferred asset.
          <br />{' '}
          <span className="text-[#000] font-bold">
            • Chains & Ecosystems:
          </span>{' '}
          Let users fund activity on your chain using assets from anywhere.
          <br />{' '}
          <span className="text-[#000] font-bold">
            • Unified Treasury:
          </span>{' '}
          Power positions in one venue using deposits from another, instantly.
        </p>
        <Image
          src={GetInfo}
          alt=""
          width={1200}
          height={400}
          className="mx-auto hidden md:block"
        />
        <Image
          src={GetInfoMobile}
          alt=""
          width={1200}
          height={400}
          className="mx-auto block md:hidden"
        />
      </Container>

      <Container className="pt-0 h-auto md:h-[1266px] text-left text-[#425466] text-[18px]">
        <SecondTitle
          text="Nuvo Verify"
          className="pt-12 md:pt-20 mb-5 md:mb-4"
        />
        <p className="text-[#000] font-bold mb-2">
          Verification-as-a-Service. For Institutions & Compliance.
        </p>

        <p className=" mb-2">
          <span className="text-[#000] font-bold">How it works:</span> Users pay
          directly to your existing wallet. NuOrbit watches the chain and
          generates a Universal Receipt—a standardized, signed proof of payment.
        </p>
        <p className=" mb-2">
          <span className="text-[#000] font-bold">The Value:</span> You keep
          full custody. NuOrbit never touches the asset. We just provide the
          clean, verifiable "Paid" signal that unlocks your internal logic or
          updates your ledger.
        </p>
        <p className=" mb-2">
          <span className="text-[#000] font-bold">Use this for:</span>
          <br />{' '}
          <span className="text-[#000] font-bold">
            Institutional DeFi:
          </span>{' '}
          Interact with protocols without moving assets out of qualified
          custody. <br />
          <span className="text-[#000] font-bold">
            Prediction Markets:
          </span>{' '}
          Allow users to bet from any chain while keeping your compliance layer
          intact.
        </p>
        <Image
          src={GetInfo2}
          alt=""
          width={1200}
          height={600}
          className="mx-auto hidden md:block"
        />
        <Image
          src={GetInfo2Mobile}
          alt=""
          width={1200}
          height={600}
          className="mx-auto block md:hidden"
        />
      </Container>

      <Container className="pt-0 h-[1054px] text-left text-[#000] text-[20px]">
        <SecondTitle
          text="How NuOrbit Fits Into Your Stack"
          className="pt-12 md:pt-20 mb-5 md:mb-10"
        />
        <p
          className={`text-[#000] text-[18px] md:text-[24px] mb-5 ${spacegrotesk.className}`}
        >
          Your Stack. Supercharged.
          <br />
          NuOrbit is designed to be the logic layer, not the legacy replacement.
        </p>
        <p className="mb-3">You:</p>
        <Stack
          className="mb-4"
          number={'01'}
          text={'Define which chains and assets you want to accept.'}
        />

        <Stack
          className="mb-4"
          number={'02'}
          text={'Integrate the Nuvo Link SDK where you handle deposits.'}
        />
        <Stack
          className="mb-8"
          number={'03'}
          text={'Consume Settlement Proofs to trigger your internal logic.'}
        />
        <p className="mb-3">NuOrbit works alongside:</p>
        <Stack
          className="mb-4"
          number={'01'}
          text={'Your existing Node Providers.'}
        />

        <Stack
          className="mb-4"
          number={'02'}
          text={'Your current Payment Rails.'}
        />
        <Stack
          className="mb-8"
          number={'03'}
          text={'Your existing Custody & Risk setups.'}
        />
        <p className="mb-4 text-[16px] md:text-[20px]">
          You keep your architecture.
        </p>
        <p className="mb-4 text-[16px] md:text-[20px]">
          We give it global reach.
        </p>
        <div className="flex flex-col md:flex-row gap-5 mt-10 items-start md:items-center">
          <Link
            href={'https://galacticpools.io/nuorbit-demo'}
            target={'_blank'}
          >
            <BlackBtn txt={'See How It Works'} />
          </Link>
          <Link href={'/contact'}>
            <div className="flex items-center gap-2 cursor-pointer">
              <p className=" text-[#425466]">{`Talk to Business Development`}</p>
              <Image src={Arrow} alt="" width={16} height={16} />
            </div>
          </Link>
        </div>
      </Container>
      <div className="w-full bg-[#FBFBFB]">
        <Container className="pt-0 h-auto md:h-[530px] text-left text-[#425466] text-[20px]">
          <div className=" w-full md:w-[700px]">
            <p
              className={`text-[#101438] text-[48px] pt-30 mb-5 ${spacegrotesk.className}`}
            >
              Built for the Next Cycle.
            </p>
            <p>
              NuOrbit is live. The rail is stable. The{' '}
              <span className="text-[#000] font-bold">
                Settlement Service Layer
              </span>{' '}
              is open for business. Each new integration extends the same rail
              instead of creating another one-off connection. Your investment
              compounds rather than fragments.
            </p>
            <div className="flex gap-5 mt-10">
              <Link href={'/contact'}>
                <BlackBtn txt={'Start Integrating NuOrbit'} />
              </Link>
            </div>
          </div>
        </Container>
      </div>
    </div>
  )
}
