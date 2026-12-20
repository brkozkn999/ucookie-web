import type { Section } from "./guide.tr";

export const guideEn: Section[] = [
  {
    id: "what",
    q: "What is cookie consent?",
    a: [
      "Cookie consent is the permission a website gets from a visitor before it runs non-essential cookies. The visitor sees what each cookie is for, allows categories one by one or refuses them all. The site follows that answer and keeps a record so it can show the answer later.",
      "In the European Union two texts apply together. The ePrivacy Directive covers writing and reading information on a device, and the GDPR sets the conditions for valid consent. In Türkiye the basis is Personal Data Protection Law No. 6698, known as KVKK.",
      "KVKK defines explicit consent by three elements: it is freely given, specific and informed. When one of them is missing, a click on “OK” is not enough on its own.",
    ],
    quote: { text: "Silence, pre-ticked boxes or inactivity should not therefore constitute consent.", by: "GDPR, Recital 32", url: "https://gdpr-info.eu/recitals/no-32/" },
    sources: [
      ["KVKK, Law No. 6698 in English", "https://www.kvkk.gov.tr/Icerik/6649/Personal-Data-Protection-Law"],
      ["GDPR, Recital 32", "https://gdpr-info.eu/recitals/no-32/"],
    ],
  },
  {
    id: "which-cookies",
    q: "Which cookies need consent?",
    a: [
      "Cookies that are strictly necessary for the site to work can be used without asking. Advertising, social media and behaviour-tracking cookies need consent. Analytics cookies need it too as a rule. What decides the matter is the purpose of the cookie, not its name.",
      "A session cookie that remembers a shopping basket is necessary. An advertising cookie that recognises the same visitor on other sites is not. The Turkish authority's Guideline on Cookie Applications states that behavioural advertising cookies require explicit consent.",
      "Audience measurement is the edge case. The French authority, CNIL, exempts measurement that meets narrow conditions, one of which is limiting tracker lifetime to 13 months. The exemption is French and does not carry over to other countries by itself.",
    ],
    table: {
      columns: ["Type", "Example", "Consent"],
      rows: [
        ["Necessary", "Basket, login, security", "Not needed, but inform visitors"],
        ["Functional", "Language or region preference", "Depends on the purpose"],
        ["Analytics", "Google Analytics _ga cookie", "Needed as a rule"],
        ["Advertising", "Meta _fbp, Google Ads _gcl_au", "Needed"],
      ],
    },
    sources: [
      ["KVKK, Guideline on Cookie Applications (July 2025, Turkish)", "https://kvkk.gov.tr/Icerik/7353/Cerez-Uygulamalari-Hakkinda-Rehber"],
      ["CNIL, analytics on websites", "https://www.cnil.fr/en/sheet-ndeg16-use-analytics-your-websites-and-applications"],
    ],
  },
  {
    id: "gdpr-kvkk",
    q: "How do GDPR and KVKK differ on cookies?",
    a: [
      "GDPR and KVKK share the same base on cookies: a non-essential cookie does not run until the visitor allows it knowingly and freely. They differ in scope, in penalties and in where the device-access rule is written. A site that serves both Türkiye and the EU may have to follow both.",
      "GDPR covers sites that offer goods or services to people in the EU or monitor their behaviour, even when the company is based elsewhere. A store in Istanbul that ships to Germany is one example.",
      "In practice the least troublesome approach is to wait for a choice in both regions. The wording and the legal basis change by region while the window behaves the same way.",
    ],
    table: {
      columns: ["Topic", "GDPR and ePrivacy", "KVKK"],
      rows: [
        ["Main text", "(EU) 2016/679 and 2002/58/EC", "Law No. 6698"],
        ["Definition of consent", "GDPR Articles 4 and 7", "Article 3"],
        ["Text specific to cookies", "ePrivacy Article 5(3)", "Guideline by the authority"],
        ["Upper limit", "EUR 20 million or 4% of turnover", "Article 18, updated every year"],
        ["Supervisor", "National data protection authority", "Personal Data Protection Board"],
      ],
    },
    sources: [
      ["GDPR, Article 83", "https://gdpr-info.eu/art-83-gdpr/"],
      ["KVKK, Law No. 6698 in English", "https://www.kvkk.gov.tr/Icerik/6649/Personal-Data-Protection-Law"],
    ],
  },
  {
    id: "window",
    q: "What should a consent window look like?",
    a: [
      "A consent window should offer “accept”, “reject” and “preferences” on the first screen with equal prominence. The Turkish guideline describes that equality in terms of colour, size and type size, and calls it good practice. No optional category should arrive already ticked.",
      "Pre-ticked boxes were settled in the EU on 1 October 2019. In Planet49 (C-673/17) the Court of Justice held that a pre-ticked checkbox is not valid consent. The court added that a site must also tell visitors how long cookies operate and whether third parties can access them.",
      "Check these five points before you publish:",
    ],
    list: {
      ordered: false,
      items: [
        "Accept and reject sit on the same layer at the same size.",
        "Analytics and advertising start switched off.",
        "The first text in the window says what the cookies are for.",
        "There is a link to the privacy notice and the cookie list.",
        "Visitors can find the link that lets them change their choice later.",
      ],
    },
    sources: [
      ["CJEU press release 125/19, Planet49", "https://curia.europa.eu/jcms/upload/docs/application/pdf/2019-10/cp190125en.pdf"],
      ["KVKK, Guideline on Cookie Applications (July 2025, Turkish)", "https://kvkk.gov.tr/Icerik/7353/Cerez-Uygulamalari-Hakkinda-Rehber"],
    ],
  },
  {
    id: "refusing",
    q: "Why must refusing be as easy as accepting?",
    a: [
      "If refusing is harder, the visitor has not chosen freely and the consent becomes open to challenge. In January 2022 the French authority, CNIL, announced fines of EUR 150 million for Google and EUR 60 million for Facebook on this ground. Accepting took one click on their sites, refusing took several steps.",
      "In 2021 the Austrian group noyb sent draft complaints to more than 500 sites over their cookie windows. It reports that only 3% of users actually want to accept cookies, while steering designs push agreement above 90%. Those figures are industry data cited by noyb, not our own measurement.",
      "A high consent rate is therefore no proof of success. Consent obtained by hiding the reject button is hard to defend in an audit.",
    ],
    quote: { text: "Rejecting cookies should be as easy as accepting them.", by: "Karin Kiefer, Head of Data Protection and Sanctions at CNIL (BBC, 2022)", url: "https://www.bbc.com/news/technology-59909647" },
    sources: [
      ["BBC, January 2022", "https://www.bbc.com/news/technology-59909647"],
      ["noyb, cookie banner complaints", "https://noyb.eu/en/noyb-aims-end-cookie-banner-terror-and-issues-more-500-gdpr-complaints"],
    ],
  },
  {
    id: "fines",
    q: "How high are fines for cookie violations?",
    a: [
      "Article 83 of the GDPR allows fines of up to EUR 20 million, or up to 4% of the previous year's worldwide turnover, for breaking the conditions for consent. The higher of the two is the ceiling. In cookie cases countries also apply their own ePrivacy law, and the French decisions below rest on that.",
      "In the SHEIN case CNIL took into account an average of 12 million monthly visitors from France. Advertising cookies were placed before visitors touched the window, and new cookies were still placed after they clicked the button to refuse them all.",
      "In Türkiye the Personal Data Protection Board fined Amazon Türkiye a total of TRY 1,200,000 in a decision dated 27 February 2020. Of that, TRY 1,100,000 concerned data security and TRY 100,000 the duty to inform. The cookie notice was among the texts the board asked the company to correct.",
    ],
    table: {
      columns: ["Company", "Fine", "Announced"],
      rows: [
        ["Google (cookies and Gmail ads)", "EUR 325 million", "September 2025"],
        ["SHEIN", "EUR 150 million", "September 2025"],
        ["Google", "EUR 150 million", "January 2022"],
        ["Facebook", "EUR 60 million", "January 2022"],
      ],
    },
    sources: [
      ["CNIL, SHEIN decision", "https://www.cnil.fr/en/cookies-placed-without-consent-shein-fined-150-million-euros-cnil"],
      ["CNIL, Google decision (2025)", "https://www.cnil.fr/en/cookies-and-advertisements-inserted-between-emails-google-fined-325-million-euros-cnil"],
      ["BBC, January 2022", "https://www.bbc.com/news/technology-59909647"],
      ["KVKK, decision 2020/173 (Turkish)", "https://www.kvkk.gov.tr/Icerik/6739/2020-173"],
    ],
  },
  {
    id: "consent-mode",
    q: "What does Google Consent Mode v2 do?",
    a: [
      "Google Consent Mode is an interface that tells Google tags which cookies a visitor has allowed. The tags change their behaviour to match. Version 2 added two parameters that carry permission for sending data for advertising and for personalisation separately: ad_user_data and ad_personalization.",
      "Consent Mode is not a consent window. It does not ask the visitor anything, does not store consent and does not stop tags from other companies. A consent management platform does that work and passes the result to Google through Consent Mode.",
      "UCookie starts all four signals as denied and updates them by category once the visitor chooses. In basic mode the Google tag does not load until consent arrives. In advanced mode the tag loads and sends limited signals without writing cookies while consent is missing.",
    ],
    table: {
      columns: ["Signal", "What it controls", "Start"],
      rows: [
        ["ad_storage", "Advertising cookies", "Denied"],
        ["ad_user_data", "Sending user data for advertising", "Denied"],
        ["ad_personalization", "Personalised advertising", "Denied"],
        ["analytics_storage", "Analytics cookies", "Denied"],
      ],
    },
    sources: [
      ["Google Ads Help, consent mode", "https://support.google.com/google-ads/answer/10000067?hl=en"],
      ["Google Ads Help, new parameters", "https://support.google.com/google-ads/answer/13695607?hl=en"],
    ],
  },
  {
    id: "setup",
    q: "How do you set up cookie consent on a site?",
    a: [
      "Cookie consent takes six steps: scan the site, sort the cookies into categories, prepare the window, add the code, link your tags to categories and test the result in a browser. The order matters. Wording written before the cookie list exists does not describe what the site really does.",
      "In UCookie the steps look like this:",
    ],
    list: {
      ordered: true,
      items: [
        "Add the site in the panel, verify that you own the domain and start a scan.",
        "Review the cookies it finds. Known ones are sorted into necessary, functional, analytics and advertising, and unknown ones wait for your decision.",
        "Set the wording, colour and regional rules in Banner Studio.",
        "Add the one-line script to the head of the page. It is about 70 KB compressed and loads with defer.",
        "Link every non-Google tag to its category.",
        "Open the site in a private window and look at the cookies without clicking anything. Only necessary ones should be there.",
      ],
    },
    sources: [],
  },
  {
    id: "records",
    q: "What belongs in a consent record?",
    a: [
      "A consent record should show who agreed, when, to which wording and to which categories. Article 7 of the GDPR puts the burden of proof on the organisation that runs the site. Without a record it is hard to show that consent was given, however good the window looks.",
      "UCookie gives every choice a consent ID. The record holds the time, the region, the accepted categories and where the choice was made. For a single consent it produces a receipt with the data controller, the legal basis and a verification code.",
      "When visitors change their choice, the new choice becomes a separate record, so you can see which consent applied on a given date. Keeping too much is also a problem: do not collect personal data that the proof does not need.",
    ],
    quote: { text: "It shall be as easy to withdraw as to give consent.", by: "GDPR, Article 7(3)", url: "https://gdpr-info.eu/art-7-gdpr/" },
    sources: [["GDPR, Article 7", "https://gdpr-info.eu/art-7-gdpr/"]],
  },
  {
    id: "lifetime",
    q: "How long does cookie consent last?",
    a: [
      "Neither GDPR nor KVKK gives a single number of days for cookie consent. The period depends on the purpose of the cookie and on what the visitor was told. There is also a technical ceiling: since version 104, released in August 2022, Chrome caps cookie lifetime at 400 days.",
      "A cookie that asks for longer is not rejected, Chrome shortens it to 400 days. A cookie listed as “2 years” in a policy therefore lives for 400 days at most in Chrome unless it is renewed.",
      "Ask again without waiting in three cases: when you add a new purpose, when a new third-party cookie appears or when the meaning of a category changes. Old consent does not cover a purpose the visitor never saw.",
    ],
    sources: [["Chrome for Developers, cookie lifetime cap", "https://developer.chrome.com/blog/cookie-max-age-expires"]],
  },
  {
    id: "mistakes",
    q: "Which cookie consent mistakes should you avoid?",
    a: [
      "The first mistake to avoid is writing cookies while the window is still on screen. The visitor sees the question but the answer changes nothing. CNIL's SHEIN decision lists three more faults next to it: missing information, unnamed third parties and a reject button that did not work.",
      "You can test your own site with these steps:",
    ],
    list: {
      ordered: true,
      items: [
        "Open the site in a private Chrome window and find Cookies under Application in the developer tools.",
        "Look at the list without touching the window. An analytics or advertising cookie means a tag is not waiting for consent.",
        "Click “Reject”, reload the page and check the list again.",
        "Give consent, then withdraw it in the preferences. No new cookie should appear.",
        "Repeat the test on pages with live chat, video or maps.",
      ],
    },
    sources: [["CNIL, SHEIN decision", "https://www.cnil.fr/en/cookies-placed-without-consent-shein-fined-150-million-euros-cnil"]],
  },
];
