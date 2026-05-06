import { Metadata } from 'next'
import { Container } from '@/components/shared/container'
import Image from 'next/image'
import PhotoCarousel from '@/app/home/components/PhotoCarousel'
import { spacegrotesk } from '@/components/common/fonts'
import {
  MainTitle,
  Motion,
  Trapezium,
  SecondTitle,
  HighlightText,
} from '@/components/common'
import Stand1 from '@/public/assets/whyNudex/stand1.png'
import Stand2 from '@/public/assets/whyNudex/stand2.png'
import Stand3 from '@/public/assets/whyNudex/stand3.png'
import Stand4 from '@/public/assets/whyNudex/stand4.png'
import Impact from '@/public/assets/whyNudex/impact.png'
import Impact1 from '@/public/assets/whyNudex/impact1.png'
import Impact2 from '@/public/assets/whyNudex/impact2.png'
import Impact3 from '@/public/assets/whyNudex/impact3.png'
import Nuvo1 from '@/public/assets/whyNudex/nuvo1.png'
import Statement from '@/public/assets/whyNudex/statement.png'
import { MarketItem } from '@/components/common/highlightText/types'
import Team1 from '@/public/assets/home/team/1.png'
import Team2 from '@/public/assets/home/team/2.png'
import Team3 from '@/public/assets/home/team/3.png'
import Team4 from '@/public/assets/home/team/4.png'
import Team5 from '@/public/assets/home/team/5.png'
import Team6 from '@/public/assets/home/team/6.png'
import Team7 from '@/public/assets/home/team/7.png'
import Team8 from '@/public/assets/home/team/8.png'
import Team9 from '@/public/assets/home/team/9.png'
import Team10 from '@/public/assets/home/team/10.png'
import Team11 from '@/public/assets/home/team/11.png'
import Team12 from '@/public/assets/home/team/12.png'

export const metadata: Metadata = {
  title: 'NUVO | Why NUVO',
  description: 'Why NUVO',
}

