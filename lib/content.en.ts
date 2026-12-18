import type { Content } from "./content.tr";

export const en: Content = {
  meta: {
    home: {
      title: "UCookie | Cookie consent platform for GDPR and KVKK",
      description:
        "UCookie scans your site for cookies, asks visitors for consent, applies their choice and keeps the record. For GDPR, KVKK and Google Consent Mode v2.",
    },
    features: {
      title: "Features: scanner, banner and consent records | UCookie",
      description:
        "Cookie scanner, Banner Studio, geo rules, Google Consent Mode v2, consent records and cookie policy pages. Everything UCookie does, on one page.",
    },
    faq: {
      title: "What is a cookie and when is consent needed? | UCookie",
      description:
        "What cookies are, which types exist, which ones need explicit consent and whether a reject button is needed under GDPR and Turkey's KVKK.",
    },
    customers: {
      title: "Customers | UCookie",
      description: "Organisations such as IKEA, İKSV, Ramsey, Carter's and Slazenger manage cookie consent with UCookie.",
    },
    about: {
      title: "About | UCookie, an Uzman CRM product",
      description:
        "UCookie is the cookie consent product of Uzman CRM, a technology company founded in 2011 in Istanbul, Türkiye.",
    },
    cookies: {
      title: "Cookie policy | UCookie",
      description: "Which cookies ucookie.com.tr uses, how long they last and how to delete them, including the live chat cookies.",
    },
    contact: {
      title: "Demo and contact | UCookie",
      description: "Ask for a UCookie demo or send us a question. Phone: +90 216 642 53 88. Ümraniye, Istanbul, Türkiye.",
    },
  },
  social: {
    title: "Cookie consent with UCookie",
    text: "Finds cookies, asks for consent, applies it and keeps proof.",
    longTitle: "UCookie: cookie consent platform for GDPR and KVKK",
    longText: "UCookie scans your site for cookies, asks visitors for consent, applies their choice and keeps the record. Google Consent Mode v2 is built in and setup is one line of script.",
    keywords: ["cookie consent", "consent management platform", "GDPR cookie banner", "KVKK cookie consent", "Google Consent Mode v2", "cookie scanner", "consent records", "UCookie"],
  },
  updated: "Last updated:",
  nav: {
    cookies: "Cookie policy",
    features: "Features",
    customers: "Customers",
    faq: "FAQ",
    about: "About",
    contact: "Contact",
    demo: "Get a demo",
    menu: "Menu",
    close: "Close",
    skip: "Skip to content",
    other: "Türkçe",
    otherShort: "TR",
    main: "Main menu",
  },
  hero: {
    title: ["Cookie consent,", "down to the chip"],
    lead: "UCookie finds the cookies on your site, asks your visitors for consent, applies the answer and keeps the record. For GDPR and KVKK.",
    cta: "Get a demo",
    more: "See what it does",
    card: {
      title: "The chips on this cookie are yours",
      text: "The necessary ones stay. You decide on the rest.",
      necessary: "Necessary",
      functional: "Functional",
      analytics: "Analytics",
      ads: "Advertising",
      accept: "Accept all",
      reject: "Reject all",
      label: "Example cookie consent window",
    },
  },
  what: {
    title: "What does UCookie do?",
    text: "UCookie is a platform that manages cookie consent for websites. It scans the site and lists its cookies, shows visitors the consent window, keeps refused categories from running and stores every choice as proof.",
  },
  film: {
    label: "UCookie product film",
    play: "Watch the film",
    time: "52 sec",
    note: "On-screen text in the film is in Turkish.",
  },
  studio: {
    title: "Make the window look like you",
    text: "In Banner Studio you write the headline and pick the colour and theme. The preview updates as you type, and publishing never touches your code.",
    alt: "Banner Studio screen: typeface, brand colour and theme settings on the left, a preview of the consent window on the right",
    demo: {
      label: "Banner Studio, interactive example",
      name: "Banner Studio",
      live: "Published version",
      draft: "Unpublished change",
      publish: "Publish",
      published: "Published",
      titleLabel: "Window headline",
      title: "We use cookies",
      body: "We use analytics and advertising cookies to improve your experience.",
      colorLabel: "Brand colour",
      themeLabel: "Theme",
      themes: { minimal: "Minimal", round: "Round", sharp: "Sharp", dark: "Dark" },
      deviceLabel: "Preview",
      devices: { desktop: "Desktop", mobile: "Mobile" },
      accept: "Accept",
      reject: "Reject",
      manage: "Preferences",
    },
    colors: ["Navy", "Pine", "Pomegranate", "Cocoa"],
  },
  forms: {
    title: "Two shapes, your colour",
    swatch: "Button colour",
    colors: ["Cocoa", "Navy", "Pine", "Pomegranate"],
    banner: {
      title: "We use cookies",
      text: "Besides the necessary ones, we use analytics and advertising cookies. You choose which of them we may set.",
      accept: "Accept",
      reject: "Reject",
      manage: "Preferences",
    },
    box: {
      name: "Box",
      text: "Sits in a corner and leaves the page visible. Moves to the bottom on phones. Has room for longer text and three buttons.",
    },
    bar: {
      name: "Bar",
      text: "Runs along the bottom of the page, text on the left and buttons on the right. Calmer on sites with a short message.",
    },
  },
  scan: {
    title: "See what your site sets first",
    text: "The scanner walks through your pages and lists each cookie with its provider and lifetime. One click sorts them into categories, and you can correct any of them by hand. Turn on the weekly scan and newly added cookies show up too.",
    alt: "Cookie Scanner screen: eight cookies listed with their provider, lifetime and category",
    demo: {
      label: "Cookie Scanner, interactive example",
      name: "Cookie Scanner",
      sort: "Sort automatically",
      scanning: "Scanning",
      again: "Scan again",
      tally: ["Found", "Sorted", "Waiting"],
      columns: ["Cookie", "Provider", "Lifetime", "Category"],
      own: "Your site",
      life: { "2y": "2 years", "1y": "1 year", "13m": "13 months", "3m": "3 months", "14d": "14 days", session: "Session" },
      waiting: "Waiting",
      change: "Change category",
    },
  },
  connect: {
    title: "One line on your site",
    items: [
      {
        title: "You add the code once",
        text: "Place the script, about 70 KB compressed, in the head of your page. Every later change is published from the panel, so you never go back to the code. Sites that use Google tags get a second starter snippet from the panel.",
      },
      {
        title: "Google hears the choice right away",
        text: "Google Consent Mode v2 is built in. Advertising and analytics signals stay denied until the visitor chooses, then update. The values here show the choice you made on the cookie at the top of the page.",
      },
      {
        title: "Scripts wait for permission",
        text: "Link any non-Google tag to a category. The browser will not run that script until the visitor allows the category.",
      },
    ],
    copy: "Copy",
    copied: "Copied",
    paste: "Now paste it into the <head> of your site.",
    manual: "The code is selected. Press Ctrl+C to copy it.",
    granted: "granted",
    denied: "denied",
    signals: "Consent Mode signals",
  },
  regions: {
    title: "Each country, its own rule",
    text: "You decide how the window behaves and which language it uses for each region. Rules are read from top to bottom and the first match applies.",
    items: [
      { place: "Türkiye", law: "KVKK", mode: "Ask first", text: "Analytics and advertising cookies do not run until the visitor accepts." },
      { place: "European Union", law: "GDPR", mode: "Ask first", text: "Every optional category starts off. Refusing is as easy as accepting." },
      { place: "United Kingdom", law: "UK GDPR", mode: "Ask first", text: "Same behaviour as the EU under its own rule, with its own language setting." },
      { place: "Brazil", law: "LGPD", mode: "Ask first", text: "Opens in Portuguese and waits for a choice." },
      { place: "California", law: "CCPA / CPRA", mode: "Right to opt out", text: "Cookies run, and visitors can object to the sale or sharing of their data." },
      { place: "Everywhere else", law: "Your call", mode: "Notice", text: "Show an information bar only, or turn the window off." },
    ],
    hint: "Region rules, horizontally scrollable list",
  },
  records: {
    title: "Who agreed to what, on record",
    text: "Each choice is stored with its time, region and categories. Look a visitor up by consent ID when they ask, and hand over the consent receipt in an audit.",
    alt: "Consent Records screen: time, visitor, region, status and accepted categories in a list",
    note: "Panel examples use sample data.",
    demo: {
      label: "Consent Records, interactive example",
      name: "Consent Records",
      search: "Consent ID or country",
      none: "No record matches this search.",
      states: ["All accepted", "Partial", "Necessary only"],
      receipt: "Consent receipt",
      day: "18 Dec 2026",
      fields: { visitor: "Consent ID", time: "Time", law: "Law", source: "Collected in", basis: "Legal basis" },
      sources: ["Consent window", "Preferences"],
      basis: "Explicit consent",
      given: "allowed",
      refused: "refused",
    },
    kinds: ["Necessary", "Functional", "Analytics", "Advertising"],
  },
  go: {
    demo: "Try it on the Features page",
    more: "See the details",
  },
  whatsapp: {
    label: "Message us on WhatsApp",
    message: "Hello, I am contacting you from the UCookie website.",
  },
  customers: {
    title: "They leave cookie consent to us",
    link: "All customers",
    pageTitle: "Our customers",
    pageText: "Organisations in retail, education, culture and logistics manage cookie consent with UCookie.",
  },
  faq: {
    title: "Questions",
    link: "All questions",
    pageTitle: "Questions about cookies",
    pageText: "What a cookie is, which cookies need consent and how UCookie handles it.",
    groups: [
      {
        title: "Cookies",
        items: [
          {
            q: "What is a cookie?",
            a: [
              "A cookie is a small file that a website stores in your browser. Some cookies are needed for the site to work. Others remember details such as language or location, and others measure behaviour or serve ads.",
              "Cookies are classified by purpose, lifetime and source.",
            ],
          },
          {
            q: "What types of cookies are there?",
            a: [
              "By lifetime there are two. Session cookies are deleted when you close the browser window. Persistent cookies stay on your device until they expire or you delete them, and are read again on each visit.",
              "By source there are also two. A first-party cookie is set by the site you are visiting. A third-party cookie comes from another company's domain, such as Google or Meta.",
            ],
          },
          {
            q: "What are cookies used for?",
            a: [
              "Cookies serve four purposes. Necessary cookies handle logging in, filling in forms and remembering privacy choices. Functional cookies remember preferences such as language.",
              "Performance cookies measure how visitors use the site. Advertising cookies follow browsing habits so that ads can match your interests.",
            ],
          },
        ],
      },
      {
        title: "Legal requirements",
        items: [
          {
            q: "Is cookie consent required in Türkiye?",
            a: [
              "As a rule, yes, for non-essential cookies that process personal data. Article 5 of Turkey's Personal Data Protection Law No. 6698 (KVKK) generally requires explicit consent for analytics and advertising cookies. Strictly necessary cookies can be used without consent, though visitors should still be informed about them.",
              "The Turkish data protection authority covers the topic in its Guideline on Cookie Applications, published in 2022.",
            ],
          },
          {
            q: "What counts as valid consent?",
            a: [
              "Valid consent is a clear action by a visitor who knows what they are agreeing to and is free to refuse. KVKK asks for three things: a specific subject, prior information and free will. For cookies, that means a separate choice per purpose and waiting until the visitor decides.",
            ],
            quote: { text: "Silence, pre-ticked boxes or inactivity should not therefore constitute consent.", by: "GDPR, Recital 32", url: "https://gdpr-info.eu/recitals/no-32/" },
          },
          {
            q: "How high are GDPR fines for cookie consent?",
            a: [
              "Article 83 of the GDPR sets fines of up to EUR 20 million, or up to 4% of worldwide annual turnover of the previous year, for breaking the conditions for consent. The higher of the two is the ceiling. The national authority sets the amount by the gravity and duration of the breach.",
            ],
            quote: { text: "It shall be as easy to withdraw as to give consent.", by: "GDPR, Article 7(3)", url: "https://gdpr-info.eu/art-7-gdpr/" },
          },
          {
            q: "Does GDPR affect a site based outside the EU?",
            a: [
              "It can. GDPR covers sites that offer goods or services to people in the European Union or monitor their behaviour, even when the company is based elsewhere. A Turkish store that sells to the EU may have to follow both KVKK and GDPR.",
            ],
          },
          {
            q: "Do I need a reject button?",
            a: [
              "Consent has to be freely given, so refusing is expected to be as easy as accepting. In UCookie the accept and reject buttons sit on the same layer, and custom styling cannot hide either of them.",
            ],
          },
          {
            q: "Does UCookie make my site compliant?",
            a: [
              "UCookie collects consent, applies it and keeps the records. Which category a cookie belongs to, your privacy notice and your data processing remain your responsibility. We recommend working with your legal adviser on those.",
            ],
          },
        ],
      },
      {
        title: "UCookie",
        items: [
          {
            q: "How do I install UCookie?",
            a: [
              "Add your site in the panel and verify that you own the domain. Paste the script line from the panel into the head of your page. Once you adjust the window in Banner Studio and press Publish, it appears on your site.",
            ],
          },
          {
            q: "Does UCookie slow my site down?",
            a: [
              "The UCookie script is about 70 KB compressed and loads with defer. The browser downloads it in the background and page rendering does not wait for it. Analytics and advertising scripts you link to a category also stay off until the visitor allows them.",
            ],
          },
          {
            q: "Does it support Google Consent Mode v2?",
            a: [
              "Yes. UCookie sends Google Consent Mode v2 signals itself. ad_storage, ad_user_data, ad_personalization and analytics_storage start as denied. After the visitor chooses, UCookie updates them by category.",
            ],
          },
          {
            q: "Can visitors change their choice later?",
            a: [
              "Yes. Put a cookie preferences link in your footer. Visitors use it to reopen the window and change their choice, and the new choice is stored as a separate record.",
            ],
          },
          {
            q: "How do I access consent records?",
            a: [
              "Filter records in the panel by time, region, status and source, or find one visitor by consent ID. Each record has a consent receipt, and records can be exported.",
            ],
          },
        ],
      },
    ],
  },
  about: {
    title: "Built by Uzman CRM",
    text: [
      "UCookie is a product of Uzman CRM, a technology company founded in 2011 that builds industry-specific solutions for organisations.",
      "We have completed hundreds of software projects in services, retail, energy, construction, education, aviation, tourism, textiles and automotive.",
    ],
    link: "Meet Uzman CRM",
    pageTitle: "The company behind the cookie",
    facts: [
      { n: "2011", t: "founded" },
      { n: "700+", t: "completed projects" },
      { n: "15+", t: "years of industry experience" },
      { n: "30+", t: "specialists on the team" },
    ],
    blocks: [
      { title: "Mission", text: "To develop effective, fast and efficient solutions in every project, bring current technology to them with an experienced team, and support customers for the long run." },
      { title: "Vision", text: "To be a respected, stable and growing company in CRM and business solutions, in Türkiye and abroad." },
      { title: "Values", text: "We keep learning and apply what we learn. We put business ethics first. We decide by what the customer needs." },
    ],
  },
  contact: {
    title: "Let's look at your site",
    text: "Send us your question. If you add your website, we will show you how UCookie would look on it in a short call.",
    pageTitle: "Get in touch",
    name: "Full name",
    email: "Email",
    phone: "Phone (optional)",
    site: "Your website (optional)",
    message: "Message",
    send: "Send request",
    sending: "Sending",
    ok: "We received your request and will reply to the email address you gave.",
    fail: "The form could not be sent right now. You can email your request instead:",
    mailSubject: "UCookie demo request",
    errors: { name: "Enter your name", email: "Enter a valid email, for example name@company.com", message: "Tell us briefly what you need" },
    call: "Phone",
    support: "Support",
    mail: "Email",
    address: "Address",
    map: "Get directions",
    privacy: ["Our ", "Privacy Policy", " explains how we process your details."],
  },
  features: {
    title: "Everything UCookie does",
    text: "From adding a site to exporting consent records, in order.",
    specs: {
      title: "Technical summary",
      items: [
        ["Installation", "One line of script in the head. Sites that use Google tags add a second starter snippet from the panel."],
        ["Script size", "About 70 KB compressed, loaded with defer."],
        ["Site platform", "Any site where you can add code to the head."],
        ["Google", "Consent Mode v2, basic and advanced."],
        ["Other tags", "Linked to a category and held back until it is allowed."],
        ["Regional behaviour", "Ask first, right to opt out, notice or off."],
        ["Data transfer", "Webhooks, API keys and export. Cookie lists import from CSV."],
      ],
    },
    groups: [
      {
        id: "find",
        title: "Finds",
        text: "Lists the cookies on your site and shows what each one is for.",
        items: [
          ["Cookie scanner", "Walks through your pages and extracts each cookie's name, domain, provider and lifetime. Cookies that run before consent are flagged."],
          ["Automatic categories", "Sorts known cookies into necessary, functional, analytics and advertising. The rest wait in a queue for your decision."],
          ["Manual and bulk entry", "Add a cookie the scanner cannot see, or import an existing list as CSV."],
        ],
      },
      {
        id: "ask",
        title: "Asks",
        text: "Shows a consent window that fits your brand and the visitor's language and region.",
        items: [
          ["Banner Studio", "Change text, colour, typeface, logo, layout and position with a live preview. Preset themes give you a start."],
          ["Languages", "Enter separate text for each language. The window opens in the language you set for the visitor's region."],
          ["Geo rules", "Choose ask first, right to opt out, notice or off for each region."],
        ],
      },
      {
        id: "apply",
        title: "Applies",
        text: "Passes the choice on to the site and its connected tools.",
        items: [
          ["Google Consent Mode v2", "Signals start denied and update by category after the choice. Basic and advanced modes are supported."],
          ["Script blocking", "A script linked to a category does not run until the visitor allows it."],
          ["Webhooks and API", "Send new consents to your own system and read your data with an API key."],
        ],
      },
      {
        id: "keep",
        title: "Keeps",
        text: "Turns every choice into a record you can show later.",
        items: [
          ["Consent records", "Lists time, region, status and accepted categories. Searchable by consent ID and exportable."],
          ["Consent receipt", "Produces a document for a single consent with the data controller, legal basis and verification code."],
          ["Cookie policy page", "Builds your policy from your cookie list, keeps versions, and embeds as a link or an iframe."],
        ],
      },
    ],
  },
  cookies: {
    title: "Cookie policy",
    text: "This page covers the cookies used by the website at ucookie.com.tr. Organisations that run UCookie on their own sites list their cookies in their own policies.",
    none: "We do not use analytics or advertising cookies on this site.",
    table: "Cookies we use",
    columns: ["Cookie", "Purpose", "Lifetime"],
    rows: [
      ["uzmanChatBot_…", "Recognises you as the same person in live chat. Set when the chat button loads.", "400 days"],
      ["started_chat_…", "Remembers that you started a conversation.", "1 day"],
      ["spinocial_messages_…", "Shows your latest messages again after a page reload.", "1 day"],
      ["spinocial_form_submitted_…", "Remembers that you filled in the form before the chat.", "400 days"],
    ],
    blocks: [
      { title: "How to delete them", text: "You can delete or block this site's cookies in your browser settings. The site keeps working, and live chat treats you as a new visitor." },
      { title: "Who holds the data", text: "Uzman CRM runs the site and the live chat. The Privacy Policy explains how your personal data is processed." },
    ],
    privacy: "Privacy Policy",
    ask: "Questions? Write to",
  },
  footer: {
    text: "Cookie consent platform for GDPR and KVKK.",
    product: "Product",
    company: "Company",
    contact: "Contact",
    made: "An Uzman CRM product.",
    support: "Support",
    privacy: "Privacy policy",
    legal: "Legal",
  },
  notFound: {
    title: "Someone ate this page",
    text: "The address has moved or never existed.",
    link: "Back to the home page",
  },
};
