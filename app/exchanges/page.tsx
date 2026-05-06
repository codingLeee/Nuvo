import { Metadata } from 'next'
import { Container } from '@/components/shared/container'
import Image from 'next/image'
import { spacegrotesk } from '@/components/common/fonts'
import {
  MainTitle,
  BlackBtn,
  PayItem,
  SecondTitle,
  Motion,
} from '@/components/common'
import Exc1 from '@/public/assets/exc/exc1.png'
import Exc2 from '@/public/assets/exc/exc2.png'
import Exc3 from '@/public/assets/exc/exc3.png'
import Exc4 from '@/public/assets/exc/exc4.png'
import Exc5 from '@/public/assets/exc/exc5.png'
import Exc6 from '@/public/assets/exc/exc6.png'
import Exc7 from '@/public/assets/exc/exc7.png'
import Exc8 from '@/public/assets/exc/exc8.png'
import Exc9 from '@/public/assets/exc/exc9.png'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'NUVO | Exchanges & Trading Venues',
  description: 'Exchanges & Trading Venues',
}

export default function Exchanges() {
  const whatGets = [
    {
      icon: Exc4,
      title: 'Multi-chain deposits with one internal model',
      des: 'You can let users fund from several supported chains and assets while treating everything as one type of verified deposit in your systems',
    },
    {
      icon: Exc5,
      title: 'Cleaner asset inventory',
      des: 'You do not need to hold and manage every wrapped token that appears. You can focus your treasury on a smaller set of base assets while still accepting more kinds of inflows.',
    },
    {
      icon: Exc6,
      title: 'Better stories for risk and compliance',
      des: 'Every credited deposit and every funding movement has a proof attached. You can show how collateral and balances are backed without exposing internal ledgers.NuOrbit lets you expand your funding surface without turning every new network into core technical and regulatory risk inside your venue.',
    },
  ]
  return (
    <div className="bg-[#fff] text-[#000]">
      <div className="w-full relative">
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
          className="absolute left-[5%] md:left-0 top-5 md:top-[50%] translate-y-0 md:translate-y-[-50%]"
        >
          <Image src={Exc1} alt="" width={600} height={533} />
        </Motion>
        <Container className="relative pt-0 h-auto md:h-[776px] text-[16px] md:text-[20px] text-left text-[#000] flex flex-col justify-center">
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
            className=" w-full md:w-[600px] ml-auto"
          >
            <MainTitle text="Accept Funding From Many Chains Without Importing Their Chaos." />
            <p className="text-[20px] text-[#425466] w-full md:w-[700px] mb-2">
              Traders want to fund from wherever they already hold stablecoins.
              You want that volume and collateral, not every bridge risk and
              operational edge case that comes with it. NuOrbit lets you treat
              stablecoin deposits from many chains as one clean settlement
              primitive.
            </p>
          </Motion>
        </Container>
      </div>
      <Container className="pt-0 h-auto md:h-[513px] text-left text-[#425466] text-[18px] flex items-center my-10 md:my-0">
        <PayItem
          title="The Multi-Chain Reality For Venues"
          reverse={true}
          haveGradient={false}
          imgSrc={Exc2}
        >
          <p>
            Offering deposits and withdrawals on more networks sounds like
            growth. In practice it often means more wrapped versions of the same
            asset to track, more one-off integrations to build and maintain,
            more ways deposits and claims can drift out of sync, and tougher
            conversations with compliance and regulators.
          </p>
        </PayItem>
      </Container>
      <Container className="pt-0 h-auto md:h-[490px] text-left text-[#425466] text-[18px] flex items-center mb-10 md:mb-0">
        <PayItem
          title="What NuOrbit Changes"
          reverse={false}
          haveGradient={false}
          imgSrc={Exc3}
        >
          <p>
            NuOrbit turns stablecoin funding events on users’ home chains into
            settlement proofs your venue can rely on. A user funds or locks
            stablecoins on a supported chain. NuOrbit watches that chain and
            generates a proof when the event is final. Your venue consumes the
            proof and credits the user inside your own ledger or risk engine.
            You still decide what assets you accept, how you manage exposure,
            and how you handle withdrawals and netting — NuOrbit simply gives
            you a safe and consistent way to acknowledge that the money is real.
          </p>
        </PayItem>
      </Container>
      <Container className="h-auto md:h-[760px] flex items-center mb-10 md:mb-0">
        <div>
          <SecondTitle text="What You Get" className="mb-5 md:mb-20" />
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
                <div
                  className="w-full h-full"
                  style={{
                    boxShadow:
                      '0px 30px 45px -30px #32325D40,0px 18px 36px -18px #0000001A',
                  }}
                >
                  <Image
                    src={t.icon}
                    alt=""
                    width={280}
                    height={220}
                    className="w-full h-auto"
                  />
                  <p
                    className={`mb-2 mt-10 ${spacegrotesk.className} text-[20px] font-bold px-8`}
                  >
                    {t.title}
                  </p>
                  <p className="text-[16px] text-[#425466] px-8 pb-8">
                    {t.des}
                  </p>
                </div>
              </Motion>
            ))}
          </div>
        </div>
      </Container>
      <Container className="pt-0 h-auto md:h-[688px] text-left text-[#425466] text-[18px] flex items-center mb-10 md:mb-0">
        <div>
          <SecondTitle text="Concrete Plays" className="mb-10 md:mb-20" />
          <PayItem
            haveLine
            title="Fund From Anywhere While Your Core Stays Simple"
            reverse={true}
            haveGradient={false}
            gradient={'row'}
            imgSrc={Exc7}
          >
            <p>
              Users top up from a variety of chains and stablecoins.
              <br />
              NuOrbit proofs attest to those inflows.
              <br />
              Your venue records a single consistent balance per user driven by
              those proofs.
            </p>
          </PayItem>
        </div>
      </Container>
      <Container className="pt-0 h-auto md:h-[560px] text-left text-[#425466] text-[18px] flex items-center mb-10 md:mb-0">
        <PayItem
          haveLine
          title="Offer Cross-network Collateral Without Bridges"
          reverse={true}
          haveGradient={false}
          gradient={'row'}
          imgSrc={Exc8}
        >
          <p>
            Users keep assets where they are comfortable.
            <br />
            You allow them to post that value as collateral by accepting NuOrbit
            proofs of locked funds.
            <br />
            You structure your own hedging and exposure without relying on risky
            bridge infrastructure.
          </p>
        </PayItem>
      </Container>
      <Container className="pt-0 h-auto md:h-[688px] text-left text-[#425466] text-[18px] flex items-center mb-10 md:mb-0">
        <PayItem
          haveLine
          title="Participate In shared Liquidity And Settlement Fabrics"
          reverse={true}
          haveGradient={false}
          gradient={'row'}
          imgSrc={Exc9}
        >
          <p>
            If you operate or connect to multiple venues, you can use NuOrbit
            proofs as the common reference for who has what funding where.
            <br />
            Treasury and risk teams see one settlement trail even as order flow
            and execution span several environments.
          </p>
        </PayItem>
      </Container>

      <div className="w-full bg-[#FBFBFB]">
        <Container className="h-auto md:h-[638px] flex items-center">
          <div className="flex items-center justify-between gap-20">
            <div className="w-full md:w-[740px]">
              <SecondTitle text="Why Move Now" className="mb-4" />
              <p className="text-[18px] text-[#425466] mb-2">
                Traders are already wary of fragile bridging paths.Institutions
                are already asking exactly where collateral lives.
              </p>
              <p className="text-[18px] text-[#425466] mb-2">
                As more serious traders and regulated funds avoid venues that
                depend on opaque bridge flows, “multi-chain” without a
                proof-backed story will stop being an advantage and start being
                a red flag. Venues that can accept funding from many chains and
                still show a clean, proof-backed story of balances will be the
                natural home for that flow.
              </p>
              <p className="text-[18px] text-[#425466] mb-2">
                <span className="font-bold text-[#000]">NuOrbit</span> lets you
                be that venue without tearing apart the engine and risk systems
                that already work.
              </p>
              <div className="flex gap-5 mt-10">
                <Link href={'/contact'}>
                  <BlackBtn txt={'Start a NuOrbit integration discussion'} />
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </div>
    </div>
  )
}
