import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

export const resources = {
  en: {
    translation: {
      languageName: 'English',
      nav: {
        company: 'Company',
        trading: 'Trading',
        accounts: 'Accounts',
        platforms: 'Platforms',
        partnerships: 'Partnerships',
        learning: 'Learning Centre',
        legal: 'Legal',
        support: 'Contact / Support',
        companyItems: {
          about: 'About Us',
          awards: 'Awards & Recognition',
          license: 'License & Regulation',
          funds: 'Funds Security',
          nbp: 'Negative Balance Protection',
          sponsorships: 'Sponsorships'
        },
        tradingItems: {
          instruments: 'All Instruments',
          forex: 'Currency Pairs (Forex)',
          commodities: 'Commodities',
          indices: 'Indices',
          shares: 'Shares (Stocks)',
          advantages: 'Trading Advantages',
          spreads: 'Spreads & Conditions',
          quotes: 'Live Quotes'
        },
        accountItems: {
          types: 'Account Types',
          islamic: 'Islamic Account',
          demo: 'Demo Account',
          funding: 'Deposits & Withdrawals'
        },
        platformItems: {
          overview: 'OnsaFX Platform Overview',
          mt5: 'MetaTrader 5',
          web: 'WebTrader'
        },
        partnerItems: {
          ib: 'IB Partner Program',
          africa: 'Onsa Africa Program'
        },
        learningItems: {
          overview: 'Learning Centre (Overview)',
          insights: 'Insights / Market Analysis'
        },
        legalItems: {
          risk: 'Risk Disclosure & Warning Notice',
          aml: 'Preventing Money Laundering',
          privacy: 'Privacy Policy',
          terms: 'Terms & Conditions'
        },
        supportItems: {
          contact: 'Contact Us'
        }
      },
      hero: {
        badge: 'Proud Partner of Getafe CF',
        title: 'Trade the World with Confidence and Indian Precision',
        subtitle:
          'Unlock institutional-grade pricing, instant INR funding, and 24x5 local support trusted by 20,000+ traders worldwide.',
        bulletOne: 'FSCA-regulated broker with segregated client funds',
        bulletTwo: 'Lightning-fast execution on MetaTrader 5 & OnsaFX WebTrader',
        bulletThree: 'Instant INR deposits, same-day withdrawals, multilingual support',
        primaryCta: 'Start Trading',
        secondaryCta: 'Explore Platforms',
        statClients: 'Active Traders',
        statCountries: 'Countries Served',
        statExecution: 'Avg. Execution Speed'
      },
      markets: {
        title: 'Top Markets for Ambitious Indian Traders',
        subtitle:
          'Navigate global opportunities with pricing engineered for Indian market hours. Switch between light and dark trading modes without losing focus.',
        forexTitle: 'Forex & Currency Pairs',
        forexDescription: 'Trade USD/INR, EUR/INR, and 60+ majors, minors, and exotics backed by Tier-1 liquidity.',
        commoditiesTitle: 'Commodities',
        commoditiesDescription: 'Capture momentum in gold, silver, crude oil, and soft commodities with institutional spreads.',
        indicesTitle: 'Indices',
        indicesDescription: 'Speculate on Nifty50, SGX Nifty, US30, and global indices with transparent commissions.',
        sharesTitle: 'Shares & CFDs',
        sharesDescription: 'Access blue-chip equities like Reliance, TCS, Apple, and Tesla with fractional lot sizes.',
        advantagesTitle: 'Trading Advantages',
        advantagesPoints: [
          'Ultra-low spreads starting from 0.2 pips',
          'Deep liquidity and smart order routing',
          '24/5 dealing desk and WhatsApp support',
          'Advanced risk tools including NBP'
        ]
      },
      liveQuotes: {
        title: 'Live Quotes Interface',
        subtitle: 'Monitor forex, commodities, and indices with streaming tick data refreshed every 0.5 seconds.',
        cta: 'Launch Live Quotes'
      },
      trust: {
        title: 'A Broker Built on Trust and Performance',
        subtitle:
          'We blend South African regulation with Indian market expertise, giving you confidence on every trade.',
        clients: 'Traders Worldwide',
        deposits: 'Average Daily INR Deposits',
        uptime: 'Platform Uptime',
        protection: 'Insurance Coverage'
      },
      learning: {
        title: 'Start Learning. Start Trading Smarter.',
        subtitle:
          'Master the markets with simplified lessons, live analysis in Hindi and English, and strategy templates you can apply instantly.',
        categories: [
          {
            title: 'Guided Courses',
            description: 'Step-by-step modules covering forex foundations, price action, and risk planning.'
          },
          {
            title: 'Live Market Insights',
            description: 'Daily commentary on currencies, commodities, and indices tailored to Indian sessions.'
          },
          {
            title: 'Tools & Templates',
            description: 'Downloadable trading plans, MT5 indicators, and journaling checklists.'
          }
        ],
        cta: 'Explore the Learning Centre'
      },
      platforms: {
        title: 'Platforms Engineered for Precision',
        subtitle:
          'Seamlessly switch between OnsaFX Platform, MetaTrader 5, and WebTrader with synced layouts, custom workspaces, and lightning-fast execution.',
        cards: [
          {
            title: 'OnsaFX Platform',
            description: 'Create personalised watchlists, monitor Indian market hours, and manage orders with one-click trading.'
          },
          {
            title: 'MetaTrader 5',
            description: 'Access advanced charting, algorithmic trading, and mobile apps on iOS and Android.'
          },
          {
            title: 'WebTrader',
            description: 'Trade securely from any browser with no installation, perfect for quick portfolio checks.'
          }
        ],
        highlights: [
          'Session timers aligned to NSE, BSE, and global opens',
          'Depth of market, partial close, and trade analytics dashboards',
          'Real-time risk alerts and performance journaling'
        ]
      },
      accounts: {
        title: 'Account Types Designed for Your Trading Journey',
        subtitle:
          'Choose the account that fits your style today and upgrade anytime. All accounts include 24/5 multilingual support and instant INR funding.',
        table: {
          headers: ['Account', 'Ideal For', 'Spreads From', 'Commission', 'Highlights'],
          rows: [
            {
              name: 'Standard',
              ideal: 'New traders testing the markets',
              spreads: '0.8 pips',
              commission: 'Zero',
              highlights: 'Micro lots · Instant INR deposits · MT5 + WebTrader'
            },
            {
              name: 'Pro',
              ideal: 'Active day traders and scalpers',
              spreads: '0.3 pips',
              commission: '$3 per side',
              highlights: 'Raw spreads · VPS-ready · Priority support'
            },
            {
              name: 'Elite',
              ideal: 'High-volume and institutional desks',
              spreads: '0.0 pips',
              commission: '$2 per side',
              highlights: 'Custom liquidity · Dedicated manager · Segregated accounts'
            }
          ]
        },
        islamicTitle: 'Islamic (Swap-Free) Account',
        islamicDescription: 'Experience Shariah-compliant trading with no overnight swaps and access to our full suite of products.',
        demoTitle: 'Practice with a Demo Account',
        demoDescription: 'Sharpen your strategy with virtual funds, real market data, and guided webinars every week.',
        fundingTitle: 'Deposits & Withdrawals',
        fundingDescription: 'Use UPI, IMPS, RTGS, NetBanking, or international cards. Enjoy lightning-fast processing and no hidden fees.'
      },
      partnerships: {
        title: 'Scale Faster with OnsaFX Partnerships',
        subtitle:
          'Whether you are an Introducing Broker, educator, or fintech brand, we back you with transparent rebates and marketing support.',
        ibTitle: 'IB Partner Program',
        ibPoints: [
          'Multi-tier rebates with real-time tracking dashboard',
          'Onboarding kits, webinar content, and co-branded creatives',
          'Dedicated partner managers across India and Africa'
        ],
        africaTitle: 'Onsa Africa Program',
        africaDescription:
          'Collaborate on regional events, CSR initiatives, and football sponsorships that build community trust.'
      },
      sponsorships: {
        title: 'Sponsorships & Community Impact',
        subtitle:
          'OnsaFX proudly supports Getafe CF and regional programmes that champion discipline, teamwork, and financial literacy.',
        cards: [
          {
            title: 'Getafe CF Partnership',
            description: 'Exclusive matchday experiences, branded training kits, and analytics sessions with La Liga professionals.'
          },
          {
            title: 'Onsa Africa Grassroots',
            description: 'Community football clinics, youth scholarships, and CSR projects across Johannesburg and Nairobi.'
          },
          {
            title: 'India Financial Literacy Tours',
            description: 'City workshops in Mumbai, Delhi, and Bengaluru focused on risk management and disciplined trading.'
          }
        ]
      },
      journey: {
        title: 'Choose Where to Go Next',
        cards: [
          {
            title: 'Why Traders Choose OnsaFX',
            description: 'Discover our regulation, awards, and the technology stack that powers every order.'
          },
          {
            title: 'Fund Your Account',
            description: 'Step-by-step funding guides for UPI, NetBanking, and international transfers.'
          },
          {
            title: 'Speak with an Expert',
            description: 'Connect with our multilingual desk on WhatsApp, email, or phone 24/5.'
          },
          {
            title: 'Compare Account Types',
            description: 'Analyze spreads, leverage, and benefits side by side before you decide.'
          }
        ]
      },
      security: {
        title: 'Security of Funds Comes First',
        subtitle:
          'Client money is held in segregated South African bank accounts, monitored under FSCA regulation, and protected with additional insurance coverage.',
        bullets: [
          'Tier-1 banking partners with daily reconciliation',
          'Negative balance protection on every retail account',
          'Civil liability insurance up to $1 million'
        ]
      },
      legalSection: {
        title: 'Legal & Compliance Library',
        subtitle: 'Download our regulatory disclosures and policies to stay informed about your trading relationship.',
        items: [
          {
            title: 'Risk Disclosure & Warning Notice',
            description: 'Understand leveraged trading risks, market volatility, and capital protection expectations.'
          },
          {
            title: 'Preventing Money Laundering',
            description: 'Learn about our KYC, AML, and transaction monitoring obligations under FSCA rules.'
          },
          {
            title: 'Privacy Policy',
            description: 'See how we safeguard your personal data under POPIA and GDPR frameworks.'
          },
          {
            title: 'Terms & Conditions',
            description: 'Review account agreements covering pricing, leverage, dispute resolution, and client duties.'
          }
        ],
        cta: 'Download Compliance Documents'
      },
      awards: {
        title: 'Awards for Trust, Chosen by Traders',
        subtitle:
          'Global recognition for transparency, service quality, and customer satisfaction.',
        items: [
          'Best Emerging Broker - MENA & India 2024',
          'Most Trusted FSCA-Regulated Broker 2023',
          'Best IB Support Program 2024'
        ]
      },
      payments: {
        title: 'Payment Solutions Built for Speed',
        subtitle:
          'Enjoy instant INR deposits and fast withdrawals with trusted banks and fintech partners.',
        methods: ['UPI', 'IMPS', 'RTGS/NEFT', 'NetBanking', 'Visa', 'Mastercard', 'Skrill', 'Neteller'],
        processing: 'Most withdrawals processed within a few working hours.'
      },
      finalCta: {
        title: 'Ready to Trade Your Edge?',
        subtitle: 'Open an account in minutes, access deep liquidity, and start trading with confidence.',
        primary: 'Open Live Account',
        secondary: 'Talk to Us'
      },
      footer: {
        rights: '© {{year}} OnsaFX. All rights reserved.',
        disclaimer: 'OnsaFX is the trading name of Onsa Capital (Pty) Ltd, regulated by the Financial Sector Conduct Authority (FSCA) of South Africa.'
      }
    }
  },
  hi: {
    translation: {
      languageName: 'हिन्दी',
      nav: {
        company: 'कंपनी',
        trading: 'ट्रेडिंग',
        accounts: 'अकाउंट्स',
        platforms: 'प्लेटफॉर्म्स',
        partnerships: 'पार्टनरशिप्स',
        learning: 'लर्निंग सेंटर',
        legal: 'कानूनी',
        support: 'संपर्क / सपोर्ट',
        companyItems: {
          about: 'हमारे बारे में',
          awards: 'अवार्ड्स व पहचान',
          license: 'लाइसेंस व रेगुलेशन',
          funds: 'फंड सुरक्षा',
          nbp: 'नेगेटिव बैलेंस प्रोटेक्शन',
          sponsorships: 'स्पॉन्सरशिप्स'
        },
        tradingItems: {
          instruments: 'सभी इंस्ट्रूमेंट्स',
          forex: 'करेंसी पेयर्स (फॉरेक्स)',
          commodities: 'कमोडिटीज़',
          indices: 'इंडाइसेस',
          shares: 'शेयर (स्टॉक्स)',
          advantages: 'ट्रेडिंग फायदे',
          spreads: 'स्प्रेड्स व कंडीशंस',
          quotes: 'लाइव कोट्स'
        },
        accountItems: {
          types: 'अकाउंट प्रकार',
          islamic: 'इस्लामिक अकाउंट',
          demo: 'डेमो अकाउंट',
          funding: 'डिपॉज़िट व विदड्रॉल'
        },
        platformItems: {
          overview: 'OnsaFX प्लेटफॉर्म ओवरव्यू',
          mt5: 'मेटाट्रेडर 5',
          web: 'वेबट्रेडर'
        },
        partnerItems: {
          ib: 'IB पार्टनर प्रोग्राम',
          africa: 'Onsa अफ्रीका प्रोग्राम'
        },
        learningItems: {
          overview: 'लर्निंग सेंटर (ओवरव्यू)',
          insights: 'इनसाइट्स / मार्केट विश्लेषण'
        },
        legalItems: {
          risk: 'जोखिम प्रकटीकरण व चेतावनी',
          aml: 'मनी लॉन्ड्रिंग रोकथाम',
          privacy: 'प्राइवेसी नीति',
          terms: 'नियम व शर्तें'
        },
        supportItems: {
          contact: 'हमसे संपर्क करें'
        }
      },
      hero: {
        badge: 'गेटाफे CF के आधिकारिक पार्टनर',
        title: 'ग्लोबल मार्केट्स ट्रेड करें, भारतीय भरोसे के साथ',
        subtitle:
          '20,000+ ट्रेडर्स का भरोसा – इंस्टैंट INR फंडिंग, 24x5 लोकल सपोर्ट और इंस्टीट्यूशनल प्राइसिंग अब आपके लिए।',
        bulletOne: 'FSCA-रेगुलेटेड ब्रोकर्स, सेग्रेगेटेड क्लाइंट फंड्स',
        bulletTwo: 'MetaTrader 5 व OnsaFX WebTrader पर तेज़ एक्ज़ीक्यूशन',
        bulletThree: 'तुरंत डिपॉज़िट, तेज़ विदड्रॉल, मल्टीलिंगुअल सपोर्ट',
        primaryCta: 'ट्रेडिंग शुरू करें',
        secondaryCta: 'प्लेटफॉर्म देखें',
        statClients: 'सक्रिय ट्रेडर्स',
        statCountries: 'सेवित देश',
        statExecution: 'औसत एक्ज़ीक्यूशन स्पीड'
      },
      markets: {
        title: 'भारतीय निवेशकों के लिए शीर्ष मार्केट्स',
        subtitle:
          'इंडियन सेशन के हिसाब से डिज़ाइन की गई प्राइसिंग और टूल्स। लाइट या डार्क मोड, जैसा आप चाहें।',
        forexTitle: 'फॉरेक्स व करंसी पेयर्स',
        forexDescription: 'USD/INR, EUR/INR सहित 60+ पेयर्स – टियर-1 लिक्विडिटी और कड़े स्प्रेड्स।',
        commoditiesTitle: 'कमोडिटीज़',
        commoditiesDescription: 'सोना, चांदी, कच्चा तेल व अन्य कमोडिटीज़ पर संस्थागत स्तर के स्प्रेड्स।',
        indicesTitle: 'इंडाइसेस',
        indicesDescription: 'निफ्टी50, SGX निफ्टी, US30 और ग्लोबल इंडाइसेस पर साफ़ शुल्क संरचना।',
        sharesTitle: 'शेयर व CFDs',
        sharesDescription: 'रिलायंस, TCS, Apple, Tesla जैसे ब्लू-चिप शेयरों तक फ्रैक्शनल लॉट्स के साथ पहुंच।',
        advantagesTitle: 'हमारे ट्रेडिंग फायदे',
        advantagesPoints: [
          '0.2 पिप्स से शुरू स्प्रेड्स',
          'डीप लिक्विडिटी और स्मार्ट ऑर्डर रूटिंग',
          '24/5 डीलिंग डेस्क व व्हाट्सऐप सपोर्ट',
          'NBP सहित उन्नत रिस्क टूल्स'
        ]
      },
      liveQuotes: {
        title: 'लाइव कोट्स इंटरफ़ेस',
        subtitle: 'फॉरेक्स, कमोडिटी और इंडाइसेस के दाम हर 0.5 सेकंड में अपडेट होते देखें।',
        cta: 'लाइव कोट्स देखें'
      },
      trust: {
        title: 'भरोसे और प्रदर्शन से बना ब्रोकरेज',
        subtitle:
          'दक्षिण अफ्रीकी रेगुलेशन और भारतीय मार्केट ज्ञान का मेल – हर ट्रेड पर भरोसा।',
        clients: 'वैश्विक ट्रेडर्स',
        deposits: 'औसत दैनिक INR डिपॉज़िट',
        uptime: 'प्लेटफॉर्म अपटाइम',
        protection: 'बीमा सुरक्षा'
      },
      learning: {
        title: 'सीखें और समझदारी से ट्रेड करें',
        subtitle:
          'सरल लेसन, हिंदी व अंग्रेजी में लाइव एनालिसिस, और स्ट्रैटजी टेम्प्लेट जो तुरंत काम करें।',
        categories: [
          {
            title: 'गाइडेड कोर्सेज़',
            description: 'फॉरेक्स बेसिक्स, प्राइस ऐक्शन और रिस्क प्लानिंग पर चरणबद्ध मॉड्यूल्स।'
          },
          {
            title: 'लाइव मार्केट इनसाइट्स',
            description: 'करेंसी, कमोडिटी और इंडाइसेस पर रोज़ का विश्लेषण – इंडियन सेशन के अनुरूप।'
          },
          {
            title: 'टूल्स व टेम्प्लेट्स',
            description: 'डाउनलोड करने योग्य ट्रेडिंग प्लान, MT5 इंडिकेटर्स और जर्नलिंग चेकलिस्ट।'
          }
        ],
        cta: 'लर्निंग सेंटर देखें'
      },
      platforms: {
        title: 'सटीकता के लिए बने प्लेटफॉर्म',
        subtitle:
          'OnsaFX प्लेटफॉर्म, MetaTrader 5 और WebTrader के बीच सहजता से स्विच करें – सिंक्ड लेआउट, कस्टम वर्कस्पेस और तेज़ एक्ज़ीक्यूशन के साथ।',
        cards: [
          {
            title: 'OnsaFX प्लेटफॉर्म',
            description: 'पर्सनल वॉचलिस्ट बनाएं, इंडियन मार्केट टाइमिंग मॉनिटर करें और वन-क्लिक ट्रेडिंग से ऑर्डर मैनेज करें।'
          },
          {
            title: 'MetaTrader 5',
            description: 'एडवांस्ड चार्टिंग, एल्गोरिदमिक ट्रेडिंग और iOS/Android मोबाइल ऐप्स का लाभ लें।'
          },
          {
            title: 'WebTrader',
            description: 'किसी भी ब्राउज़र से सुरक्षित ट्रेड करें – इंस्टॉलेशन की ज़रूरत नहीं, त्वरित पोर्टफोलियो चेक के लिए बेहतरीन।'
          }
        ],
        highlights: [
          'NSE, BSE और ग्लोबल मार्केट ओपन के अनुरूप सेशन टाइमर',
          'डेप्थ ऑफ मार्केट, पार्टियल क्लोज़ और ट्रेड एनालिटिक्स डैशबोर्ड',
          'रियल-टाइम रिस्क अलर्ट और परफॉर्मेंस जर्नलिंग'
        ]
      },
      accounts: {
        title: 'आपकी ट्रेडिंग यात्रा के लिए अकाउंट विकल्प',
        subtitle:
          'जो स्टाइल आप अपनाते हैं, उसी के हिसाब से अकाउंट चुनें। सभी अकाउंट्स में 24/5 सपोर्ट और इंस्टैंट INR फंडिंग शामिल।',
        table: {
          headers: ['अकाउंट', 'किसके लिए', 'स्प्रेड्स से', 'कमीशन', 'मुख्य फायदे'],
          rows: [
            {
              name: 'स्टैंडर्ड',
              ideal: 'मार्केट समझ रहे नए ट्रेडर्स',
              spreads: '0.8 पिप्स',
              commission: 'शून्य',
              highlights: 'माइक्रो लॉट्स · इंस्टैंट INR डिपॉज़िट · MT5 + वेबट्रेडर'
            },
            {
              name: 'प्रो',
              ideal: 'एक्टिव डे ट्रेडर्स व स्कैल्पर्स',
              spreads: '0.3 पिप्स',
              commission: '$3 प्रति साइड',
              highlights: 'रॉ स्प्रेड्स · VPS तैयार · प्राथमिकता सपोर्ट'
            },
            {
              name: 'एलीट',
              ideal: 'हाई-वॉल्यूम व संस्थागत डेस्क',
              spreads: '0.0 पिप्स',
              commission: '$2 प्रति साइड',
              highlights: 'कस्टम लिक्विडिटी · समर्पित मैनेजर · सेग्रेगेटेड अकाउंट्स'
            }
          ]
        },
        islamicTitle: 'इस्लामिक (स्वैप-फ्री) अकाउंट',
        islamicDescription: 'शरिया-अनुपालन ट्रेडिंग – बिना ओवरनाइट स्वैप के सभी प्रोडक्ट्स तक पहुंच।',
        demoTitle: 'डेमो अकाउंट पर अभ्यास',
        demoDescription: 'वर्चुअल फंड्स, रियल मार्केट डेटा और साप्ताहिक वेबिनार से रणनीति तेज़ करें।',
        fundingTitle: 'डिपॉज़िट व विदड्रॉल',
        fundingDescription: 'UPI, IMPS, RTGS, नेटबैंकिंग या कार्ड – तेज़ प्रोसेसिंग और कोई छुपा शुल्क नहीं।'
      },
      partnerships: {
        title: 'OnsaFX पार्टनरशिप के साथ तेज़ी से बढ़ें',
        subtitle:
          'चाहे आप IB हों, एजुकेटर या फिनटेक ब्रांड – हम पारदर्शी रिबेट्स और मार्केटिंग सपोर्ट देते हैं।',
        ibTitle: 'IB पार्टनर प्रोग्राम',
        ibPoints: [
          'मल्टी-टियर रिबेट्स व रियल-टाइम डैशबोर्ड',
          'ऑनबोर्डिंग किट, वेबिनार कंटेंट और को-ब्रांडेड क्रिएटिव्स',
          'भारत व अफ्रीका में समर्पित पार्टनर मैनेजर'
        ],
        africaTitle: 'Onsa अफ्रीका प्रोग्राम',
        africaDescription:
          'क्षेत्रीय इवेंट्स, CSR पहल और फुटबॉल स्पॉन्सरशिप पर सहयोग जो भरोसा बनाती हैं।'
      },
      sponsorships: {
        title: 'स्पॉन्सरशिप और सामुदायिक पहल',
        subtitle:
          'OnsaFX को Getafe CF और भारत-अफ्रीका की पहलों का समर्थन करने पर गर्व है जो अनुशासन, टीमवर्क और वित्तीय साक्षरता को बढ़ाती हैं।',
        cards: [
          {
            title: 'Getafe CF पार्टनरशिप',
            description: 'ला लीगा प्रोफेशनल्स के साथ एक्सक्लूसिव मैचडे अनुभव, ब्रांडेड ट्रेनिंग किट और एनालिटिक्स सत्र।'
          },
          {
            title: 'Onsa अफ्रीका ग्रासरूट',
            description: 'जोहान्सबर्ग और नैरोबी में कम्युनिटी फुटबॉल क्लीनिक्स, युवा छात्रवृत्ति और CSR प्रोजेक्ट्स।'
          },
          {
            title: 'इंडिया फाइनेंशियल लिटरेसी टूर',
            description: 'मुंबई, दिल्ली और बेंगलुरु में जोखिम प्रबंधन व अनुशासित ट्रेडिंग पर केंद्रित कार्यशालाएं।'
          }
        ]
      },
      journey: {
        title: 'अगला कदम चुनें',
        cards: [
          {
            title: 'OnsaFX क्यों चुनें',
            description: 'हमारे रेगुलेशन, अवार्ड्स और टेक्नोलॉजी स्टैक को जानें।'
          },
          {
            title: 'अकाउंट फंड करें',
            description: 'UPI, नेटबैंकिंग और अंतरराष्ट्रीय ट्रांसफर के लिए स्टेप-बाय-स्टेप गाइड।'
          },
          {
            title: 'एक्सपर्ट से बात करें',
            description: '24/5 मल्टीलिंगुअल टीम से WhatsApp, ईमेल या फोन पर जुड़ें।'
          },
          {
            title: 'अकाउंट तुलना देखें',
            description: 'स्प्रेड्स, लीवरेज और बेनिफिट्स को साथ में तुलना करें।'
          }
        ]
      },
      security: {
        title: 'फंड सुरक्षा हमारी प्राथमिकता',
        subtitle:
          'क्लाइंट फंड्स दक्षिण अफ्रीका के सेग्रेगेटेड बैंक अकाउंट्स में रखे जाते हैं और अतिरिक्त बीमा से सुरक्षित हैं।',
        bullets: [
          'टियर-1 बैंकिंग पार्टनर्स व दैनिक रिकंसिलिएशन',
          'हर रिटेल अकाउंट पर नेगेटिव बैलेंस प्रोटेक्शन',
          '10 लाख डॉलर तक सिविल लायबिलिटी बीमा'
        ]
      },
      legalSection: {
        title: 'कानूनी व कंप्लायंस दस्तावेज़',
        subtitle: 'हमारे रेगुलेटरी खुलासे और नीतियां डाउनलोड करें ताकि हर जानकारी पारदर्शी रहे।',
        items: [
          {
            title: 'जोखिम प्रकटीकरण व चेतावनी',
            description: 'लेवरेज्ड ट्रेडिंग के जोखिम, वोलैटिलिटी और कैपिटल सुरक्षा अपेक्षाओं को समझें।'
          },
          {
            title: 'मनी लॉन्ड्रिंग रोकथाम',
            description: 'FSCA नियमों के तहत हमारे KYC, AML और ट्रांज़ैक्शन मॉनिटरिंग की प्रक्रिया जानें।'
          },
          {
            title: 'प्राइवेसी नीति',
            description: 'POPIA और GDPR ढांचे के तहत आपके डेटा की सुरक्षा कैसे की जाती है।'
          },
          {
            title: 'नियम व शर्तें',
            description: 'प्राइसिंग, लीवरेज, विवाद समाधान और क्लाइंट दायित्वों से जुड़े समझौते पढ़ें।'
          }
        ],
        cta: 'कंप्लायंस डॉक्यूमेंट डाउनलोड करें'
      },
      awards: {
        title: 'भरोसेमंद अवार्ड्स, ट्रेडर्स की पसंद',
        subtitle:
          'पारदर्शिता, सेवा गुणवत्ता और संतुष्टि के लिए वैश्विक पहचान।',
        items: [
          'बेस्ट इमर्जिंग ब्रोकर्स - MENA व इंडिया 2024',
          'मोस्ट ट्रस्टेड FSCA-रेगुलेटेड ब्रोकर्स 2023',
          'बेस्ट IB सपोर्ट प्रोग्राम 2024'
        ]
      },
      payments: {
        title: 'स्पीड के लिए बने पेमेंट सॉल्यूशंस',
        subtitle:
          'इंस्टैंट INR डिपॉज़िट और तेज़ विदड्रॉल – भरोसेमंद बैंक व फिनटेक पार्टनर्स के साथ।',
        methods: ['UPI', 'IMPS', 'RTGS/NEFT', 'नेटबैंकिंग', 'Visa', 'Mastercard', 'Skrill', 'Neteller'],
        processing: 'ज़्यादातर विदड्रॉल कुछ ही घंटों में प्रोसेस हो जाते हैं।'
      },
      finalCta: {
        title: 'क्या आप अपना एज ट्रेड करने के लिए तैयार हैं?',
        subtitle: 'कुछ ही मिनटों में अकाउंट खोलें, गहरी लिक्विडिटी पाएं और आत्मविश्वास से ट्रेड करें।',
        primary: 'लाइव अकाउंट खोलें',
        secondary: 'हमसे बात करें'
      },
      footer: {
        rights: '© {{year}} OnsaFX. सर्वाधिकार सुरक्षित।',
        disclaimer: 'OnsaFX, Onsa Capital (Pty) Ltd का ट्रेडिंग नाम है, जिसे दक्षिण अफ्रीका की FSCA द्वारा नियंत्रित किया जाता है।'
      }
    }
  },
  ar: {
    translation: {
      languageName: 'العربية',
      nav: {
        company: 'الشركة',
        trading: 'التداول',
        accounts: 'الحسابات',
        platforms: 'المنصات',
        partnerships: 'الشراكات',
        learning: 'مركز التعلم',
        legal: 'قانوني',
        support: 'اتصل بنا / الدعم',
        companyItems: {
          about: 'نبذة عنا',
          awards: 'الجوائز والتكريم',
          license: 'التراخيص والرقابة',
          funds: 'أمان الأموال',
          nbp: 'حماية الرصيد السلبي',
          sponsorships: 'الرعايات'
        },
        tradingItems: {
          instruments: 'جميع الأدوات',
          forex: 'أزواج العملات (فوركس)',
          commodities: 'السلع',
          indices: 'المؤشرات',
          shares: 'الأسهم والعقود مقابل الفروقات',
          advantages: 'مزايا التداول',
          spreads: 'الفروقات والشروط',
          quotes: 'أسعار حية'
        },
        accountItems: {
          types: 'أنواع الحسابات',
          islamic: 'حساب إسلامي',
          demo: 'حساب تجريبي',
          funding: 'الإيداع والسحب'
        },
        platformItems: {
          overview: 'نظرة عامة على منصة OnsaFX',
          mt5: 'ميتاتريدر 5',
          web: 'منصة الويب'
        },
        partnerItems: {
          ib: 'برنامج الوسيط المعرف',
          africa: 'برنامج أونسا إفريقيا'
        },
        learningItems: {
          overview: 'نظرة عامة على مركز التعلم',
          insights: 'رؤى / تحليلات السوق'
        },
        legalItems: {
          risk: 'إفصاح المخاطر والتنبيه',
          aml: 'مكافحة غسل الأموال',
          privacy: 'سياسة الخصوصية',
          terms: 'الأحكام والشروط'
        },
        supportItems: {
          contact: 'اتصل بنا'
        }
      },
      hero: {
        badge: 'شريك رسمي لنادي خيتافي',
        title: 'تداول الأسواق العالمية بثقة وروح هندية',
        subtitle:
          'سعر مؤسسي، تمويل فوري بالروبية، ودعم محلي متوفر 24/5 لآلاف المتداولين حول العالم.',
        bulletOne: 'وسيط خاضع لرقابة FSCA مع أموال عملاء مفصولة',
        bulletTwo: 'تنفيذ فائق السرعة على MT5 و OnsaFX WebTrader',
        bulletThree: 'إيداعات فورية بالروبية وسحوبات سريعة ودعم بلغات متعددة',
        primaryCta: 'ابدأ التداول',
        secondaryCta: 'استكشف المنصات',
        statClients: 'متداولون نشطون',
        statCountries: 'دول نخدمها',
        statExecution: 'متوسط سرعة التنفيذ'
      },
      markets: {
        title: 'أفضل الأسواق للمتداولين الطموحين',
        subtitle:
          'اغتنم الفرص العالمية مع تسعير متوافق مع جلسات الهند وانتقل بين الوضعين الفاتح والداكن بسهولة.',
        forexTitle: 'فوركس وأزواج العملات',
        forexDescription: 'تداول USD/INR و EUR/INR وأكثر من 60 زوجًا رئيسيًا وثانويًا ونادرًا.',
        commoditiesTitle: 'السلع',
        commoditiesDescription: 'تحرك مع الذهب والفضة والنفط والسلع اللينة بفروقات مؤسسية.',
        indicesTitle: 'المؤشرات',
        indicesDescription: 'تداول Nifty50 و SGX Nifty و US30 والمؤشرات العالمية بشفافية كاملة.',
        sharesTitle: 'الأسهم والعقود مقابل الفروقات',
        sharesDescription: 'وصول إلى أسهم رائدة مثل Reliance و TCS و Apple و Tesla بأحجام مرنة.',
        advantagesTitle: 'مزايا التداول لدينا',
        advantagesPoints: [
          'فروقات تبدأ من 0.2 نقطة',
          'سيولة عميقة وتوجيه ذكي للأوامر',
          'دعم عبر الهاتف وواتساب على مدار 24/5',
          'أدوات مخاطر متقدمة مع حماية الرصيد السلبي'
        ]
      },
      liveQuotes: {
        title: 'واجهة الأسعار الحية',
        subtitle: 'تابع أسعار الفوركس والسلع والمؤشرات بتحديث كل 0.5 ثانية.',
        cta: 'فتح منصة الأسعار الحية'
      },
      trust: {
        title: 'وسيط مبني على الثقة والأداء',
        subtitle:
          'نجمع بين الرقابة الجنوب أفريقية وخبرة السوق الهندية لتمنحك الثقة في كل صفقة.',
        clients: 'متداولون حول العالم',
        deposits: 'متوسط الإيداعات اليومية بالروبية',
        uptime: 'جاهزية المنصة',
        protection: 'تغطية تأمينية'
      },
      learning: {
        title: 'ابدأ التعلم وارتقِ بتداولك',
        subtitle:
          'دروس مبسطة، وتحليلات مباشرة باللغتين الهندية والإنجليزية، وقوالب استراتيجية جاهزة للتطبيق.',
        categories: [
          {
            title: 'دورات موجهة',
            description: 'وحدات منظمة تغطي أساسيات الفوركس والسعر وإدارة المخاطر.'
          },
          {
            title: 'رؤى السوق المباشرة',
            description: 'تعليق يومي على العملات والسلع والمؤشرات بما يناسب جلسات الهند.'
          },
          {
            title: 'أدوات وقوالب',
            description: 'خطط تداول قابلة للتحميل ومؤشرات MT5 وقوائم متابعة.'
          }
        ],
        cta: 'استكشف مركز التعلم'
      },
      platforms: {
        title: 'منصات مصممة للدقة',
        subtitle:
          'تنقل بسلاسة بين منصة OnsaFX و MetaTrader 5 و WebTrader مع تخطيطات متزامنة ومساحات عمل مخصصة وتنفيذ فائق السرعة.',
        cards: [
          {
            title: 'منصة OnsaFX',
            description: 'أنشئ قوائم مراقبة مخصصة، راقب جلسات الهند، ونفذ الأوامر بضغطة واحدة.'
          },
          {
            title: 'MetaTrader 5',
            description: 'استمتع بالرسوم المتقدمة والتداول الآلي وتطبيقات الهواتف على iOS و Android.'
          },
          {
            title: 'WebTrader',
            description: 'تداول بأمان من أي متصفح دون تثبيت، مثالي للمتابعة السريعة للمحفظة.'
          }
        ],
        highlights: [
          'مؤقتات جلسات متوافقة مع NSE و BSE والأسواق العالمية',
          'عمق السوق وإغلاق جزئي ولوحات تحليلات للتداول',
          'تنبيهات مخاطر فورية وتوثيق للأداء'
        ]
      },
      accounts: {
        title: 'أنواع حسابات تناسب رحلتك',
        subtitle:
          'اختر الحساب الذي يناسب أسلوبك ويمكنك الترقية في أي وقت. جميع الحسابات تشمل دعمًا بلغات متعددة وتمويلًا فوريًا.',
        table: {
          headers: ['الحساب', 'مثالي لـ', 'الفروقات من', 'العمولة', 'أهم المزايا'],
          rows: [
            {
              name: 'ستاندرد',
              ideal: 'المتداولون الجدد',
              spreads: '0.8 نقطة',
              commission: 'بدون عمولة',
              highlights: 'أحجام ميكرو · تمويل فوري · MT5 + منصة الويب'
            },
            {
              name: 'برو',
              ideal: 'المتداولون النشطون والسكلابرز',
              spreads: '0.3 نقطة',
              commission: '3 دولارات لكل جانب',
              highlights: 'فروقات خام · جاهز لخادم VPS · دعم أولوية'
            },
            {
              name: 'إيليت',
              ideal: 'أصحاب الأحجام الكبيرة والمؤسسات',
              spreads: '0.0 نقطة',
              commission: '2 دولار لكل جانب',
              highlights: 'سيولة مخصصة · مدير حساب · حسابات مفصولة'
            }
          ]
        },
        islamicTitle: 'حساب إسلامي بدون فوائد',
        islamicDescription: 'تداول متوافق مع الشريعة دون فوائد تبييت مع الوصول الكامل إلى منتجاتنا.',
        demoTitle: 'جرّب بحساب تجريبي',
        demoDescription: 'تدرب بأموال افتراضية وبيانات حقيقية مع ندوات أسبوعية.',
        fundingTitle: 'الإيداع والسحب',
        fundingDescription: 'استخدم UPI و IMPS و RTGS وبطاقات دولية مع معالجة سريعة وشفافة.'
      },
      partnerships: {
        title: 'نمِّ أعمالك مع شراكات OnsaFX',
        subtitle:
          'سواء كنت وسيطًا معرفًا أو معلمًا أو علامة تجارية، نوفر لك عمولات واضحة ودعمًا تسويقيًا.',
        ibTitle: 'برنامج الوسيط المعرف',
        ibPoints: [
          'عمولات متعددة المستويات مع لوحة متابعة لحظية',
          'مواد تأهيلية وندوات ومحتوى مشترك العلامة',
          'مديرو شراكات في الهند وأفريقيا'
        ],
        africaTitle: 'برنامج أونسا إفريقيا',
        africaDescription:
          'تعاون في الفعاليات الإقليمية ومبادرات المسؤولية الاجتماعية ورعايات كرة القدم لبناء الثقة.'
      },
      sponsorships: {
        title: 'الرعايات والأثر المجتمعي',
        subtitle:
          'تفخر OnsaFX بدعم نادي خيتافي والمبادرات الإقليمية التي تعزز الانضباط وروح الفريق والتثقيف المالي في الهند وأفريقيا.',
        cards: [
          {
            title: 'شراكة خيتافي CF',
            description: 'تجارب يوم المباراة، أطقم تدريب مشتركة الهوية، وجلسات تحليل مع محترفي الدوري الإسباني.'
          },
          {
            title: 'مبادرات أونسا إفريقيا',
            description: 'عيادات كرة القدم المجتمعية، منح شبابية، ومشاريع مسؤولية اجتماعية في جوهانسبرغ ونيروبي.'
          },
          {
            title: 'جولات التثقيف المالي في الهند',
            description: 'ورش عمل في مومباي ونيودلهي وبنغالورو تركّز على إدارة المخاطر والتداول المنضبط.'
          }
        ]
      },
      journey: {
        title: 'اختر خطوتك التالية',
        cards: [
          {
            title: 'لماذا يختار المتداولون OnsaFX',
            description: 'تعرف على تراخيصنا وجوائزنا والتقنية التي تدعم أوامرك.'
          },
          {
            title: 'موّل حسابك',
            description: 'دليل خطوة بخطوة لعمليات UPI والتحويلات المصرفية والدولية.'
          },
          {
            title: 'تواصل مع خبير',
            description: 'تواصل مع فريقنا متعدد اللغات عبر واتساب أو البريد أو الهاتف.'
          },
          {
            title: 'قارن أنواع الحسابات',
            description: 'قارن الفروقات والرافعة والمزايا قبل اتخاذ القرار.'
          }
        ]
      },
      security: {
        title: 'أمان أموالك أولويتنا',
        subtitle:
          'تُحفظ أموال العملاء في حسابات مصرفية منفصلة بجنوب إفريقيا وتتم مراقبتها تحت إشراف FSCA مع تأمين إضافي.',
        bullets: [
          'شراكات مع بنوك من الفئة الأولى وتسوية يومية',
          'حماية الرصيد السلبي لجميع حسابات الأفراد',
          'تأمين مسؤولية مدنية حتى مليون دولار'
        ]
      },
      legalSection: {
        title: 'مكتبة السياسات والامتثال',
        subtitle: 'قم بتحميل سياساتنا وإفصاحاتنا التنظيمية للاطلاع الكامل على التزاماتنا تجاهك.',
        items: [
          {
            title: 'إفصاح المخاطر والتنبيه',
            description: 'تعرّف على مخاطر التداول بالرافعة، تقلبات السوق، وتوقعات حماية رأس المال.'
          },
          {
            title: 'مكافحة غسل الأموال',
            description: 'اطلع على إجراءات اعرف عميلك، مكافحة غسل الأموال، ومراقبة المعاملات وفق لوائح FSCA.'
          },
          {
            title: 'سياسة الخصوصية',
            description: 'كيف نحمي بياناتك وفق تشريعات POPIA و GDPR.'
          },
          {
            title: 'الأحكام والشروط',
            description: 'راجع اتفاقيات الحساب بما يشمل التسعير والرافعة وحل النزاعات وواجبات العميل.'
          }
        ],
        cta: 'تحميل مستندات الامتثال'
      },
      awards: {
        title: 'جوائز مبنية على الثقة',
        subtitle:
          'اعتراف عالمي بالشفافية وجودة الخدمة ورضا العملاء.',
        items: [
          'أفضل وسيط ناشئ - الشرق الأوسط والهند 2024',
          'أكثر وسيط خاضع لرقابة FSCA موثوقًا 2023',
          'أفضل برنامج دعم للوسطاء المعرفين 2024'
        ]
      },
      payments: {
        title: 'حلول دفع سريعة',
        subtitle:
          'استمتع بإيداعات فورية بالروبية وسحوبات سريعة عبر بنوك وشركاء موثوقين.',
        methods: ['UPI', 'IMPS', 'RTGS/NEFT', 'الخدمات المصرفية عبر الإنترنت', 'Visa', 'Mastercard', 'Skrill', 'Neteller'],
        processing: 'معظم السحوبات تتم خلال ساعات عمل قليلة.'
      },
      finalCta: {
        title: 'جاهز لتداول ميزتك؟',
        subtitle: 'افتح حسابًا خلال دقائق، وادخل إلى سيولة عميقة، وتداول بثقة.',
        primary: 'افتح حسابًا حقيقيًا',
        secondary: 'تواصل معنا'
      },
      footer: {
        rights: '© {{year}} OnsaFX. جميع الحقوق محفوظة.',
        disclaimer: 'OnsaFX هو الاسم التجاري لشركة Onsa Capital (Pty) Ltd الخاضعة لرقابة هيئة FSCA في جنوب إفريقيا.'
      }
    }
  },
  vi: {
    translation: {
      languageName: 'Tiếng Việt',
      nav: {
        company: 'Công ty',
        trading: 'Giao dịch',
        accounts: 'Tài khoản',
        platforms: 'Nền tảng',
        partnerships: 'Đối tác',
        learning: 'Trung tâm học tập',
        legal: 'Pháp lý',
        support: 'Liên hệ / Hỗ trợ',
        companyItems: {
          about: 'Về chúng tôi',
          awards: 'Giải thưởng & Vinh danh',
          license: 'Giấy phép & Quản lý',
          funds: 'An toàn vốn',
          nbp: 'Bảo vệ số dư âm',
          sponsorships: 'Tài trợ'
        },
        tradingItems: {
          instruments: 'Tất cả sản phẩm',
          forex: 'Cặp tiền tệ (Forex)',
          commodities: 'Hàng hóa',
          indices: 'Chỉ số',
          shares: 'Cổ phiếu & CFD',
          advantages: 'Ưu thế giao dịch',
          spreads: 'Spread & Điều kiện',
          quotes: 'Báo giá trực tuyến'
        },
        accountItems: {
          types: 'Loại tài khoản',
          islamic: 'Tài khoản Hồi giáo',
          demo: 'Tài khoản Demo',
          funding: 'Nạp & Rút tiền'
        },
        platformItems: {
          overview: 'Tổng quan nền tảng OnsaFX',
          mt5: 'MetaTrader 5',
          web: 'WebTrader'
        },
        partnerItems: {
          ib: 'Chương trình IB',
          africa: 'Chương trình Onsa Africa'
        },
        learningItems: {
          overview: 'Tổng quan trung tâm học tập',
          insights: 'Thông tin & Phân tích thị trường'
        },
        legalItems: {
          risk: 'Cảnh báo & công bố rủi ro',
          aml: 'Phòng chống rửa tiền',
          privacy: 'Chính sách bảo mật',
          terms: 'Điều khoản & Điều kiện'
        },
        supportItems: {
          contact: 'Liên hệ chúng tôi'
        }
      },
      hero: {
        badge: 'Đối tác tự hào của Getafe CF',
        title: 'Giao dịch toàn cầu với sự tin cậy chuẩn Ấn Độ',
        subtitle:
          'Định giá cấp tổ chức, nạp rút INR tức thì và hỗ trợ địa phương 24x5 cho hơn 20.000 nhà giao dịch.',
        bulletOne: 'Môi giới chịu sự quản lý của FSCA với tài khoản tách biệt',
        bulletTwo: 'Khớp lệnh siêu nhanh trên MetaTrader 5 & OnsaFX WebTrader',
        bulletThree: 'Nạp INR tức thì, rút nhanh, hỗ trợ đa ngôn ngữ',
        primaryCta: 'Bắt đầu giao dịch',
        secondaryCta: 'Khám phá nền tảng',
        statClients: 'Nhà giao dịch hoạt động',
        statCountries: 'Quốc gia phục vụ',
        statExecution: 'Tốc độ khớp lệnh TB'
      },
      markets: {
        title: 'Thị trường hàng đầu cho nhà giao dịch Ấn Độ',
        subtitle:
          'Tận dụng cơ hội toàn cầu với mức giá phù hợp giờ giao dịch Ấn Độ. Chuyển đổi chế độ sáng/tối chỉ bằng một cú nhấp.',
        forexTitle: 'Forex & Cặp tiền',
        forexDescription: 'Giao dịch USD/INR, EUR/INR và hơn 60 cặp chính, phụ, ngoại lai với thanh khoản Tier-1.',
        commoditiesTitle: 'Hàng hóa',
        commoditiesDescription: 'Bắt sóng vàng, bạc, dầu thô và hàng hóa mềm với spread cấp tổ chức.',
        indicesTitle: 'Chỉ số',
        indicesDescription: 'Đầu cơ Nifty50, SGX Nifty, US30 và chỉ số toàn cầu với phí minh bạch.',
        sharesTitle: 'Cổ phiếu & CFD',
        sharesDescription: 'Tiếp cận cổ phiếu hàng đầu như Reliance, TCS, Apple, Tesla với khối lượng linh hoạt.',
        advantagesTitle: 'Ưu thế của chúng tôi',
        advantagesPoints: [
          'Spread từ 0.2 pip',
          'Thanh khoản sâu, định tuyến lệnh thông minh',
          'Bàn giao dịch 24/5 và hỗ trợ WhatsApp',
          'Công cụ quản lý rủi ro nâng cao cùng bảo vệ số dư âm'
        ]
      },
      liveQuotes: {
        title: 'Bảng giá trực tuyến',
        subtitle: 'Theo dõi giá Forex, hàng hóa và chỉ số với dữ liệu cập nhật mỗi 0.5 giây.',
        cta: 'Mở bảng giá trực tuyến'
      },
      trust: {
        title: 'Môi giới xây dựng trên niềm tin',
        subtitle:
          'Kết hợp quản lý Nam Phi với hiểu biết thị trường Ấn Độ để bạn an tâm trong mọi giao dịch.',
        clients: 'Nhà giao dịch toàn cầu',
        deposits: 'Giá trị nạp INR trung bình mỗi ngày',
        uptime: 'Thời gian hoạt động nền tảng',
        protection: 'Bảo hiểm'
      },
      learning: {
        title: 'Học hỏi và giao dịch thông minh hơn',
        subtitle:
          'Bài học đơn giản, phân tích trực tiếp bằng tiếng Hindi và tiếng Anh, cùng mẫu chiến lược áp dụng ngay.',
        categories: [
          {
            title: 'Khóa học hướng dẫn',
            description: 'Các mô-đun từng bước về nền tảng forex, price action và quản trị rủi ro.'
          },
          {
            title: 'Phân tích thị trường trực tiếp',
            description: 'Bình luận hằng ngày về tiền tệ, hàng hóa và chỉ số theo giờ giao dịch Ấn Độ.'
          },
          {
            title: 'Công cụ & Mẫu',
            description: 'Tải về kế hoạch giao dịch, chỉ báo MT5 và checklist nhật ký.'
          }
        ],
        cta: 'Khám phá trung tâm học tập'
      },
      platforms: {
        title: 'Nền tảng tối ưu cho độ chính xác',
        subtitle:
          'Chuyển đổi linh hoạt giữa OnsaFX Platform, MetaTrader 5 và WebTrader với bố cục đồng bộ, workspace tùy chỉnh và tốc độ khớp lệnh vượt trội.',
        cards: [
          {
            title: 'OnsaFX Platform',
            description: 'Tạo danh mục theo dõi riêng, theo dõi giờ giao dịch Ấn Độ và quản lý lệnh bằng một cú nhấp.'
          },
          {
            title: 'MetaTrader 5',
            description: 'Sử dụng biểu đồ nâng cao, giao dịch thuật toán và ứng dụng di động iOS/Android.'
          },
          {
            title: 'WebTrader',
            description: 'Giao dịch an toàn từ bất kỳ trình duyệt nào, hoàn hảo cho việc kiểm tra danh mục nhanh chóng.'
          }
        ],
        highlights: [
          'Bộ đếm thời gian phiên khớp với NSE, BSE và thị trường toàn cầu',
          'Depth of Market, đóng lệnh từng phần và bảng điều khiển phân tích giao dịch',
          'Cảnh báo rủi ro theo thời gian thực và ghi chú hiệu suất'
        ]
      },
      accounts: {
        title: 'Các loại tài khoản phù hợp hành trình của bạn',
        subtitle:
          'Chọn tài khoản phù hợp phong cách hiện tại và nâng cấp bất cứ lúc nào. Mọi tài khoản đều có hỗ trợ 24/5 và nạp INR tức thì.',
        table: {
          headers: ['Tài khoản', 'Phù hợp cho', 'Spread từ', 'Hoa hồng', 'Nổi bật'],
          rows: [
            {
              name: 'Standard',
              ideal: 'Nhà giao dịch mới khám phá thị trường',
              spreads: '0.8 pip',
              commission: 'Miễn phí',
              highlights: 'Lot nhỏ · Nạp INR tức thì · MT5 + WebTrader'
            },
            {
              name: 'Pro',
              ideal: 'Day trader và scalper tích cực',
              spreads: '0.3 pip',
              commission: '$3 mỗi chiều',
              highlights: 'Spread thô · Hỗ trợ VPS · Ưu tiên hỗ trợ'
            },
            {
              name: 'Elite',
              ideal: 'Khối lượng lớn và bàn giao dịch tổ chức',
              spreads: '0.0 pip',
              commission: '$2 mỗi chiều',
              highlights: 'Thanh khoản riêng · Quản lý cá nhân · Tài khoản tách biệt'
            }
          ]
        },
        islamicTitle: 'Tài khoản Hồi giáo (Miễn phí swap)',
        islamicDescription: 'Giao dịch tuân thủ Shariah không phí qua đêm và truy cập đầy đủ sản phẩm.',
        demoTitle: 'Luyện tập với tài khoản Demo',
        demoDescription: 'Sử dụng vốn ảo, dữ liệu thị trường thực và webinar hằng tuần.',
        fundingTitle: 'Nạp & Rút tiền',
        fundingDescription: 'Hỗ trợ UPI, IMPS, RTGS, NetBanking và thẻ quốc tế. Xử lý nhanh, minh bạch.'
      },
      partnerships: {
        title: 'Phát triển nhanh với đối tác OnsaFX',
        subtitle:
          'Dành cho IB, nhà đào tạo hay thương hiệu fintech – chúng tôi cung cấp rebate minh bạch và hỗ trợ marketing.',
        ibTitle: 'Chương trình IB',
        ibPoints: [
          'Rebate nhiều tầng với dashboard theo dõi thời gian thực',
          'Bộ tài liệu onboarding, nội dung webinar, ấn phẩm đồng thương hiệu',
          'Quản lý đối tác tại Ấn Độ và Châu Phi'
        ],
        africaTitle: 'Chương trình Onsa Africa',
        africaDescription:
          'Hợp tác tổ chức sự kiện khu vực, hoạt động CSR và tài trợ bóng đá tạo dựng niềm tin.'
      },
      sponsorships: {
        title: 'Tài trợ & tác động cộng đồng',
        subtitle:
          'OnsaFX đồng hành cùng Getafe CF và các chương trình khu vực nhằm lan tỏa kỷ luật, tinh thần đồng đội và kiến thức tài chính.',
        cards: [
          {
            title: 'Đối tác Getafe CF',
            description: 'Trải nghiệm ngày thi đấu độc quyền, trang phục huấn luyện đồng thương hiệu và buổi phân tích cùng chuyên gia La Liga.'
          },
          {
            title: 'Grassroots Onsa Africa',
            description: 'Học viện bóng đá cộng đồng, học bổng cho giới trẻ và dự án CSR tại Johannesburg, Nairobi.'
          },
          {
            title: 'Tour nâng cao kiến thức tài chính tại Ấn Độ',
            description: 'Chuỗi workshop tại Mumbai, Delhi, Bengaluru tập trung vào quản trị rủi ro và kỷ luật giao dịch.'
          }
        ]
      },
      journey: {
        title: 'Chọn bước tiếp theo',
        cards: [
          {
            title: 'Vì sao chọn OnsaFX',
            description: 'Tìm hiểu giấy phép, giải thưởng và công nghệ hỗ trợ giao dịch.'
          },
          {
            title: 'Nạp tiền vào tài khoản',
            description: 'Hướng dẫn từng bước cho UPI, NetBanking và chuyển khoản quốc tế.'
          },
          {
            title: 'Trò chuyện với chuyên gia',
            description: 'Liên hệ đội ngũ đa ngôn ngữ qua WhatsApp, email hoặc điện thoại 24/5.'
          },
          {
            title: 'So sánh loại tài khoản',
            description: 'Đối chiếu spread, đòn bẩy và lợi ích trước khi quyết định.'
          }
        ]
      },
      security: {
        title: 'An toàn vốn là ưu tiên hàng đầu',
        subtitle:
          'Tiền khách hàng được giữ tách biệt tại ngân hàng Nam Phi, giám sát bởi FSCA và có bảo hiểm bổ sung.',
        bullets: [
          'Đối tác ngân hàng Tier-1 và đối soát hàng ngày',
          'Bảo vệ số dư âm cho mọi tài khoản cá nhân',
          'Bảo hiểm trách nhiệm dân sự lên tới 1 triệu đô'
        ]
      },
      legalSection: {
        title: 'Thư viện pháp lý & tuân thủ',
        subtitle: 'Tải về tài liệu pháp lý để hiểu rõ các chính sách và nghĩa vụ của chúng tôi đối với bạn.',
        items: [
          {
            title: 'Cảnh báo rủi ro',
            description: 'Nắm rõ rủi ro của giao dịch đòn bẩy, biến động thị trường và yêu cầu bảo vệ vốn.'
          },
          {
            title: 'Chống rửa tiền',
            description: 'Tìm hiểu quy trình KYC, AML và giám sát giao dịch theo quy định FSCA.'
          },
          {
            title: 'Chính sách bảo mật',
            description: 'Cách chúng tôi bảo vệ dữ liệu cá nhân theo chuẩn POPIA và GDPR.'
          },
          {
            title: 'Điều khoản & Điều kiện',
            description: 'Xem chi tiết thỏa thuận tài khoản về giá, đòn bẩy, giải quyết tranh chấp và trách nhiệm khách hàng.'
          }
        ],
        cta: 'Tải tài liệu tuân thủ'
      },
      awards: {
        title: 'Giải thưởng được nhà giao dịch tin chọn',
        subtitle:
          'Được công nhận toàn cầu về minh bạch, chất lượng dịch vụ và sự hài lòng của khách hàng.',
        items: [
          'Nhà môi giới mới nổi tốt nhất - MENA & Ấn Độ 2024',
          'Môi giới FSCA đáng tin cậy nhất 2023',
          'Chương trình hỗ trợ IB tốt nhất 2024'
        ]
      },
      payments: {
        title: 'Giải pháp thanh toán siêu tốc',
        subtitle:
          'Nạp INR tức thì và rút nhanh với ngân hàng và đối tác fintech uy tín.',
        methods: ['UPI', 'IMPS', 'RTGS/NEFT', 'NetBanking', 'Visa', 'Mastercard', 'Skrill', 'Neteller'],
        processing: 'Hầu hết yêu cầu rút xử lý trong vài giờ làm việc.'
      },
      finalCta: {
        title: 'Sẵn sàng giao dịch lợi thế của bạn?',
        subtitle: 'Mở tài khoản trong vài phút, tiếp cận thanh khoản sâu và giao dịch tự tin.',
        primary: 'Mở tài khoản live',
        secondary: 'Liên hệ với chúng tôi'
      },
      footer: {
        rights: '© {{year}} OnsaFX. Bảo lưu mọi quyền.',
        disclaimer: 'OnsaFX là tên giao dịch của Onsa Capital (Pty) Ltd, chịu sự quản lý của FSCA Nam Phi.'
      }
    }
  },
  th: {
    translation: {
      languageName: 'ไทย',
      nav: {
        company: 'บริษัท',
        trading: 'การเทรด',
        accounts: 'บัญชี',
        platforms: 'แพลตฟอร์ม',
        partnerships: 'พันธมิตร',
        learning: 'ศูนย์การเรียนรู้',
        legal: 'กฎหมาย',
        support: 'ติดต่อ / สนับสนุน',
        companyItems: {
          about: 'เกี่ยวกับเรา',
          awards: 'รางวัลและการยอมรับ',
          license: 'ใบอนุญาตและกำกับดูแล',
          funds: 'ความปลอดภัยของเงินทุน',
          nbp: 'ป้องกันบาลานซ์ติดลบ',
          sponsorships: 'สปอนเซอร์'
        },
        tradingItems: {
          instruments: 'ผลิตภัณฑ์ทั้งหมด',
          forex: 'คู่เงิน (ฟอเร็กซ์)',
          commodities: 'สินค้าโภคภัณฑ์',
          indices: 'ดัชนี',
          shares: 'หุ้นและ CFD',
          advantages: 'ข้อดีในการเทรด',
          spreads: 'สเปรดและเงื่อนไข',
          quotes: 'ราคาสด'
        },
        accountItems: {
          types: 'ประเภทบัญชี',
          islamic: 'บัญชีอิสลาม',
          demo: 'บัญชีเดโม',
          funding: 'ฝากและถอน'
        },
        platformItems: {
          overview: 'ภาพรวมแพลตฟอร์ม OnsaFX',
          mt5: 'MetaTrader 5',
          web: 'WebTrader'
        },
        partnerItems: {
          ib: 'โปรแกรม IB',
          africa: 'โปรแกรม Onsa Africa'
        },
        learningItems: {
          overview: 'ภาพรวมศูนย์การเรียนรู้',
          insights: 'บทวิเคราะห์ตลาด'
        },
        legalItems: {
          risk: 'การเปิดเผยความเสี่ยง',
          aml: 'การป้องกันฟอกเงิน',
          privacy: 'นโยบายความเป็นส่วนตัว',
          terms: 'ข้อกำหนดและเงื่อนไข'
        },
        supportItems: {
          contact: 'ติดต่อเรา'
        }
      },
      hero: {
        badge: 'พันธมิตรอย่างเป็นทางการกับ Getafe CF',
        title: 'เทรดทั่วโลกด้วยความมั่นใจสไตล์อินเดีย',
        subtitle:
          'ราคามาตรฐานสถาบัน การฝากถอน INR ทันที และการสนับสนุนท้องถิ่น 24x5 สำหรับเทรดเดอร์กว่า 20,000 ราย.',
        bulletOne: 'โบรกเกอร์ภายใต้การกำกับ FSCA พร้อมบัญชีลูกค้าแยกต่างหาก',
        bulletTwo: 'ความเร็วในการส่งคำสั่งสูงบน MT5 และ OnsaFX WebTrader',
        bulletThree: 'ฝาก INR ทันที ถอนรวดเร็ว รองรับหลายภาษา',
        primaryCta: 'เริ่มเทรด',
        secondaryCta: 'ดูแพลตฟอร์ม',
        statClients: 'เทรดเดอร์ที่ใช้งาน',
        statCountries: 'ประเทศที่ให้บริการ',
        statExecution: 'ความเร็วเฉลี่ยในการส่งคำสั่ง'
      },
      markets: {
        title: 'ตลาดเด่นสำหรับนักเทรดอินเดีย',
        subtitle:
          'ใช้ประโยชน์จากโอกาสทั่วโลกด้วยราคาเหมาะกับช่วงเวลาตลาดอินเดีย ปรับโหมดสว่าง/มืดได้ทันที.',
        forexTitle: 'ฟอเร็กซ์และคู่เงิน',
        forexDescription: 'เทรด USD/INR, EUR/INR และอีกกว่า 60 คู่เงิน พร้อมสภาพคล่อง Tier-1.',
        commoditiesTitle: 'สินค้าโภคภัณฑ์',
        commoditiesDescription: 'ทำกำไรจากทองคำ เงิน น้ำมัน และสินค้าโภคภัณฑ์อื่นด้วยสเปรดระดับสถาบัน.',
        indicesTitle: 'ดัชนี',
        indicesDescription: 'เก็งกำไร Nifty50, SGX Nifty, US30 และดัชนีทั่วโลกด้วยค่าธรรมเนียมโปร่งใส.',
        sharesTitle: 'หุ้นและ CFD',
        sharesDescription: 'เข้าถึงหุ้นชั้นนำอย่าง Reliance, TCS, Apple, Tesla ด้วยขนาดสัญญายืดหยุ่น.',
        advantagesTitle: 'ข้อดีของเรา',
        advantagesPoints: [
          'สเปรดเริ่มที่ 0.2 pip',
          'สภาพคล่องลึกและระบบส่งคำสั่งอัจฉริยะ',
          'โต๊ะเทรดและ WhatsApp ซัพพอร์ต 24/5',
          'เครื่องมือจัดการความเสี่ยงขั้นสูงพร้อม NBP'
        ]
      },
      liveQuotes: {
        title: 'หน้าราคาสด',
        subtitle: 'ติดตามราคา Forex สินค้าโภคภัณฑ์ และดัชนีด้วยข้อมูลอัปเดตทุก 0.5 วินาที.',
        cta: 'เปิดหน้าราคาสด'
      },
      trust: {
        title: 'โบรกเกอร์ที่สร้างบนความไว้วางใจ',
        subtitle:
          'ผสานการกำกับดูแลจากแอฟริกาใต้กับความเข้าใจตลาดอินเดีย เพื่อความมั่นใจทุกคำสั่งซื้อขาย.',
        clients: 'เทรดเดอร์ทั่วโลก',
        deposits: 'ยอดฝาก INR เฉลี่ยต่อวัน',
        uptime: 'เวลาพร้อมใช้งานของแพลตฟอร์ม',
        protection: 'ความคุ้มครองประกันภัย'
      },
      learning: {
        title: 'เริ่มเรียนรู้และเทรดอย่างชาญฉลาด',
        subtitle:
          'บทเรียนเข้าใจง่าย วิเคราะห์สดภาษาอังกฤษและฮินดี พร้อมแม่แบบกลยุทธ์ใช้งานทันที.',
        categories: [
          {
            title: 'คอร์สนำทาง',
            description: 'โมดูลทีละขั้นตอน ครอบคลุมพื้นฐานฟอเร็กซ์ พฤติกรรมราคา และการบริหารความเสี่ยง.'
          },
          {
            title: 'บทวิเคราะห์สด',
            description: 'อัปเดตประจำวันเกี่ยวกับค่าเงิน สินค้าโภคภัณฑ์ และดัชนี ตามเวลาตลาดอินเดีย.'
          },
          {
            title: 'เครื่องมือและเทมเพลต',
            description: 'ดาวน์โหลดแผนการเทรด อินดิเคเตอร์ MT5 และเช็กลิสต์บันทึกการเทรด.'
          }
        ],
        cta: 'เยี่ยมชมศูนย์การเรียนรู้'
      },
      platforms: {
        title: 'แพลตฟอร์มที่ออกแบบเพื่อความแม่นยำ',
        subtitle:
          'สลับใช้งาน OnsaFX Platform, MetaTrader 5 และ WebTrader ได้อย่างราบรื่น พร้อมเลย์เอาต์ซิงก์ เวิร์กสเปซปรับแต่ง และการส่งคำสั่งรวดเร็ว.',
        cards: [
          {
            title: 'OnsaFX Platform',
            description: 'สร้างรายการเฝ้าดูเฉพาะตัว ติดตามช่วงเวลาตลาดอินเดีย และจัดการคำสั่งด้วยการคลิกครั้งเดียว.'
          },
          {
            title: 'MetaTrader 5',
            description: 'ใช้กราฟขั้นสูง การเทรดอัลกอริทึม และแอปมือถือทั้ง iOS และ Android.'
          },
          {
            title: 'WebTrader',
            description: 'เทรดอย่างปลอดภัยจากทุกเบราว์เซอร์ ไม่ต้องติดตั้ง เหมาะสำหรับตรวจพอร์ตอย่างรวดเร็ว.'
          }
        ],
        highlights: [
          'ตัวจับเวลาช่วงตลาดสอดคล้องกับ NSE, BSE และตลาดทั่วโลก',
          'Depth of Market, ปิดบางส่วน และแดชบอร์ดวิเคราะห์การเทรด',
          'แจ้งเตือนความเสี่ยงแบบเรียลไทม์และบันทึกผลการเทรด'
        ]
      },
      accounts: {
        title: 'ประเภทบัญชีเพื่อเส้นทางการเทรดของคุณ',
        subtitle:
          'เลือกบัญชีที่เหมาะกับสไตล์ตอนนี้ และอัปเกรดเมื่อพร้อม ทุกบัญชีมีซัพพอร์ต 24/5 และฝาก INR ทันที.',
        table: {
          headers: ['บัญชี', 'เหมาะสำหรับ', 'สเปรดจาก', 'ค่าคอมมิชชั่น', 'จุดเด่น'],
          rows: [
            {
              name: 'Standard',
              ideal: 'ผู้เริ่มต้นที่ทดลองตลาด',
              spreads: '0.8 pip',
              commission: 'ไม่มี',
              highlights: 'ไมโครล็อต · ฝาก INR ทันที · MT5 + WebTrader'
            },
            {
              name: 'Pro',
              ideal: 'เดย์เทรดเดอร์และสแค็ลเปอร์',
              spreads: '0.3 pip',
              commission: '$3 ต่อข้าง',
              highlights: 'สเปรดดิบ · รองรับ VPS · ซัพพอร์ตแบบเร่งด่วน'
            },
            {
              name: 'Elite',
              ideal: 'ปริมาณสูงและสถาบัน',
              spreads: '0.0 pip',
              commission: '$2 ต่อข้าง',
              highlights: 'สภาพคล่องเฉพาะ · ผู้จัดการส่วนตัว · บัญชีแยก'
            }
          ]
        },
        islamicTitle: 'บัญชีอิสลาม (ไร้สวอป)',
        islamicDescription: 'เทรดตามหลักชารีอะห์ ไม่มีค่าธรรมเนียมข้ามคืน พร้อมเข้าถึงผลิตภัณฑ์ครบถ้วน.',
        demoTitle: 'ฝึกฝนด้วยบัญชีเดโม',
        demoDescription: 'เงินเสมือน ข้อมูลตลาดจริง และเวบิทาร์ทุกสัปดาห์ช่วยพัฒนากลยุทธ์.',
        fundingTitle: 'ฝากและถอน',
        fundingDescription: 'รองรับ UPI, IMPS, RTGS, NetBanking และบัตรต่างประเทศ ประมวลผลรวดเร็ว โปร่งใส.'
      },
      partnerships: {
        title: 'เติบโตเร็วขึ้นด้วยพันธมิตร OnsaFX',
        subtitle:
          'เหมาะสำหรับ IB ผู้สอน และแบรนด์ฟินเทค – เรามอบรีเบตโปร่งใสและสนับสนุนการตลาดเต็มรูปแบบ.',
        ibTitle: 'โปรแกรม IB',
        ibPoints: [
          'รีเบตหลายระดับพร้อมแดชบอร์ดเรียลไทม์',
          'ชุดเอกสารอบรม เวบิทาร์ และสื่อร่วมแบรนด์',
          'ผู้จัดการพันธมิตรในอินเดียและแอฟริกา'
        ],
        africaTitle: 'โปรแกรม Onsa Africa',
        africaDescription:
          'ร่วมมือจัดงานในภูมิภาค กิจกรรม CSR และสปอนเซอร์ฟุตบอลเพื่อสร้างความเชื่อมั่น.'
      },
      sponsorships: {
        title: 'การสนับสนุนและผลกระทบต่อสังคม',
        subtitle:
          'OnsaFX สนับสนุน Getafe CF และโครงการระดับภูมิภาคที่ส่งเสริมวินัย การทำงานเป็นทีม และความรู้ทางการเงินในอินเดียและแอฟริกา.',
        cards: [
          {
            title: 'ความร่วมมือกับ Getafe CF',
            description: 'ประสบการณ์วันแข่งขันสุดพิเศษ ชุดฝึกซ้อมร่วมแบรนด์ และเซสชันวิเคราะห์กับมือโปรลาลีกา.'
          },
          {
            title: 'โครงการ Onsa Africa',
            description: 'คลินิกฟุตบอลชุมชน ทุนการศึกษาเยาวชน และกิจกรรม CSR ในโจฮันเนสเบิร์กและไนโรบี.'
          },
          {
            title: 'ทัวร์เสริมสร้างความรู้การเงินในอินเดีย',
            description: 'เวิร์กช็อปในมุมไบ เดลี และเบงกาลูรู เน้นการบริหารความเสี่ยงและการเทรดอย่างมีวินัย.'
          }
        ]
      },
      journey: {
        title: 'เลือกเส้นทางถัดไป',
        cards: [
          {
            title: 'ทำไมต้องเลือก OnsaFX',
            description: 'เรียนรู้เกี่ยวกับการกำกับดูแล รางวัล และเทคโนโลยีของเรา.'
          },
          {
            title: 'เติมเงินเข้าบัญชี',
            description: 'คู่มือทีละขั้นสำหรับ UPI, NetBanking และการโอนเงินระหว่างประเทศ.'
          },
          {
            title: 'พูดคุยกับผู้เชี่ยวชาญ',
            description: 'ติดต่อทีมงานหลายภาษาได้ตลอด 24/5 ผ่าน WhatsApp อีเมล หรือโทรศัพท์.'
          },
          {
            title: 'เปรียบเทียบประเภทบัญชี',
            description: 'ดูสเปรด เลเวอเรจ และสิทธิประโยชน์ก่อนตัดสินใจ.'
          }
        ]
      },
      security: {
        title: 'ความปลอดภัยของเงินทุนมาก่อน',
        subtitle:
          'เงินลูกค้าถูกเก็บในบัญชีธนาคารที่แยกต่างหากในแอฟริกาใต้ ภายใต้การกำกับของ FSCA และมีประกันเพิ่มเติม.',
        bullets: [
          'พันธมิตรธนาคาร Tier-1 พร้อมกระทบยอดรายวัน',
          'ป้องกันบาลานซ์ติดลบสำหรับทุกบัญชีบุคคล',
          'ประกันความรับผิดสูงสุด 1 ล้านดอลลาร์'
        ]
      },
      legalSection: {
        title: 'ศูนย์รวมเอกสารกฎหมายและการกำกับดูแล',
        subtitle: 'ดาวน์โหลดนโยบายและเอกสารเปิดเผยข้อมูลเพื่อความโปร่งใสสูงสุด.',
        items: [
          {
            title: 'การเปิดเผยความเสี่ยง',
            description: 'ทำความเข้าใจความเสี่ยงของการเทรดแบบมีเลเวอเรจ ความผันผวนของตลาด และการปกป้องเงินทุน.'
          },
          {
            title: 'การป้องกันฟอกเงิน',
            description: 'เรียนรู้ขั้นตอน KYC, AML และการตรวจสอบธุรกรรมตามข้อกำหนดของ FSCA.'
          },
          {
            title: 'นโยบายความเป็นส่วนตัว',
            description: 'วิธีที่เราปกป้องข้อมูลของคุณตามกฎหมาย POPIA และ GDPR.'
          },
          {
            title: 'ข้อกำหนดและเงื่อนไข',
            description: 'รายละเอียดข้อตกลงบัญชีเกี่ยวกับราคา เลเวอเรจ การระงับข้อพิพาท และหน้าที่ของลูกค้า.'
          }
        ],
        cta: 'ดาวน์โหลดเอกสารกำกับดูแล'
      },
      awards: {
        title: 'รางวัลจากความไว้วางใจของเทรดเดอร์',
        subtitle:
          'ได้รับการยอมรับระดับโลกด้านความโปร่งใส คุณภาพบริการ และความพึงพอใจของลูกค้า.',
        items: [
          'โบรกเกอร์ดาวรุ่งยอดเยี่ยม - MENA & อินเดีย 2024',
          'โบรกเกอร์ภายใต้กำกับ FSCA ที่น่าเชื่อถือที่สุด 2023',
          'โปรแกรมสนับสนุน IB ยอดเยี่ยม 2024'
        ]
      },
      payments: {
        title: 'โซลูชันการชำระเงินรวดเร็ว',
        subtitle:
          'ฝาก INR ทันทีและถอนเงินเร็วผ่านธนาคารและพันธมิตรฟินเทคที่เชื่อถือได้.',
        methods: ['UPI', 'IMPS', 'RTGS/NEFT', 'NetBanking', 'Visa', 'Mastercard', 'Skrill', 'Neteller'],
        processing: 'คำขอถอนส่วนใหญ่ดำเนินการภายในไม่กี่ชั่วโมงทำการ.'
      },
      finalCta: {
        title: 'พร้อมเทรดจุดแข็งของคุณหรือยัง?',
        subtitle: 'เปิดบัญชีภายในไม่กี่นาที เข้าถึงสภาพคล่องลึก และเทรดด้วยความมั่นใจ.',
        primary: 'เปิดบัญชีจริง',
        secondary: 'พูดคุยกับเรา'
      },
      footer: {
        rights: '© {{year}} OnsaFX. สงวนลิขสิทธิ์ทั้งหมด.',
        disclaimer: 'OnsaFX เป็นชื่อทางการค้าของ Onsa Capital (Pty) Ltd อยู่ภายใต้การกำกับของ FSCA แอฟริกาใต้.'
      }
    }
  }
};

i18n.use(initReactI18next).init({
  resources,
  lng: 'en',
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false
  }
});

export default i18n;
