import { MonetizationModel } from './types'

export const MODELS: MonetizationModel[] = [
  {
    id: 1,
    name: 'One-Time Purchase',
    difficulty: 1,
    description: 'Customer pays a fixed price once and owns the product forever. No recurring billing.',
    expandedExplanation:
      'The oldest and simplest model: set a price, sell the product, done. Revenue is front-loaded, which makes each sale predictable but total revenue unpredictable. Works best for products with clear, lasting value that does not require ongoing server infrastructure. Customers love the simplicity — no surprise charges. The main risk is no recurring revenue stream, so growth relies entirely on new sales.',
    realWorldExample:
      'Minecraft (original $26.95 desktop purchase), Final Cut Pro ($299.99 one-time), Affinity Photo ($69.99), Sublime Text ($99). All deliver lasting utility without a subscription.',
  },
  {
    id: 2,
    name: 'Paid Download / Premium App',
    difficulty: 2,
    description: 'Users pay upfront inside an app store to download. Platform takes a cut (15–30%).',
    expandedExplanation:
      'Similar to one-time purchase but mediated through a platform (App Store, Google Play, Steam). The platform handles billing, fraud, and discovery — in exchange for 15–30% of revenue. Visibility is the main challenge: without organic or paid discovery, sales stall. Works when the app\'s value proposition is obvious from the store listing and users are already accustomed to paying in that ecosystem.',
    realWorldExample:
      'Things 3 ($49.99 Mac App Store), Procreate ($12.99 iPad), Monument Valley ($3.99), Stardew Valley ($14.99 Steam). All thrive on clear value + strong word-of-mouth.',
  },
  {
    id: 3,
    name: 'Freemium',
    difficulty: 3,
    description: 'Free core product for all users; premium features gated behind a paid tier.',
    expandedExplanation:
      'Acquire users with zero friction by offering a genuinely useful free product, then convert a slice of them to paid. The conversion rate benchmark is 2–5% of free users. The hardest part is the paywall design: the free tier must be generous enough to attract users but limited enough to create upgrade pressure. Freemium requires significant scale to generate meaningful revenue and ongoing infrastructure to serve all free users.',
    realWorldExample:
      'Spotify (free with ads → Premium ad-free), Dropbox (2 GB free → paid storage), Slack (90-day message history limit on free), Notion (personal free → Teams paid). All built enormous user bases before monetizing.',
  },
  {
    id: 4,
    name: 'Subscription',
    difficulty: 4,
    description: 'Recurring monthly or annual fee for continued access to the product.',
    expandedExplanation:
      'The dominant SaaS model. Customers pay periodically (monthly or annually) and lose access if they stop. Monthly Recurring Revenue (MRR) is the key metric. Churn is the enemy — even 3% monthly churn cuts your user base in half in 2 years. Annual billing reduces churn and improves cash flow. The model requires delivering consistent value every billing cycle to justify the recurring cost.',
    realWorldExample:
      'Netflix ($15.49/mo), Notion ($10/mo), Linear ($8/user/mo), GitHub ($4/mo). Each delivers ongoing value that justifies the continuous payment.',
  },
  {
    id: 5,
    name: 'Tiered Subscription',
    difficulty: 5,
    description: 'Multiple price tiers (e.g., Starter / Pro / Enterprise) with different feature sets.',
    expandedExplanation:
      'An evolution of subscription that captures more value across different customer segments. Each tier bundles features that match a segment\'s willingness to pay. Good tiering makes the upgrade decision obvious ("I need feature X, so I need Pro"). The risk is tier confusion — too many options paralyze buyers. Three tiers is the most common structure. Annual discounts (usually 15–20%) are standard at each tier.',
    realWorldExample:
      'GitHub (Free / Pro / Teams / Enterprise), HubSpot (Starter / Professional / Enterprise), Zoom (Basic / Pro / Business). Each tier adds limits or features that match different user needs.',
  },
  {
    id: 6,
    name: 'Pay-per-Seat (Per User)',
    difficulty: 6,
    description: 'Price scales with the number of active users or seats in an organization.',
    expandedExplanation:
      'A common B2B variant of subscription where each additional user adds to the bill. Revenue grows naturally as organizations expand, creating built-in net revenue retention above 100%. The sales motion is often "land and expand" — get one team to adopt, then expand across the org. The challenge is that organizations may resist adding seats to control costs, leading to seat pooling or shared logins.',
    realWorldExample:
      'Figma ($12/editor/mo, viewers free), Notion ($10/member/mo for Teams), Slack ($7.25/user/mo), Loom ($12.50/creator/mo). Revenue grows with team size.',
  },
  {
    id: 7,
    name: 'Usage-Based / Metered',
    difficulty: 7,
    description: 'Customers pay only for what they consume — API calls, messages, GB stored, minutes used.',
    expandedExplanation:
      'Revenue is directly proportional to customer usage. This lowers the barrier to entry (pay nothing until you use it) and aligns your revenue with the value delivered. The challenge is revenue unpredictability — a low-usage month means low revenue. You need tight unit economics: cost per unit must stay well below revenue per unit. This model requires solid infrastructure metering and billing systems.',
    realWorldExample:
      'AWS (pay per GB, compute hour), Stripe (2.9% + $0.30 per transaction), Twilio ($0.0075/SMS), OpenAI ($0.002/1K tokens). All charge in proportion to actual usage.',
  },
  {
    id: 8,
    name: 'Transaction Fee',
    difficulty: 8,
    description: 'Charge a flat fee (not %) on each transaction processed through your platform.',
    expandedExplanation:
      'You facilitate a financial transaction and keep a fixed dollar amount per transaction, regardless of size. Simpler to communicate than a percentage but can feel expensive for large transactions. Common in payment processing, ticketing, and financial services. Requires regulatory compliance depending on jurisdiction. Works best when you add clear value to each transaction (speed, security, convenience).',
    realWorldExample:
      'PayPal ($0.49 flat fee + % for standard), Ticketmaster (flat service fee per ticket), Wise (flat fee for international transfers). Each charges for the transaction itself.',
  },
  {
    id: 9,
    name: 'Platform Commission (Marketplace)',
    difficulty: 9,
    description: 'Take a percentage of every transaction between buyers and sellers on your marketplace.',
    expandedExplanation:
      'You build the marketplace, connect supply and demand, and take a cut of each sale (typically 5–30%). The classic two-sided marketplace: you must attract both buyers and sellers simultaneously (the cold-start problem). Network effects are powerful — more sellers attract more buyers, and vice versa. Revenue scales with transaction volume. Key metrics: GMV (Gross Merchandise Volume) and take rate.',
    realWorldExample:
      'Airbnb (3% from hosts + ~14% from guests), Etsy (6.5% transaction fee), App Store (15–30% cut), Fiverr (20% from sellers). All monetize the transaction flow, not the listing.',
  },
  {
    id: 10,
    name: 'Affiliate / Referral',
    difficulty: 10,
    description: 'Earn a commission by directing traffic or customers to another company\'s product.',
    expandedExplanation:
      'You promote others\' products and earn a percentage of sales you drive. Low capital requirements — no product to build, just content and an audience. The challenge is trust: excessive promotion erodes audience credibility. Requires significant traffic to generate meaningful revenue. Cookie windows (24 hours for Amazon, 30–90 days for others) determine how long after a click you earn credit.',
    realWorldExample:
      'Wirecutter (NY Times, earns affiliate fees on product recommendations), NerdWallet (earns referral fees from financial products), The Wirecutter, Morning Brew. Audience trust is the core asset.',
  },
  {
    id: 11,
    name: 'Sponsorship',
    difficulty: 11,
    description: 'Brands pay a flat fee to be featured in front of your engaged audience.',
    expandedExplanation:
      'Unlike ads (CPM/CPC), sponsorships are a direct deal: a brand pays you a flat rate to appear in your newsletter, podcast, YouTube video, or event. Requires an engaged, defined audience that the sponsor wants to reach. Revenue depends on audience size, engagement rate, and niche. Harder to scale than ads but usually yields higher CPM (cost per thousand) due to native integration and audience trust.',
    realWorldExample:
      'The Hustle newsletter (sponsors pay $50K+ per placement), podcast ads (typically $18–50 CPM), Lenny\'s Newsletter (sponsors pay thousands per issue). Audience quality matters more than size.',
  },
  {
    id: 12,
    name: 'Ads',
    difficulty: 12,
    description: 'Display advertising to free users, charging brands per impression or click.',
    expandedExplanation:
      'Offer a free product funded by advertising. Revenue comes from CPM (cost per thousand impressions) or CPC (cost per click). The business model requires massive scale — a typical display CPM is $2–10, meaning you need millions of page views to generate meaningful revenue. Programmatic ad networks (Google AdSense) make it easy to start but yield low rates. Direct sales to advertisers yields 5–10x higher CPM.',
    realWorldExample:
      'Google Search (CPC ads, $40+ CPM equivalent), Facebook/Instagram, Reddit (ads on free platform), DuckDuckGo (privacy-first search ads). All monetize attention at scale.',
  },
  {
    id: 13,
    name: 'Premium Support',
    difficulty: 13,
    description: 'Charge for priority, dedicated, or expert-level technical support.',
    expandedExplanation:
      'The base product may be free or cheap, but customers pay extra for guaranteed response times, dedicated engineers, or expert consulting. Common in open source businesses and enterprise software. Customers who depend on your software in production will pay for the peace of mind of guaranteed support. Requires a strong support team and clear SLA commitments.',
    realWorldExample:
      'Canonical Ubuntu (free OS, paid enterprise support), Redis Labs (open source + commercial support), Elastic (open source Elasticsearch + Gold/Platinum support tiers), many WordPress hosting providers.',
  },
  {
    id: 14,
    name: 'Training / Courses Upsell',
    difficulty: 14,
    description: 'Sell education and certification alongside a product to accelerate adoption and deepen LTV.',
    expandedExplanation:
      'Create a training and certification ecosystem around your product. Customers pay to become certified, which benefits both parties: customers get a career credential, you deepen product adoption and LTV. Training revenue can be substantial — and certified users churn far less than uncertified ones. Works especially well for complex tools where expertise is a competitive differentiator.',
    realWorldExample:
      'HubSpot Academy (free certifications driving HubSpot adoption), Salesforce Trailhead (gamified learning for CRM), Tableau/Alteryx training certifications, MongoDB University.',
  },
  {
    id: 15,
    name: 'Consulting Services',
    difficulty: 15,
    description: 'Sell your domain expertise as a billable service, often alongside or instead of software.',
    expandedExplanation:
      'Trade time for money by selling strategic advice, implementation help, or specialized knowledge. Higher margin than many software models early on (no infra costs) but fundamentally hard to scale (every hour sold = someone\'s time). The goal for many consulting firms is to eventually productize their expertise into software or courses. Common as an early-stage revenue model while building the product.',
    realWorldExample:
      'McKinsey, Accenture, Deloitte. Also: many early-stage SaaS founders do consulting in their niche while building software. Basecamp started as a web design consultancy.',
  },
  {
    id: 16,
    name: 'Agency Model (Done-for-You)',
    difficulty: 16,
    description: 'Deliver full outcomes for clients — not just tools or advice, but end-to-end execution.',
    expandedExplanation:
      'Clients pay for results, not tools. Your team does the work. Higher ACV (annual contract value) than pure software but revenue is capped by headcount. The key is productizing your delivery process — repeatable playbooks, templates, and workflows that make each engagement more efficient. Many agencies use proprietary software internally, eventually spinning it out as a SaaS product.',
    realWorldExample:
      'Web and digital marketing agencies, SEO agencies like Directive, fractional CFO services, content agencies like Animalz. Often the stepping stone to a scalable SaaS product.',
  },
  {
    id: 17,
    name: 'Licensing',
    difficulty: 17,
    description: 'Charge other businesses a fee to use your intellectual property, technology, or brand.',
    expandedExplanation:
      'Instead of building end products, you license your IP (patents, software, brand, content) to others who embed it in theirs. High-margin and scalable — the same IP can be licensed many times simultaneously. Requires strong legal infrastructure to enforce licensing agreements. Often involves upfront license fees plus ongoing royalties. Common in chip design, font licensing, music/content, and technology standards.',
    realWorldExample:
      'ARM (licenses chip architectures to Apple, Qualcomm, etc.), Qualcomm (patent royalties on every smartphone), Adobe Type (font licensing), Getty Images (photo licensing), Dolby (audio tech licensing).',
  },
  {
    id: 18,
    name: 'White-Label',
    difficulty: 18,
    description: 'Sell your product to businesses who rebrand and resell it as their own.',
    expandedExplanation:
      'Build once, sell to many resellers. Your B2B customers (often agencies or enterprises) pay to use your platform under their own brand. They handle the end customer relationship; you handle the product. Revenue is typically higher per customer than direct B2C but fewer total customers. Requires robust admin/multi-tenant infrastructure and clear reseller agreements.',
    realWorldExample:
      'Wix (white-label website builder for agencies via Wix White Label), Zendesk (white-label support), many email marketing platforms (Mailchimp resellers), payment processors offering white-label solutions.',
  },
  {
    id: 19,
    name: 'API Access',
    difficulty: 19,
    description: 'Sell programmatic access to your platform\'s capabilities directly to developers.',
    expandedExplanation:
      'Developers integrate your API into their own products. You monetize per call, per month, or by tier. The customer is a developer/company, not an end user. Requires excellent documentation, SDKs, and developer experience. Revenue is usage-based or subscription-based. The moat is deep integration — switching APIs is painful after integration, creating strong retention.',
    realWorldExample:
      'OpenAI API ($0.002/1K tokens), Stripe (2.9% + $0.30 per payment API call), Twilio (SMS/voice API), Google Maps API, Clearbit (enrichment API). Developer trust and reliability are everything.',
  },
  {
    id: 20,
    name: 'Revenue Share / Joint Venture',
    difficulty: 20,
    description: 'Partner with another business and split the revenue generated from the partnership.',
    expandedExplanation:
      'Align incentives with a partner by sharing the upside of joint revenue. You might build a solution on top of a partner\'s platform and split end-customer revenue. Or you refer customers and take a percentage of lifetime revenue, not just the first sale (unlike affiliate). Requires a formal partnership agreement. Success depends heavily on partner alignment and performance.',
    realWorldExample:
      'ISV (Independent Software Vendor) partnerships with Salesforce/AWS (revenue sharing with marketplace partners), payment processors splitting with platforms, insurance brokers splitting premiums, real estate portals sharing agent commissions.',
  },
  {
    id: 21,
    name: 'Hardware + Software Bundle',
    difficulty: 21,
    description: 'Sell hardware at a margin and lock in recurring software/service subscriptions.',
    expandedExplanation:
      'Combine a physical device with a software subscription. Hardware creates a physical switching cost (customers are unlikely to return the device) and provides an ongoing software revenue stream. The hardware must be compelling enough to sell, but the software/service drives the long-term LTV and margin. Requires hardware supply chain management on top of software development.',
    realWorldExample:
      'Peloton (bike $1,445 + $44/mo subscription), Nest (thermostat hardware + optional Works with Nest services), Kindle (device + ebook ecosystem), Square (free reader + payment processing fees).',
  },
  {
    id: 22,
    name: 'Razor-and-Blades',
    difficulty: 22,
    description: 'Sell the base product cheap (or free) and profit on high-margin consumables or refills.',
    expandedExplanation:
      'Price the "durable" product at or below cost to maximize installed base, then sell the recurring consumable at high margin. The key is that the consumable must be proprietary or preferred — if customers can use off-brand refills, your margins collapse. Requires careful economic modeling to ensure the lifetime consumable revenue justifies the upfront product discount.',
    realWorldExample:
      'Gillette (cheap razors, expensive blades), Keurig (subsidized machines, $0.70/pod), printer manufacturers (cheap printers, expensive ink cartridges), Nespresso (machines + proprietary capsules). Also: freemium SaaS is a digital version of this model.',
  },
  {
    id: 23,
    name: 'Maintenance Contracts',
    difficulty: 23,
    description: 'Recurring fee for ongoing upkeep, updates, and operational support of a system.',
    expandedExplanation:
      'Customers pay annually or monthly to keep a deployed system running, updated, and supported. Common in enterprise software (legacy ERP, CRM systems) and B2B tools where the cost of switching is high. The relationship is sticky — customers rarely switch if the system is embedded in their operations. Revenue is highly predictable with annual contracts. The risk is that the software must keep improving to justify renewal.',
    realWorldExample:
      'Enterprise software maintenance fees (SAP, Oracle annual maintenance ~20% of license cost), IT managed services (MSPs), HVAC/industrial equipment service contracts, WordPress maintenance agencies.',
  },
  {
    id: 24,
    name: 'Data-as-a-Service',
    difficulty: 24,
    description: 'Aggregate, curate, or generate unique data and sell access to it.',
    expandedExplanation:
      'Your product is the data itself: market data, contact data, behavioral data, scientific data. Customers pay for access via API, dashboard, or data dumps. The data must be unique, accurate, and regularly updated. Legal and privacy considerations are significant — data licensing, GDPR, and user consent are critical compliance areas. The moat is data that is hard to replicate.',
    realWorldExample:
      'Bloomberg Terminal ($27K/year for financial data), Clearbit (B2B contact enrichment API), ZoomInfo (B2B database), Palantir (custom data intelligence), Similarweb (web traffic data). Data quality and exclusivity are the competitive moat.',
  },
  {
    id: 25,
    name: 'Lead Generation',
    difficulty: 25,
    description: 'Attract consumers, qualify their intent, and sell those leads to businesses.',
    expandedExplanation:
      'Build a destination that consumers use to research a category (loans, contractors, insurance) then sell their qualified intent to businesses willing to pay per lead. Revenue is per lead or per click (pay-per-call). Quality of leads determines your rate. Requires building significant organic or paid traffic and maintaining consumer trust. Regulatory considerations are heavy in financial services.',
    realWorldExample:
      'Angi/HomeAdvisor (home services leads), LendingTree (mortgage leads), NerdWallet (financial product referrals), Zillow Premier Agent (real estate leads), Bark.com (professional service leads).',
  },
  {
    id: 26,
    name: 'Split Pricing (Platform Fee + Per-Transaction)',
    difficulty: 26,
    description: 'Charge a fixed platform/access fee plus a per-transaction or per-sale fee.',
    expandedExplanation:
      'Combines the predictability of a subscription with the upside of usage-based pricing. The platform fee covers base access; the per-transaction fee captures value as customers grow. Customers pay more as they get more value from the platform, which improves NRR (net revenue retention). The model is more complex to communicate but accurately aligns cost with value delivered.',
    realWorldExample:
      'Shopify (subscription plan + 0.5–2% transaction fee if not using Shopify Payments), WooCommerce + payment gateway fees, Squarespace Commerce (monthly plan + 3% transaction fee on Basic plan), many marketplace SaaS tools.',
  },
  {
    id: 27,
    name: 'Franchise Model',
    difficulty: 27,
    description: 'Sell the right to replicate your proven business system under your brand.',
    expandedExplanation:
      'You\'ve built a repeatable, profitable business model. Franchisees pay an upfront fee plus ongoing royalties (typically 4–8% of revenue) for the right to operate a location using your brand, systems, and support. You earn without doing direct operations. Requires a proven model, strong brand, training systems, and legal documentation (FDD in the US). Execution quality across franchisees affects brand reputation.',
    realWorldExample:
      'McDonald\'s (franchise fee $45K + 4% royalties + ongoing fees), Subway, Anytime Fitness, Jan-Pro (commercial cleaning). Digital equivalents: some SaaS companies use a "reseller franchise" model.',
  },
  {
    id: 28,
    name: 'Marketplace + Subscription Hybrid',
    difficulty: 28,
    description: 'Combine a subscription membership with marketplace transaction access and benefits.',
    expandedExplanation:
      'Customers pay a recurring subscription and also transact on the marketplace, often getting perks (free shipping, discounts, priority). The subscription creates a "sunk cost" psychology that drives more marketplace transactions. Revenue from both streams creates a powerful flywheel. Requires both marketplace scale and subscription value to work. The hardest challenge is maintaining the perceived value of the subscription.',
    realWorldExample:
      'Amazon Prime ($139/year subscription + marketplace transactions), Costco (annual membership + product sales), DoorDash DashPass ($9.99/mo subscription + delivery fees), Instacart+ (subscription + delivery orders).',
  },
  {
    id: 29,
    name: 'Credit / Financing + Fee Spread',
    difficulty: 29,
    description: 'Offer financing or installment plans and earn on the interest rate spread or processing fees.',
    expandedExplanation:
      'Enable customers to pay over time (BNPL, loans, leases) and earn the difference between your cost of capital and the interest/fee you charge the customer. Dramatically increases conversion for high-ticket items. Requires access to capital (your own, or via lending partners), credit underwriting, and financial regulations compliance. Risk is customer default; must model expected loss rates carefully.',
    realWorldExample:
      'Affirm (BNPL with 0–30% APR charged to consumer), Klarna, PayPal Pay Later, Shopify Capital (advances to merchants), Apple Card/Pay Later. Revenue is the spread between capital cost and customer rate plus origination fees.',
  },
  {
    id: 30,
    name: 'Insurance-Like Risk Pooling',
    difficulty: 30,
    description: 'Pool risk across many customers, collect premiums, and pay out claims — keeping the spread.',
    expandedExplanation:
      'Customers pay regular premiums to protect against a risk (device damage, liability, cancellation). You invest the float and pay claims from the pool. Profit comes from underwriting (premiums > claims) and investment returns. Requires actuarial modeling to price risk correctly, significant capital reserves, and insurance licenses in applicable jurisdictions. Regulatory complexity is very high.',
    realWorldExample:
      'Lemonade (AI-powered renters/home insurance), Next Insurance (small business insurance), Extend (product warranty/insurance), Cover Genius (embedded travel insurance), Apple Care (device protection plan — essentially insurance).',
  },
  {
    id: 31,
    name: 'Enterprise Deal Structure',
    difficulty: 31,
    description: 'Custom-priced contracts combining software licenses, implementation, and ongoing services.',
    expandedExplanation:
      'Enterprise deals are negotiated, not listed. Price is a function of company size, seats, modules, implementation scope, and multi-year commitments. ACV can be $50K–$10M+. Revenue includes software license (often annual), professional services (implementation), and managed services. The sales cycle is long (3–18 months) with multiple stakeholders. Requires a dedicated enterprise sales team and implementation capacity.',
    realWorldExample:
      'Salesforce enterprise contracts ($150K+/year), Oracle/SAP (seven-figure ERP deals), Workday, ServiceNow. Also: many mid-market SaaS companies close $10–50K custom enterprise deals with tailored onboarding.',
  },
  {
    id: 32,
    name: 'Multi-Sided Ecosystem',
    difficulty: 32,
    description: 'Build a platform that monetizes two or more distinct constituencies simultaneously.',
    expandedExplanation:
      'The most complex model: your platform serves multiple distinct user groups, each of which creates value for the others, and you monetize each group differently. Classic example: LinkedIn monetizes job seekers (Premium), recruiters (Recruiter seats), and advertisers (Sponsored content) simultaneously. The flywheel is powerful when all sides grow together. Requires deep product architecture, complex pricing, and careful balance between constituencies.',
    realWorldExample:
      'LinkedIn (Premium subscribers + Recruiter licenses + advertisers), Google (users get free search, advertisers pay, Android OEMs get OS, app developers get Play Store). Apple (consumers, app developers, advertisers, media publishers — monetizes each differently).',
  },
]
