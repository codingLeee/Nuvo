import { Metadata } from 'next'
import { Container } from '@/components/shared/container'
import Image from 'next/image'
import { spacegrotesk } from '@/components/common/fonts'
import {
  MainTitle,
  BlackBtn,
  SecondTitle,
  PayItem,
  Motion,
} from '@/components/common'
import Vision from '@/public/assets/home/vision.png'
import Chain1 from '@/public/assets/chains/chain1.png'
import Chain2 from '@/public/assets/chains/chain2.png'
import Chain3 from '@/public/assets/chains/chain3.png'
import Chain4 from '@/public/assets/chains/chain4.png'
import Chain5 from '@/public/assets/chains/chain5.png'
import Chain6 from '@/public/assets/chains/chain6.png'
import Chain7 from '@/public/assets/chains/chain7.png'
import Chain8 from '@/public/assets/chains/chain8.png'
import Chain9 from '@/public/assets/chains/chain9.png'
import Arrow from '@/public/assets/home/arrow.png'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'NUVO | Chains & Ecosystems',
  description: 'Chains & Ecosystems',
}

export default function Chains() {
  const whatGets = [
    {
      icon: Chain3,
      title: 'Your Stablecoin as Default Funding Currency',
      des: 'Protocols on other chains can accept your native coin as collateral without wrapping it. You become the "Base Currency" for the ecosystem.',
    },
    {
      icon: Chain4,
      title: 'TVL That Actually Matters',
      des: 'Your TVL stops being a vanity metric and becomes real, productive collateral powering trades across the industry.',
    },
    {
      icon: Chain5,
      title: 'A New BD Story for External Apps',
      des: `Tell game developers and DeFi protocols: "You don't need to redeploy to my chain. Just accept my users' funding proofs." It’s a stronger pitch than asking them to migrate.`,
    },
  ]
  return (
    <div className="bg-[#fff] text-[#000]">
      <div className="w-full">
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
            className="absolute right-[5%] md:right-[-100px] top-5 md:top-[50%] translate-y-0 md:translate-y-[-50%]"
          >
            <Image src={Chain9} alt="" width={900} height={776} />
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
            className="relative w-full md:w-[800px] mt-[-120px] md:mt-0"
          >
            <MainTitle text="Make Your Stablecoin the Universal Gas." />

            <p className="text-[20px] text-[#425466] w-full md:w-[700px]">
              <span className="text-[#000] font-bold">
                Fund locally. Execute globally.
              </span>{' '}
              Your users shouldn't have to leave your ecosystem to access the
              world. NuOrbit allows assets on your chain to power applications
              on any other network—keeping your TVL, fees, and user loyalty
              exactly where they belong:{' '}
              <span className="text-[#000] font-bold">On your ledger.</span>
            </p>
            <div className="mt-6 md:mt-10">
              <Link href={'/contact'}>
                <div className="flex items-center gap-2 cursor-pointer">
                  <p className=" text-[#425466]">{`Partner with NUVO`}</p>
                  <Image src={Arrow} alt="" width={16} height={16} />
                </div>
              </Link>
            </div>
          </Motion>
        </Container>
      </div>
      <Container className="pt-0 h-auto md:h-[480px] text-left text-[#425466] text-[18px] flex items-center my-10 md:my-0">
        <PayItem
          title='The "Empty Ferrari" Problem.'
          reverse={true}
          haveGradient={false}
          imgSrc={Chain1}
        >
          <p>
            You built a high-performance chain, but liquidity is bleeding out.
            <br />
            <span className="text-[#000] font-bold">
              • The Bridge Drain:
            </span>{' '}
            Users bridge assets away to trade elsewhere, and that value never
            comes back.
            <br />
            <span className="text-[#000] font-bold">
              • The Wrapper Trap:
            </span>{' '}
            Your native stablecoin gets wrapped into a "synthetic" version on
            another chain, meaning you lose the branding and the utility.
            <br />
            <span className="text-[#000] font-bold">
              {' '}
              • The Ghost Town:
            </span>{' '}
            You subsidize liquidity programs, but the users leave the moment the
            incentives dry up.
          </p>
        </PayItem>
      </Container>
      <Container className="pt-0 h-auto md:h-[480px] text-left text-[#425466] text-[18px] flex items-center mb-10 md:mb-0">
        <PayItem
          title="Liquidity Injection, Not Extraction."
          reverse={false}
          haveGradient={false}
          imgSrc={Chain2}
        >
          <p>
            NuOrbit inverts the model. Instead of moving assets away, we let you
            export the utility while keeping the asset.
            <br />
            <span className="text-[#000] font-bold">• Fund Here:</span> User
            locks stablecoins on your chain.
            <br />
            <span className="text-[#000] font-bold">• Play There:</span> NuOrbit
            generates a Settlement Proof that external apps accept as payment or
            collateral.
            <br />
            <span className="text-[#000] font-bold">• Result:</span> The user
            gets access to the world, but the TVL stays on your books.
          </p>
        </PayItem>
      </Container>
      <Container className="h-auto md:h-[1000px] flex items-center mb-10 md:mb-0">
        <div>
          <SecondTitle text="What You Get" className="mb-6 md:mb-20" />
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
                className="flex-1 shrink-0 border-[1px] border-[#E4E4E4] p-5 md:p-8"
              >
                <Image
                  src={t.icon}
                  alt=""
                  width={120}
                  height={120}
                  className="mb-8 md:mb-14"
                />
                <p
                  className={`mb-2 ${spacegrotesk.className} text-[20px] font-bold`}
                >
                  {t.title}
                </p>
                <p className="text-[16px] text-[#425466]">{t.des}</p>
              </Motion>
            ))}
          </div>
        </div>
      </Container>
      <Container className="pt-0 h-auto md:h-[688px] text-left text-[#425466] text-[18px] flex items-center my-10 md:my-0">
        <div>
          <SecondTitle
            text="Concrete Plays for Growth."
            className="mb-6 md:mb-20"
          />
          <PayItem
            title="Funding Positions Elsewhere"
            reverse={true}
            imgSrc={Chain6}
          >
            <p>
              Users hold stablecoins on your chain. NuOrbit proves the balance.
              Perp DEXs on Arbitrum or Solana accept that proof as margin. Your
              chain becomes the bank.
            </p>
          </PayItem>
        </div>
      </Container>
      <Container className="pt-0 h-auto md:h-[560px] text-left text-[#425466] text-[18px] flex items-center mb-10 md:mb-0">
        <PayItem
          title="Pay With Your Stablecoin on External Services"
          reverse={true}
          imgSrc={Chain7}
        >
          <p>
            A game on another network wants your users. Instead of bridging,
            users pay on your chain, and NuOrbit unlocks the game item
            instantly.
          </p>
        </PayItem>
      </Container>
      <Container className="pt-0 h-auto md:h-[688px] text-left text-[#425466] text-[18px] flex items-center mb-10 md:mb-0">
        <PayItem
          title="Recurring Flows That Start From You"
          reverse={true}
          imgSrc={Chain8}
        >
          <p>
            Power SaaS and streaming payments that originate from your ledger.
            Your chain becomes the default billing engine for the Web3 economy.
          </p>
        </PayItem>
      </Container>

      <div className="w-full bg-[#FBFBFB]">
        <Container className="h-auto md:h-[638px] flex items-center">
          <div className="flex items-center justify-between gap-20">
            <div className="w-full md:w-[740px]">
              <SecondTitle
                text={`Avoid the "Ghost Chain" Fate.`}
                className=" mb-4"
              />
              <p className="text-[18px] text-[#425466] mb-2">
                In the battle for liquidity, the winner isn't the one with the
                best tech—it's the one that becomes the{' '}
                <span className="text-[#000] font-bold">Default Path.</span>{' '}
                Users flow to the path of least resistance. The first chain to
                offer instant, bridge-free funding will capture the market's
                volume and build a gravitational pull that is incredibly
                difficult to displace.{' '}
                <span className="text-[#000] font-bold">
                  Liquidity has gravity.
                </span>{' '}
                Don't let a competitor build that density first. Secure your
                position as the{' '}
                <span className="text-[#000] font-bold">Hub</span> now, or spend
                the next cycle trying to catch up to their momentum.
              </p>
              <div className="flex gap-5 mt-10">
                <Link href={'/contact'}>
                  <BlackBtn txt={'Partner with NUVO'} />
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </div>
    </div>
  )
}