export default function WhyNuvo() {
  const markets: MarketItem[] = [
    {
      icon: Impact1,
      title: 'For Payments:',
      des: 'We turn 50 fragmented chains into One Universal Rail. You integrate once; you accept payment from everywhere.',
      highlights: ['One Universal Rail.'],
    },
    {
      icon: Impact2,
      title: 'For Chains:',
      des: 'We solve the "Empty Ferrari" problem. We inject global liquidity into your high-performance ecosystem without forcing users to bridge away.',
    },
    {
      icon: Impact3,
      title: 'For Institutions:',
      des: 'We provide a Safe Harbor. You access DeFi yields and cross-chain utility without ever moving assets out of your qualified custody',
      highlights: ['Safe Harbor.'],
    },
  ]

  const teams1 = [
    {
      icon: Team1,
    },
    {
      icon: Team2,
    },
    {
      icon: Team3,
    },
    {
      icon: Team4,
    },
    {
      icon: Team5,
    },
    {
      icon: Team6,
    },
  ]

  const teams2 = [
    {
      icon: Team7,
    },
    {
      icon: Team8,
    },
    {
      icon: Team9,
    },
    {
      icon: Team10,
    },
    {
      icon: Team11,
    },
    {
      icon: Team12,
    },
  ]

  const stands = [
    {
      icon: Stand1,
      title: `Non-Custodial by Default (Integrity) We don't want your keys.`,
      content: `We believe in a world where you keep control. Unlike "black box" bridges that demand custody, NUVO is designed as a Client Legal Shield. We verify the truth; we don't hold the asset.`,
    },
    {
      icon: Stand2,
      title: 'Adaptive Finality (Efficiency) One size does not fit all.',
      content: `A $5 coffee and a $50M treasury swap shouldn't have the same wait time. Our Horizon engine dynamically calculates risk, giving retail users instant speed while giving institutions absolute certainty.`,
    },
    {
      icon: Stand3,
      title: 'Agent-First (Openness) Built for the Machine Economy.',
      content: `The next billion users won't be humans; they will be AI Agents. We are the first rail built on the x402 (Payment Required) standard, giving machines a native way to pay for the world's resources.`,
    },
    {
      icon: Stand4,
      title: 'Regulatory Armor (Compliance) Audit-ready, always.',
      content: `We don't "move fast and break things." We move fast and prove things. Every settlement generates a cryptographic receipt that satisfies the strictest auditors in the world.`,
    },
  ]

  const advisors = [
    {
      imgSrc: '/assets/whyNudex/advisor5.png',
      name: 'SSI MeetUp',
      desc: '',
    },
    {
      imgSrc: '/assets/whyNudex/advisor2.png',
      name: 'Andrew T. Albertson',
      desc: 'Fenwick & West LLP',
    },
    {
      imgSrc: '/assets/whyNudex/advisor3.png',
      name: 'Kevin Liu ',
      desc: 'Metis Cofounder,Goat Network Founder',
    },
    {
      imgSrc: '/assets/whyNudex/advisor4.png',
      name: 'Redouane Elkamhi',
      desc: 'Professor of Finance at the Rotman School of Management',
    },
    {
      imgSrc: '/assets/whyNudex/advisor1.png',
      name: 'Q',
      desc: 'Founder of Ticker Capital',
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
            className="absolute right-[5%] md:right-[-5%] top-5 md:top-[50%] translate-y-0 md:translate-y-[-50%]"
          >
            <Image src={Nuvo1} alt="" width={761} height={790} />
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
            <MainTitle text="The Standard for Economic Finality." />
            <p className="text-[#425466] w-full md:w-[700px]">
              <span className="text-[#000] font-bold">
                The era of fragmented liquidity is over.
              </span>{' '}
              We are not building another bridge. We are building the{' '}
              <span className="text-[#000] font-bold">
                Settlement Service Layer
              </span>{' '}
              that unifies the Internet of Value. For the first time, speed does
              not come at the cost of compliance.
            </p>
          </Motion>
        </Container>
      </div>
      <Trapezium
        isParallel
        angle={84}
        className="w-[90%] md:w-full mx-auto h-auto md:h-[1425px] bg-[#fff] md:bg-[#FBFBFB] flex flex-col justify-center text-[#000] gap-10 md:gap-30 mt-20 md:mt-0"
      >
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
          className="w-full md:w-[900px] text-[#425466] md:text-[#141414] text-[16px] md:text-[32px] self-end mr-0 md:mr-30"
        >
          <p
            className={`text-center md:text-left text-[18px] ${spacegrotesk.className} mb-4`}
          >

            
            WEB3’S SWIFT MOMENT.
          </p>
          <p className="indent-0 md:indent-[200px]">
            In 1973, SWIFT didn't move physical cash; it created a shared
            language that allowed the world's banks to trust each other.{' '}
            <span className="text-[#000] font-bold">
              NUVO is doing the same for the blockchain economy.
            </span>
            <br />
            We are moving from the "Fat Protocol" era—where value was trapped in
            silos like Ethereum or Solana—to the{' '}
            <span className="text-[#000] font-bold">Service Layer</span> era. In
            this new world, "Cross-Chain" is an obsolete term. There is only{' '}
            <span className="text-[#000] font-bold">Settlement.</span>
            Value should move as easily as data—orchestrated by a neutral,
            verifiable layer that connects every chain, every currency, and
            every economic actor.
          </p>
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
          className="w-full md:w-[900px] text-[#425466] md:text-[#141414] text-[16px] md:text-[32px] self-start ml-0 md:ml-30"
        >
          <p
            className={`text-center md:text-left text-[18px] ${spacegrotesk.className} mb-4`}
          >
            OUR MISSION: ELIMINATE THE LATENCY TAX.
          </p>
          <p className="indent-0 md:indent-[200px]">
            We exist to solve the{' '}
            <span className="text-[#000] font-bold">Liquidity Paradox:</span> We
            have built the world's fastest blockchains, yet moving capital
            between them still takes 20 minutes. This "Latency Tax" kills
            commerce, traps liquidity, and blocks institutional adoption.
            <br />
            <span className="text-[#000] font-bold">
              Our mission is to bring settlement time to zero.
            </span>{' '}
            By decoupling{' '}
            <span className="text-[#000] font-bold">Execution</span> (Mode 1)
            from <span className="text-[#000] font-bold">Verification</span>{' '}
            (Mode 2), we empower the world to transact at the speed of the
            internet—whether you are a high-frequency trader, a global bank, or
            an autonomous AI Agent.
          </p>
        </Motion>
      </Trapezium>
      <Container className="h-auto md:h-[950px]">
        <SecondTitle
          text="What NUVO Stands For"
          className="pt-20 md:pt-[236px] pb-10 md:pb-20"
        />
        <div className="flex flex-col md:flex-row items-center justify-center gap-5">
          {stands.map((t, i) => (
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
              className="border-[1px] border-[#E4E4E4] flex-1 p-4 md:p-8 h-[480px]"
            >
              <Image
                src={t.icon}
                alt=""
                width={48}
                height={48}
                className="mb-6 md:mb-10"
              />
              <p
                className={`text-[#000] text-[20px] font-[500] mb-4 ${spacegrotesk.className}`}
              >
                {t.title}
              </p>
              <p className={`text-[#425466] text-[16px]`}>{t.content}</p>
            </Motion>
          ))}
        </div>
      </Container>

      <Container className="h-auto md:h-[1200px]">
        <SecondTitle
          text="A Unified Economic Fabric"
          className="py-10 md:py-20"
        />
        <div className="flex flex-col md:flex-row justify-between items-center gap-5 md:gap-[115px] mt-0 md:mt-10">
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
                      delay: 0.3 * i,
                    },
                  }}
                  key={i}
                  className="flex gap-4 py-6 border-b-[1px] border-[#E4E4E4]"
                >
                  <div>
                    <div className="shrink-0 flex gap-5 items-start">
                      <Image src={t.icon} alt="" width={32} height={32} />
                      <div className="text-left">
                        <p
                          className={` ${spacegrotesk.className} text-[20px] leading-[30px] mb-2 font-bold`}
                        >
                          {t.title}
                        </p>
                        <p className="text-[#425466]">
                          <HighlightText
                            text={t.des}
                            highlights={t.highlights}
                          />
                        </p>
                      </div>
                    </div>
                  </div>
                </Motion>
              ))}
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
                delay: 0.3,
              },
            }}
            className="flex-[1] order-1 md:order-2"
          >
            <Image
              src={Impact}
              alt=""
              width={640}
              height={749}
              style={{
                width: '100%',
                height: 'auto',
              }}
            />
          </Motion>
        </div>
      </Container>

      <div className="w-full bg-[#fff] md:bg-[#F7F7F7] ">
        <SecondTitle
          text="The Post-Bridge Era Has Begun."
          className="py-10 md:py-20 block md:hidden text-center"
        />
        <Container className="h-[640px] flex flex-col-reverse md:flex-row items-center justify-between gap-5 md:gap-20 mb-20 md:mb-0">
          <Motion
            motionProps={{
              initial: { x: -200, opacity: 0 },
              whileInView: { opacity: 1, x: 0 },
              transition: {
                type: 'spring',
                stiffness: 100,
                damping: 10,
                mass: 0.5,
                delay: 0.3,
              },
            }}
            className="w-full md:w-[526px]"
          >
            {' '}
            <SecondTitle
              text="The Post-Bridge Era Has Begun."
              className="py-10 md:py-20 hidden md:block"
            />
            <p className="text-[18px] text-[#425466]">
              The infrastructure winners of the last cycle built "Pipes"
              (Connectivity). The winners of this cycle will build{' '}
              <span className="text-[#000] font-bold">
                "Logic" (Settlement).
              </span>{' '}
              <br />
              NUVO is that Logic Layer. We are the inevitability of a mature,
              frictionless, and automated global economy.{' '}
              <span className="text-[#000] font-bold">
                Don't build for the world that was. Build with NUVO for the
                world that is coming.
              </span>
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
                delay: 0.3,
              },
            }}
          >
            {' '}
            <Image src={Statement} alt="" width={480} height={480} />
          </Motion>
        </Container>
      </div>
      <div className="w-full h-auto md:h-[1070px] bg-[#fff]">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-30">
            <SecondTitle text="Advisors" className="text-[#fff]" />
            {advisors.map((t, i) => (
              <div
                key={i}
                className="rounded-[20px] border-[1px] border-[#282828] overflow-hidden pb-4"
              >
                <Motion
                  motionProps={{
                    whileHover: { scale: 1.15 },
                    transition: {
                      type: 'spring',
                      bounce: 5,
                      mass: 0.5,
                      damping: 10,
                    },
                  }}
                >
                  <Image
                    src={t.imgSrc}
                    alt="logo"
                    width={440}
                    height={440}
                    className="mb-4"
                    style={{
                      width: '100%',
                      height: 'auto',
                    }}
                  />
                </Motion>

                <div className="text-[16px] font-bold text-[#000] pl-5 mb-1">
                  {t.name}
                </div>
                <div className="text-[#9D9FA1] pl-5">{t.desc}</div>
              </div>
            ))}
          </div>
        </Container>
      </div>

      <div className="w-full h-auto md:h-[1106px] bg-[#fff]">
        <Container>
          <SecondTitle
            text="The Partners That Trust Nuvo"
            className=" pt-30 mb-5 text-[#000]"
          />
          <p className="text-[#425466] text-[18px] mb-1">
            Nuvo's team is built on experience, on the tangible results of
            pushing boundaries and building real solutions.
          </p>
          <p className="text-[#425466] text-[18px]">
            We’ve earned our stripes, and we’re primed to lead the next chapter
            of decentralized innovation.
          </p>
          <div className="grid grid-cols-3 md:grid-cols-5 gap-4 mt-14">
            {Array.from({ length: 29 }).map((item, i) => (
              <div key={i} className="relative overflow-hidden rounded-lg">
                <div className="h-[80px] md:h-[100px] px-2 relative bg-[#2B282C] flex items-center justify-center">
                  <Image
                    src={`/assets/whyNudex/img${i + 1}.png`}
                    alt={''}
                    width={100}
                    height={40}
                    style={{
                      width: 'auto',
                      height: 'auto',
                      maxHeight: '70%',
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Container>
      </div>

      <div className="w-full pt-20 pb-16 text-left bg-[#FBFBFB]">
        <Container>
          <SecondTitle text="Our Employees Come From" className="text-[#000]" />
          <p className="text-[#425466]">
            NUVO's team is built on experience, on the tangible results of
            pushing boundaries and building real solutions.
          </p>
          <p className="text-[#425466] mb-20">
            We’ve earned our stripes, and we’re primed to lead the next chapter
            of decentralized innovation.
          </p>
        </Container>

        <div>
          <div className="mb-8">
            <PhotoCarousel teams={teams1} direction="left" />
          </div>
          <div>
            <PhotoCarousel teams={teams2} direction="right" />
          </div>
        </div>
      </div>
    </div>
  )
}
