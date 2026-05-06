'use client'

import { useMemo, useState } from 'react'
import BlogTabs from './BlogTabs'
import BlogCard from './BlogCard'
import Pagination from './Pagenation'
import { Blog } from '@/types'

export default function BlogList() {
  const [activeTab, setActiveTab] = useState<'all' | 'market' | 'insights'>(
    'all',
  )
  const [currentPage, setCurrentPage] = useState(1)

  const marketBlogs: Blog[] = [
    {
      title: 'Building Trust via Transparent Communities',
      tag: 'market',
      image: '/assets/blogs/ma-53.png',
      date: '2025-12-26',
      link: 'https://www.publish0x.com/how-can-we-prepare-for-the-deepseek-earthquake/building-trust-via-transparent-communities-xzrgzqd',
    },
    {
      title: 'Community-Led Research: Observing TVL Retention & Activity',
      tag: 'market',
      image: '/assets/blogs/ma-52.png',
      date: '2025-12-26',
      link: 'https://www.publish0x.com/how-can-we-prepare-for-the-deepseek-earthquake/community-led-research-observing-tvl-retention-and-activity-xmgyxkq',
    },
    {
      title: 'Market Insights: How Chains Capture TVL with NuOrbit | NUVO',
      tag: 'market',
      image: '/assets/blogs/linkdin.png',
      date: '2025-12-26',
      link: 'https://www.linkedin.com/posts/nuvo-technology_nuvo-nuorbit-tvl-activity-7409207215015972864-H4Wr',
    },
    {
      title: 'Why True Cross-Chain Execution Beats Bridges | NUVO',
      tag: 'market',
      image: '/assets/blogs/linkdin.png',
      date: '2025-12-26',
      link: 'https://www.linkedin.com/posts/nuvo-technology_nuvo-nuorbit-interoperability-activity-7409193822632587264-qHZP',
    },
    {
      title: 'Trading During The Holiday: Crypto Edition',
      tag: 'market',
      image: '/assets/blogs/ma-51.jpg',
      date: '2025-12-18',
      link: 'https://www.publish0x.com/crypto-trends-to-take-advantage/trading-during-the-holiday-crypto-edition-xjyryex',
    },
    {
      title: 'Multi-Chain Trading Made Simple',
      tag: 'market',
      image: '/assets/blogs/ma-50.jpg',
      date: '2025-12-18',
      link: 'https://www.publish0x.com/crypto-trends-to-take-advantage/multi-chain-trading-made-simple-xeoeoyo',
    },
    {
      title: 'NuOrbit Architecture Deep Dive | NUVO',
      tag: 'market',
      image: '/assets/blogs/linkdin.png',
      date: '2025-12-18',
      link: 'https://www.linkedin.com/posts/nuvo-technology_nuvo-nuorbit-interoperability-activity-7406955142807461888-FtTJ',
    },
    {
      title: 'Preparing for NuOrbit Launch: What To Expect',
      tag: 'market',
      image: '/assets/blogs/ma-49.png',
      date: '2025-12-18',
      link: 'https://www.linkedin.com/pulse/preparing-nuorbit-launch-what-expect-nuvo-technology-tjmoe',
    },
    {
      title: 'Institutional and Retail Feedback Loops',
      tag: 'market',
      image: '/assets/blogs/ma-48.png',
      date: '2025-12-17',
      link: 'https://www.publish0x.com/how-can-we-prepare-for-the-deepseek-earthquake/institutional-and-retail-feedback-loops-xqveekz',
    },
    {
      title:
        'Understanding Direct Payment Proof (x402) and Trust Building | NUVO',
      tag: 'market',
      image: '/assets/blogs/linkdin.png',
      date: '2025-12-17',
      link: 'https://www.linkedin.com/posts/nuvo-technology_nuvo-nuorbit-stablecoins-activity-7404108916122488832-IUMM?utm_source=share&utm_medium=member_desktop&rcm=ACoAABnHQboBKxSVGpBSRXHq3JzbsBDijIm9GTw',
    },
    {
      title:
        'Cross Chain Execution Explained: Liquidity, Gas, Settlement. | NUVO',
      tag: 'market',
      image: '/assets/blogs/linkdin.png',
      date: '2025-12-17',
      link: 'https://www.linkedin.com/posts/nuvo-technology_nuvo-interoperability-crosschain-activity-7404159883459272706-EDdI?utm_source=share&utm_medium=member_desktop&rcm=ACoAABnHQboBKxSVGpBSRXHq3JzbsBDijIm9GTw',
    },
    {
      title:
        'After November’s Crypto Crash… This Is What the Data Says Comes Next',
      tag: 'market',
      image: '/assets/blogs/ma-46.jpg',
      date: '2025-12-17',
      link: 'https://www.youtube.com/watch?v=aQ2qAVQ9fJk',
    },
    {
      title: 'Introduction to NuOrbit and Cross-Chain Capabilities',
      tag: 'market',
      image: '/assets/blogs/ma-45.png',
      date: '2025-12-10',
      link: 'https://www.linkedin.com/pulse/introduction-nuorbit-cross-chain-capabilities-nuvo-technology-fbtkf/',
    },
    {
      title: 'How NuOrbit Ensures Frictionless Stablecoin Payments',
      tag: 'market',
      image: '/assets/blogs/ma-44.png',
      date: '2025-12-10',
      link: 'https://www.linkedin.com/pulse/how-nuorbit-ensures-frictionless-stablecoin-payments-ddibf/',
    },
    {
      title:
        'Bitcoin’s Breakdown Explained: The Data Behind a Possible December Reversal',
      tag: 'market',
      image: '/assets/blogs/ma-43.jpg',
      date: '2025-12-10',
      link: 'https://youtu.be/r8XwwFgAAMY?si=MZhD6O1xB-WWYI3X',
    },
    {
      title:
        'Bitcoin Dips to 6-Month Low: The Data That Says a MASSIVE Bounce Is Coming',
      tag: 'market',
      image: '/assets/blogs/ma-42.jpg',
      date: '2025-12-10',
      link: 'https://youtu.be/MGNhPYihsDo?si=EXy1UoJi1K8zH50-',
    },
    {
      title:
        'Bitcoin Price Falls Below $100K Stress Test: Crisis or the Beginning of the Next Bull Run?',
      tag: 'market',
      image: '/assets/blogs/ma-41.jpg',
      date: '2025-12-10',
      link: 'https://youtu.be/Gun-ecQwdEI?si=ZAN8nfzwWitVrE6I',
    },
    {
      title:
        'We were at Creative Destruction Lab This past week, our founders were in Montreal for the first Creative Destruction Lab (CDL) session. ',
      tag: 'market',
      image: '/assets/blogs/ma-40.jpg',
      date: '2025-11-03',
      link: 'https://www.linkedin.com/posts/nuvo-technology_nudex-creativedestructionlab-cdl-activity-7389938424968843264-07ff',
    },
    {
      title:
        'The End of Hesitation: How Crypto Won Over Power | XRP Price Prediction 2025',
      tag: 'market',
      image: '/assets/blogs/ma-39.jpg',
      date: '2025-11-03',
      link: 'https://youtu.be/CLC3Id19l8E',
    },
    {
      title:
        'Ripple’s $1B Takeover — XRP 2025 Price Outlook Just Flipped | Latest XRP 2025 Price Prediction Today',
      tag: 'market',
      image: '/assets/blogs/ma-38.jpg',
      date: '2025-10-24',
      link: 'https://youtu.be/tDoSeH586zE',
    },
    {
      title: 'The Evolution of DEXs: From Pools to Order Books to AI Trading',
      tag: 'market',
      image: '/assets/blogs/ma-37.jpg',
      date: '2025-10-20',
      link: 'https://www.publish0x.com/how-can-we-prepare-for-the-deepseek-earthquake/the-evolution-of-dexs-from-pools-to-order-books-to-ai-tradin-xlezlly',
    },
    {
      title: 'Why UX Is More Important Than AI in Crypto Right Now',
      tag: 'market',
      image: '/assets/blogs/ma-36.jpg',
      date: '2025-10-20',
      link: 'https://www.publish0x.com/how-can-we-prepare-for-the-deepseek-earthquake/why-ux-is-more-important-than-ai-in-crypto-right-now-xnjxlln',
    },
    {
      title: 'Lessons From the History of Crypto Exchanges',
      tag: 'market',
      image: '/assets/blogs/ma-35.jpg',
      date: '2025-10-20',
      link: 'https://www.publish0x.com/how-can-we-prepare-for-the-deepseek-earthquake/lessons-from-the-history-of-crypto-exchanges-xplpjjl',
    },
    {
      title: 'NUBI Tokenomics: A Technical Deep Dive',
      tag: 'market',
      image: '/assets/blogs/ma-34.jpg',
      date: '2025-10-20',
      link: 'https://www.linkedin.com/pulse/nubi-tokenomics-technical-deep-dive-nuvo-technology-a0j0f/',
    },
    {
      title:
        'Bitcoin Crash or Reset??? Here’s What Happened (New Market Insight)',
      tag: 'market',
      image: '/assets/blogs/ma-33.jpg',
      date: '2025-10-20',
      link: 'https://www.youtube.com/watch?v=LX82XtxMaBU',
    },
    {
      title:
        'Bitcoin’s Next Move: The 2025 Crypto Supercycle Is About To Begin',
      tag: 'market',
      image: '/assets/blogs/ma-32.jpg',
      date: '2025-10-20',
      link: 'https://www.youtube.com/watch?v=OvYMpiyZMl0',
    },
    {
      title: 'Community Capital: Rethinking Value Beyond Tokens',
      tag: 'market',
      image: '/assets/blogs/ma-31.jpg',
      date: '2025-10-08',
      link: 'https://www.linkedin.com/pulse/community-capital-rethinking-value-beyond-tokens-nuvo-technology-1feuf',
    },
    {
      title: 'Crypto Regulation’s New Map: The Winners & Losers Revealed',
      tag: 'market',
      image: '/assets/blogs/ma-30.jpg',
      date: '2025-10-08',
      link: 'https://www.youtube.com/watch?v=WXLQvQcuAH4',
    },
    {
      title:
        'Evolving DeFi Infrastructure: Why Resilience Matters More than Speed',
      tag: 'market',
      image: '/assets/blogs/ma-29.jpg',
      date: '2025-10-08',
      link: 'https://www.linkedin.com/pulse/evolving-defi-infrastructure-why-resilience-matters-more-sozrf',
    },
    {
      title:
        'NuDEX: NuOrbit Cross-Chain Protocol and the GOAT Network — Redefining Web3 Asset Liquidity',
      tag: 'market',
      image: '/assets/blogs/ma-28.jpg',
      date: '2025-09-10',
      link: 'https://open.substack.com/pub/nudextrading/p/nudex-nuorbit-cross-chain-protocol',
    },
    {
      title:
        'Institutions Bet BILLIONS on Crypto 💰While a US State Tries to BAN It 🚫',
      tag: 'market',
      image: '/assets/blogs/ma-27.jpg',
      date: '2025-09-10',
      link: 'https://www.youtube.com/watch?v=Mf0SSwZUvxc',
    },
    {
      title:
        'Bitcoin’s Next Frontier: How Crypto Will Enter Every Household in 2025',
      tag: 'market',
      image: '/assets/blogs/ma-26.jpg',
      date: '2025-09-10',
      link: 'https://www.youtube.com/watch?v=k5v7lp0StmI',
    },
    {
      title: 'Culture of Collaboration: How We Scale With Ecosystem Builders',
      tag: 'market',
      image: '/assets/blogs/ma-25.jpg',
      date: '2025-08-27',
      link: 'https://www.linkedin.com/pulse/culture-collaboration-how-we-scale-ecosystem-builders-pegtf',
    },
    {
      title: 'Trading on L2 vs L1: What Every DeFi User Should Know',
      tag: 'market',
      image: '/assets/blogs/ma-24.jpg',
      date: '2025-08-27',
      link: 'https://www.publish0x.com/crypto-trends-to-take-advantage/trading-on-l2-vs-l1-what-every-defi-user-should-know-xwrnxqn',
    },
    {
      title: 'AMMs Are Not Enough: The Hidden Limits of Pool-Based Trading',
      tag: 'market',
      image: '/assets/blogs/ma-23.jpg',
      date: '2025-08-27',
      link: 'https://www.publish0x.com/crypto-trends-to-take-advantage/amms-are-not-enough-the-hidden-limits-of-pool-based-trading-xjyjkjx',
    },
    {
      title:
        '🚨The Bitcoin Reset: Why Price Shifts Changes Everything | New Bitcoin Era',
      tag: 'market',
      image: '/assets/blogs/ma-22.jpg',
      date: '2025-08-27',
      link: 'https://youtu.be/hdqBUSBnGPE',
    },
    {
      title:
        'NuDEX Vision: Building for Traders Who Want Speed, Simplicity and Control',
      tag: 'market',
      image: '/assets/blogs/ma-21.jpg',
      date: '2025-08-27',
      link: 'https://www.linkedin.com/pulse/decentralisation-means-accountability-nuvo-technology-rkggf',
    },
    {
      title:
        'GENIUS & CLARITY Acts Explained: How 2025’s Biggest Crypto Laws Will Reshape Your Portfolio',
      tag: 'market',
      image: '/assets/blogs/ma-20.jpg',
      date: '2025-08-21',
      link: 'https://www.youtube.com/watch?v=v0OJqPLjVeY',
    },
    {
      title: 'Investor Confidence in Emerging AI Tech',
      tag: 'market',
      image: '/assets/blogs/ma-19.jpg',
      date: '2025-08-21',
      link: 'https://www.linkedin.com/pulse/investor-confidence-emerging-ai-tech-what-founders-need-ub7vf',
    },
    {
      title: 'How On-Chain Trading Works (And What Happens Behind the Scenes)',
      tag: 'market',
      image: '/assets/blogs/ma-18.jpg',
      date: '2025-08-21',
      link: 'https://www.publish0x.com/crypto-trends-to-take-advantage/how-on-chain-trading-works-and-what-happens-behind-the-scene-xmgdvzg',
    },
    {
      title: 'Liquidity in DeFi: Why It’s Broken and How to Understand It',
      tag: 'market',
      image: '/assets/blogs/ma-17.jpg',
      date: '2025-08-21',
      link: 'https://www.publish0x.com/crypto-trends-to-take-advantage/liquidity-in-defi-why-it-s-broken-and-how-to-understand-it-xpljgkk',
    },
    {
      title: 'NUVO x Future of AI: Beyond Copilots and Hype',
      tag: 'market',
      image: '/assets/blogs/ma-16.jpg',
      date: '2025-08-05',
      link: 'https://www.linkedin.com/pulse/nuvo-x-future-ai-beyond-copilots-hype-nuvo-technology-jufye/ ',
    },
    {
      title: 'What’s Driving Crypto Adoption in 2025? Meme Coins or AI Tools',
      tag: 'market',
      image: '/assets/blogs/ma-15.jpg',
      date: '2025-08-05',
      link: 'https://www.publish0x.com/updates-nudex/what-s-driving-crypto-adoption-in-2025-meme-coins-or-ai-tool-xnjlyvy',
    },
    {
      title:
        'NuDEX Vision: Building for Traders Who Want Speed, Simplicity and Control',
      tag: 'market',
      image: '/assets/blogs/ma-14.jpg',
      date: '2025-08-05',
      link: 'https://www.linkedin.com/pulse/nudex-vision-building-traders-who-want-speed-simplicity-jmu0f',
    },
    {
      title: 'Infrastructure vs Hype in DeFi: What Really Matters Now',
      tag: 'market',
      image: '/assets/blogs/ma-13.jpg',
      date: '2025-08-05',
      link: 'https://www.publish0x.com/how-can-we-prepare-for-the-deepseek-earthquake/infrastructure-vs-hype-in-defi-what-really-matters-now-xzrypkk',
    },
    {
      title:
        'Why Crypto Traders Need Control in 2025 | Self-Custody, AI Tools & Gas-Free Trading',
      tag: 'market',
      image: '/assets/blogs/ma-12.jpg',
      date: '2025-07-25',
      link: 'https://youtu.be/1x2xJttS4Cc',
    },
    {
      title: '10 Reasons Traders Are Leaving Centralised Exchanges',
      tag: 'market',
      image: '/assets/blogs/ma-11.jpg',
      date: '2025-07-25',
      link: 'https://open.substack.com/pub/nudextrading/p/10-reasons-traders-are-leaving-centralised',
    },
    {
      title: 'Transparency as a Business Model',
      tag: 'market',
      image: '/assets/blogs/ma-10.jpg',
      date: '2025-07-25',
      link: 'https://www.linkedin.com/pulse/transparency-business-model-nuvo-technology-2ffkf',
    },
    {
      title: 'Compliance Doesn’t Kill Innovation (Unless You Let It)',
      tag: 'market',
      image: '/assets/blogs/ma-8.jpg',
      date: '2025-07-11',
      link: 'https://www.linkedin.com/pulse/compliance-doesnt-kill-innovation-unless-you-let-nuvo-technology-vzzxf',
    },
    {
      title:
        'Want To Buy BITCOIN in July 2025? | Bitcoin Price Analysis Today with Caria Wei',
      tag: 'market',
      image: '/assets/blogs/ma-6.jpg',
      date: '2025-07-10',
      link: 'https://youtu.be/0ZDOqWwOeBg',
    },
    {
      title: "Why Gas Fees Kill Crypto Adoption, and What We're Doing About It",
      tag: 'market',
      image: '/assets/blogs/ma-9.jpg',
      date: '2025-07-10',
      link: 'https://open.substack.com/pub/nudextrading/p/why-gas-fees-kill-crypto-adoption',
    },
    {
      title:
        'Why NuDEX Exchange is Building the First Gas-Free, Self-Custodial Order Book',
      tag: 'market',
      image: '/assets/blogs/ma-7.jpg',
      date: '2025-07-09',
      link: 'https://www.publish0x.com/updates-nudex/why-nudex-exchange-is-building-the-first-gas-free-self-custo-xmgpnmp',
    },
    {
      title: 'What Makes an Innovative Crypto Brand in 2025',
      tag: 'market',
      image: '/assets/blogs/ma-5.jpg',
      date: '2025-06-27',
      link: 'https://www.linkedin.com/pulse/what-makes-innovative-crypto-brand-2025-nuvo-technology-cialf',
    },
    {
      title: 'The Human Layer in AI Trading: Traders, Not Bots',
      tag: 'market',
      image: '/assets/blogs/ma-4.jpg',
      date: '2025-06-26',
      link: 'https://nudextrading.substack.com/p/the-human-layer-in-ai-trading-traders',
    },
    {
      title:
        'Getting the most out of crypto with artificial intelligence (AI) is possible',
      tag: 'market',
      image: '/assets/blogs/ma-1.png',
      date: '2025-03-21',
      link: 'https://www.linkedin.com/posts/nuvo-technology_as-the-convergence-between-artificial-intelligence-activity-7308859174220652544-YJor?utm_source=share&utm_medium=member_desktop&rcm=ACoAABmn_toBN6IrpIALblL_jgNdawA1rd5YcFQ',
    },
    {
      title:
        'Caria Wei: Pioneering a New Era of Financial Freedom and Inclusivity in DeFi',
      tag: 'market',
      image: '/assets/blogs/ma-2.png',
      date: '2025-03-11',
      link: 'https://womenofrubies.com/caria-wei-pioneering-a-new-era-of-financial-freedom-and-inclusivity-in-defi/',
    },
    {
      title:
        "Decentralization Alone Isn't Enough: A Vision for the Future of Crypto Trading",
      tag: 'market',
      image: '/assets/blogs/ma-3.png',
      date: '2025-03-07',
      link: 'https://www.linkedin.com/pulse/decentralization-alone-isnt-enough-vision-future-crypto-yfpqf/?trackingId=5PGeIajn9DxVLKQptsz1lw%3D%3D',
    },
  ]

  const filteredBlogs = useMemo(() => {
    if (activeTab === 'all') {
      return marketBlogs
    }
    return marketBlogs.filter((blog) => blog.tag === activeTab)
  }, [activeTab])

  const ITEMS_PER_PAGE = 6
  const totalPages = Math.ceil(filteredBlogs.length / ITEMS_PER_PAGE)

  const indexOfLastItem = currentPage * ITEMS_PER_PAGE
  const indexOfFirstItem = indexOfLastItem - ITEMS_PER_PAGE
  const currentItems = filteredBlogs.slice(indexOfFirstItem, indexOfLastItem)

  const handlePageChange = (pageNumber: number) => {
    setCurrentPage(pageNumber)
  }

  return (
    <div className="w-full">
      <p
        className="text-[40px] md:text-[56px] text-center my-8"
        style={{
          lineHeight: 1,
          backgroundImage: 'linear-gradient(to right, #000000, #A0A0A0)',
          WebkitBackgroundClip: 'text',
          backgroundClip: 'text',
          color: 'transparent',
        }}
      >
        Recent Post
      </p>
      <BlogTabs
        activeTab={activeTab}
        onChange={(tab) => {
          setActiveTab(tab as 'all' | 'market' | 'insights')
          setCurrentPage(1)
        }}
      />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-8">
        {currentItems.length > 0 ? (
          <>
            {currentItems.map((blog) => (
              <div key={blog.title} className="h-full">
                <BlogCard blog={blog} />
              </div>
            ))}
          </>
        ) : (
          <div className="col-span-3 text-center py-12">
            <p className="text-[14px] md:text-[16px] opacity-80 capitalize">
              marvelous articles of Caria Wei's Insights are coming soon!
            </p>
          </div>
        )}
      </div>
      {totalPages > 1 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
          className="mt-12"
        />
      )}
    </div>
  )
}