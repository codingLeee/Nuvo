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
import { ReactNode } from 'react'
import Arrow from '@/public/assets/home/arrow.png'
import Ins1 from '@/public/assets/ins/ins1.png'
import Ins2 from '@/public/assets/ins/ins2.png'
import Ins3 from '@/public/assets/ins/ins3.png'
import Ins4 from '@/public/assets/ins/ins4.png'
import Ins5 from '@/public/assets/ins/ins5.png'
import Ins6 from '@/public/assets/ins/ins6.png'
import Ins7 from '@/public/assets/ins/ins7.png'
import Ins8 from '@/public/assets/ins/ins8.png'
import Ins9 from '@/public/assets/ins/ins9.png'
import Ins10 from '@/public/assets/ins/ins10.png'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'NUVO | Institutions & Custodians',
  description: 'Institutions & Custodians',
}

export default function Institutions() {
  const whatGets = [
    {
      icon: Ins5,
      title: 'Clear Asset Location',
      des: `Never wonder "where" the asset is. It's in your vault. What moves is the proof, not the token.`,
    },
    {
      icon: Ins6,
      title: 'Audit-Ready Records',
      des: 'Stop taking screenshots of block explorers. NuOrbit provides structured, signed records for every transaction, ready for your auditors and regulators.',
    },
    {
      icon: Ins7,
      title: 'Operational Leverage',
      des: 'Compress settlement cycles from T+2 days to T+2 seconds. No opaque bridges. No counterparty risk. Just instant verification.',
    },
  ]
  return (
    <div className="bg-[#fff] text-[#000]">
      <div className="w-full ">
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
            className="absolute right-[5%] md:right-0 top-5 md:top-[50%] translate-y-0 md:translate-y-[-50%]"
          >
            {' '}
            <Image src={Ins1} alt="" width={800} height={600} />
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
            <MainTitle text="Global Reach. Zero Custody Risk." />
            <p className="text-[20px] text-[#425466] w-full md:w-[700px]">
              <span className="text-[#000] font-bold">
                The "Black Box" Era is over.
              </span>{' '}
              Access DeFi yields and cross-chain liquidity without ever moving
              your assets into a risky bridge contract. NuOrbit acts as your{' '}
              <span className="text-[#000] font-bold">
                Regulatory Safe Harbor
              </span>
              , verifying settlement while your assets stay safe in cold
              storage.
            </p>
            <div className="mt-6 md:mt-10">
              <Link href={'/contact'}>
                <div className="flex items-center gap-2 cursor-pointer">
                  <p className=" text-[#425466]">{`Explore Institutional Pilot`}</p>
                  <Image src={Arrow} alt="" width={16} height={16} />
                </div>
              </Link>
            </div>
          </Motion>
        </Container>
      </div>

      <Container className="pt-0 h-auto md:h-[480px] text-left text-[#425466] text-[18px] flex items-center my-10 md:my-0">
        <PayItem
          title="The Compliance Straitjacket."
          reverse={true}
          haveGradient={false}
          imgSrc={Ins2}
        >
          <p>
            You are stuck between a rock and a hard place.
            <br />
            <span className="text-[#000] font-bold">
              • The Opportunity:
            </span>{' '}
            Tokenized markets and stablecoins are exploding.
            <br />
            <span className="text-[#000] font-bold">• The Risk:</span>{' '}
            Regulators won't let you touch "unregulated bridges" or "synthetic
            assets."
            <br />
            <span className="text-[#000] font-bold">• The Result:</span> You
            watch from the sidelines while the market moves on without you.
            Current solutions ask you to "bend the rules." We don't.
          </p>
        </PayItem>
      </Container>
      <Container className="pt-0 h-auto md:h-[480px] text-left text-[#425466] text-[18px] flex items-center mb-10 md:mb-0">
        <PayItem
          title="Verification-as-a-Service."
          reverse={false}
          haveGradient={false}
          imgSrc={Ins4}
        >
          <p className="mb-2">
            NuOrbit introduces the "Swift Standard" for stablecoins. We don't
            touch your money. We verify the truth.
            <br />
            <span className="text-[#000] font-bold">• Step 1:</span> You execute
            a transfer within your existing qualified custody (e.g.,
            Fireblocks).
            <br />
            <span className="text-[#000] font-bold">• Step 2:</span> NuOrbit
            generates a cryptographically signed Settlement Proof.
            <br />
            <span className="text-[#000] font-bold">• Step 3:</span>{' '}
            Counterparties accept this proof as final settlement. You keep the
            custody. We provide the certainty.
          </p>
        </PayItem>
      </Container>
      <Container className="h-auto md:h-[760px] flex items-center">
        <div>
          <SecondTitle
            text="What You Get"
            className="mb-5 md:mb-20 text-center"
          />
          <div className="flex flex-col md:flex-row justify-between gap-6 md:gap-10">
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
                  {' '}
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
      <Container className="pt-0 h-auto md:h-[688px] text-left text-[#425466] text-[18px] flex items-center my-10 md:my-0">
        <div>
          <SecondTitle
            text="Institutional Grade Plays."
            className="mb-10 md:mb-20"
          />
          <PayItem
            title="Asset Under Custody, Position in External Markets"
            reverse={true}
            haveGradient={false}
            gradient={'row'}
            imgSrc={Ins8}
          >
            <p>
              Pledge assets as collateral for an external trade without moving
              them out of your segregated account. NuOrbit proves the lock; the
              exchange gives you the limit.
            </p>
          </PayItem>
        </div>
      </Container>
      <Container className="pt-0 h-auto md:h-[560px] text-left text-[#425466] text-[18px] flex items-center mb-10 md:mb-0">
        <PayItem
          title="One Settlement Trail Across Many Venues"
          reverse={true}
          haveGradient={false}
          gradient={'row'}
          imgSrc={Ins9}
        >
          <p>
            Feed NuOrbit proofs directly into your risk and accounting software.
            One canonical trail for all your digital asset activity.
          </p>
        </PayItem>
      </Container>
      <Container className="pt-0 h-auto md:h-[688px] text-left text-[#425466] text-[18px] flex items-center mb-10 md:mb-0">
        <PayItem
          title="Institutional Stablecoins and Tokenized Products"
          reverse={true}
          haveGradient={false}
          gradient={'row'}
          imgSrc={Ins10}
        >
          <p>
            Issuing a regulated stablecoin? Use NuOrbit to prove mint/burn
            events to supervisors in a language they understand.
          </p>
        </PayItem>
      </Container>

      <div className="w-full bg-[#FBFBFB]">
        <Container className=" h-auto md:h-[638px] flex items-center">
          <div className="flex items-center justify-between gap-20">
            <div className="w-full md:w-[740px]">
              <SecondTitle
                text="Define the Standard, or Follow It."
                className="mb-4"
              />
              <p className="text-[18px] text-[#425466] mb-2">
                Regulators are cracking down on "black box" bridges. They demand
                provable settlement. The firms that adopt a{' '}
                <span className="text-[#000] font-bold">
                  Proof-Based Framework
                </span>{' '}
                today will define what "Good Compliance" looks like for the next
                decade. Don't wait for the mandate. Build the rail that
                regulators will love.
              </p>
              <div className="flex gap-5 mt-10">
                <Link href={'/contact'}>
                  <BlackBtn txt={'Explore an institutional pilot'} />
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </div>
    </div>
  )
}
