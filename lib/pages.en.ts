import type { Section } from "./guide.tr";

const SHOPIFY_PRIVACY: [string, string] = ["Shopify, customer privacy settings", "https://help.shopify.com/en/manual/privacy-and-security/privacy/customer-privacy-settings/privacy-settings"];

export const setupEn: Section[] = [
  {
    id: "before",
    q: "What do you need before setup?",
    a: [
      "You need three things: a domain added and verified in the UCookie panel, a published consent window and permission to add code to the head of your site. The panel only scans verified domains, so finish verification first.",
      "The panel gives you the code on the Integrations page. For sites that use Google tags it has two parts. The first starts the consent signals as denied, the second loads the window.",
    ],
    list: {
      ordered: true,
      items: [
        "Put the first part at the very top of the head, before any Google code.",
        "Add the second part right below it.",
        "Link every non-Google tag to a category as shown in the panel. A tag that is not linked does not wait for consent.",
      ],
    },
    sources: [],
  },
  {
    id: "wordpress",
    q: "How do you add it to WordPress?",
    a: [
      "The easiest way in WordPress is a plugin that adds code to the head. In WPCode, open Code Snippets, then Header & Footer, and paste the UCookie code into the Header field with its script tags. The plugin prints that field in the head of every page.",
      "If you use a caching plugin, clear the cache after saving. If a setting that combines or delays scripts is on, exclude the UCookie code from it, otherwise the window appears late.",
      "When a separate plugin adds your analytics or advertising code, that tag has to be linked to consent as well. On most sites it is cleaner to turn the plugin off and add the tag by hand.",
    ],
    sources: [["WPCode, Header & Footer settings", "https://wpcode.com/docs/using-the-global-header-footer-settings/"]],
  },
  {
    id: "shopify",
    q: "How do you add it to Shopify?",
    a: [
      "In the Shopify admin go to Online Store and choose Edit code from your theme's menu. Open theme.liquid in the layout folder, paste the UCookie code right below the opening head tag and save. The code then loads on the store pages that use this layout.",
      "Shopify's own trackers follow a separate setting. Check the cookie banner option under Settings, Customer privacy. UCookie does not currently pass the visitor's choice to that Shopify setting, so the two have to be configured to match.",
      "Try the change on a copy of the theme first. If you switch themes later, you need to add the code to the new one.",
    ],
    sources: [["Shopify, edit your theme code", "https://help.shopify.com/en/manual/online-store/themes/theme-structure/extend/edit-theme-code"], SHOPIFY_PRIVACY],
  },
  {
    id: "ikas",
    q: "How do you add it to ikas?",
    a: [
      "In ikas, external scripts are added from the Extensions section of the admin panel. Pick your sales channel, open the add script screen under Extensions, paste the UCookie code, give it a name and save. Then open the store in a private window and check that the consent window appears.",
      "If you build apps, you can do the same through the ikas API. Its documentation has a priority field for scripts that should run at the top of the page. Consent code has to run before other tags, so use that field.",
    ],
    sources: [["ikas, script hosting and integration (Turkish)", "https://builders.ikas.com/docs/storefront-events/hosting"]],
  },
  {
    id: "tsoft",
    q: "How do you add it to T-Soft?",
    a: [
      "On T-Soft we recommend Google Tag Manager. The T-Soft panel has a ready-made app for it in the app market under Bölümler (Sections), where you enter your GTM ID. You then add UCookie to the same GTM container as a template and leave the store code untouched.",
      "If you prefer to add code to the head directly, the name of that screen can differ between versions. Ask T-Soft support where it is and have the code placed before other tracking codes.",
    ],
    sources: [["T-Soft app market (Turkish)", "https://www.tsoftapps.com/"]],
  },
  {
    id: "gtm",
    q: "How do you set it up with Google Tag Manager?",
    a: [
      "If you use GTM, add the UCookie template to your container and fire the tag on the “Consent Initialization - All Pages” trigger. Google provides that trigger so consent settings run before any other tag. The template starts the signals as denied, reads the previous choice and loads the window.",
      "When you use the template, do not add the code to the site as well, or the window loads twice. For non-Google tags, require additional consent in Consent Settings: ad_storage for advertising, analytics_storage for analytics.",
    ],
    sources: [["Google, Tag Manager consent mode support", "https://support.google.com/tagmanager/answer/10718549?hl=en"]],
  },
  {
    id: "check",
    q: "How can you tell the setup is right?",
    a: [
      "Open your site in a private window and look at the cookie list without touching the consent window. If only necessary cookies are there, your tags are waiting for consent. Add ?ucookie_debug=1 to the address and UCookie opens a check window that shows whether the settings run in the right order.",
      "Do not stop at the home page. Product, basket and contact pages often run different tags. Try the reject option on those pages too.",
    ],
    sources: [],
  },
];

export const switchEn: Section[] = [
  {
    id: "when",
    q: "When should you switch cookie consent tools?",
    a: [
      "Switch when the tool does not do its job or no longer suits you. The clearest sign is a new cookie written after the visitor refused. Being unable to export records, waiting for support to change a sentence and scan results that do not match the real site are valid reasons too.",
      "Before switching, find out whether the problem is the tool or the setup. A tag that is not linked to a category runs without consent in every tool. In that case a new tool moves the problem instead of solving it.",
    ],
    sources: [],
  },
  {
    id: "what-moves",
    q: "What moves and what does not?",
    a: [
      "Your cookie list, wording and regional rules can move. Consents given in the old tool do not: visitors choose again in the new window. Do not delete the old records, though. If you ever need to show consent given before the switch, they are the only proof you have.",
      "Use this table while planning the move.",
    ],
    table: {
      columns: ["What", "How", "Note"],
      rows: [
        ["Cookie list", "Imported in bulk from CSV", "Name, provider, lifetime and category columns are read"],
        ["Window wording", "Entered in Banner Studio", "A good moment to review the text"],
        ["Regional rules", "Set up again in the panel", "Order matters, the first match applies"],
        ["Tag links", "Updated to the new category names", "This is where most mistakes happen"],
        ["Old consent records", "Exported from the old tool", "Keep them in your own archive"],
      ],
    },
    sources: [],
  },
  {
    id: "order",
    q: "In which order should you switch?",
    a: [
      "Prepare the new tool first, then remove the old one in the same release. Two tools running together show visitors two windows and can send Google conflicting signals. Adding the new code and deleting the old code should therefore go live as a single change.",
      "Keep to this order:",
    ],
    list: {
      ordered: true,
      items: [
        "Download the cookie list and the consent records from the old tool.",
        "Verify the domain in UCookie, run a scan and compare it with the old list.",
        "Prepare and publish the window, the regional rules and the languages.",
        "Replace the old category marks on your tags with the new categories.",
        "Remove the old code, add the new code in one release and clear the cache.",
        "Test accepting, rejecting and withdrawing in a private window.",
      ],
    },
    sources: [],
  },
  {
    id: "measurement",
    q: "Does switching break Google measurement?",
    a: [
      "With the right order measurement does not stop, but figures move in the first days. Every visitor chooses again, so the consent rate builds up from zero. Google tags start receiving Consent Mode signals from the new tool, and the default signals have to run before any Google code.",
      "Note the date of the switch in Analytics. Do not read the difference before and after as a campaign win or loss.",
    ],
    sources: [["Google Ads Help, consent mode", "https://support.google.com/google-ads/answer/10000067?hl=en"]],
  },
  {
    id: "after",
    q: "What needs updating after the switch?",
    a: [
      "Update your cookie policy. The old tool's own cookie leaves the list and UCookie's record joins it. If you serve the policy page from UCookie, the cookie table is fed from the panel. Check privacy notices that mention the old tool by name as well.",
      "Do not close the old account straight away. First make sure the records were downloaded, the files open and you have read the data deletion clause in the contract.",
    ],
    sources: [],
  },
];

export const shopEn: Section[] = [
  {
    id: "which",
    q: "Which cookies need consent in an online store?",
    a: [
      "Cookies that run the basket, the session and the payment are necessary and need no consent. Advertising pixels, remarketing, behaviour analytics and most recommendation tools do need it. The difficulty in a store is that both kinds run side by side on the same page, so every tag has to be sorted by purpose.",
      "Treat the split below as a starting point. The final decision depends on what the tool does on your site.",
    ],
    table: {
      columns: ["Tool", "Category", "Until consent"],
      rows: [
        ["Basket and session", "Necessary", "Runs"],
        ["Payment and fraud checks", "Necessary", "Runs"],
        ["Language and currency", "Functional", "Depends on the purpose"],
        ["Google Analytics, Hotjar", "Analytics", "Waits"],
        ["Meta, Google Ads, TikTok pixel", "Advertising", "Waits"],
      ],
    },
    sources: [["KVKK, Guideline on Cookie Applications (July 2025, Turkish)", "https://kvkk.gov.tr/Icerik/7353/Cerez-Uygulamalari-Hakkinda-Rehber"]],
  },
  {
    id: "conversion",
    q: "What happens to sales measurement without consent?",
    a: [
      "The sale still happens and the order shows in your store panel. What goes missing is the cookie that tells you which ad it came from. In the advanced mode of Google Consent Mode, tags send limited signals without writing cookies while consent is missing, and Google can use them for conversion modelling.",
      "Sales in the ad panel and in the store panel will therefore not be equal. Use the store panel for revenue and the ad panel to compare campaigns with each other.",
    ],
    sources: [["Google Ads Help, consent mode", "https://support.google.com/google-ads/answer/10000067?hl=en"]],
  },
  {
    id: "speed",
    q: "Does the consent window slow down shopping?",
    a: [
      "The window can sit in a corner or at the bottom without covering the page, so visitors keep shopping. The UCookie script is about 70 KB compressed and loads with defer, so drawing the page does not wait for it. Tags without consent are not loaded, which means those pages download fewer files.",
      "Check on a phone that the window does not cover the “Add to basket” button. On themes with a fixed bottom bar you may need to move the window above it.",
    ],
    sources: [],
  },
  {
    id: "email",
    q: "Does cookie consent cover campaign emails?",
    a: [
      "No. Cookie consent only covers cookies on the device. Campaign emails and text messages need their own permission, and in Türkiye those permissions are registered in the national Message Management System, known as İYS. Do not merge the two into one checkbox.",
      "Membership terms are a separate matter too. A visitor should not have to allow advertising cookies in order to complete a purchase.",
    ],
    sources: [["İYS, Message Management System (Turkish)", "https://iys.org.tr"]],
  },
  {
    id: "checklist",
    q: "What should a store check before going live?",
    a: [
      "Do not stop at the home page, walk through the whole purchase. Pixels are often added separately to the product, basket and thank-you pages. A tag that waits for consent on the home page can run without waiting on the order confirmation page.",
      "Try these steps in a private window:",
    ],
    list: {
      ordered: true,
      items: [
        "Open a product page without clicking anything and confirm that no advertising cookie is written.",
        "Reject, then add a product to the basket. The basket has to work.",
        "Check that no second consent window appears on the payment page.",
        "Place a test order and look at the tags on the thank-you page.",
        "Repeat the same path with consent and confirm that the tags run.",
      ],
    },
    sources: [],
  },
];

export const dataEn: Section[] = [
  {
    id: "record",
    q: "What does a consent record contain?",
    a: [
      "A record holds a randomly generated visitor ID, the time of the choice, the region, the device type and the accepted categories. It also notes whether the choice came from the window or the preferences, the language shown and the published window version. Name, email, phone number and IP address are not written to the consent record.",
      "When a visitor comes to you with a consent ID, you find the record with it. Without the ID, the panel does not tell you whose record it is.",
    ],
    table: {
      columns: ["Information", "In the record", "Why"],
      rows: [
        ["Visitor ID", "Yes", "To show one person's choices in order"],
        ["Time and region", "Yes", "To show which rule applied"],
        ["Categories, language, window version", "Yes", "To show what was accepted and with which wording"],
        ["Name, email, phone", "No", "Not needed as proof"],
        ["IP address", "No", "Used to find the country, not written to the record"],
      ],
    },
    sources: [],
  },
  {
    id: "ip",
    q: "What is the IP address used for?",
    a: [
      "The IP address is used to find the visitor's country and pick the right regional rule. The lookup runs in a local database on the UCookie server, so the address is not sent to an outside service for this. The consent record stores the region that was found, not the address itself.",
      "If the country cannot be found, UCookie does not guess and applies the general rule at the end of the list. We recommend keeping that rule on “ask first”.",
    ],
    sources: [],
  },
  {
    id: "access",
    q: "Who can access the records?",
    a: [
      "Access depends on roles. Owners and admins can export records, editors change site content and viewers only look. Changes and exports made in the panel are written to an audit log with the person and the time.",
      "When someone leaves the team, you remove their access on the members screen. API keys are separate: they are created with read or write permission and stop working as soon as you revoke them.",
    ],
    sources: [],
  },
  {
    id: "verification",
    q: "What does the verification code show?",
    a: [
      "The verification code on a consent receipt is the SHA-256 digest of the receipt's content. If a single letter changes, the digest no longer matches. That lets you check whether the receipt you hold is the same as the content UCookie produced.",
      "The code is not an official timestamp. If your organisation requires a timestamp from an authorised provider, mention it when we talk.",
    ],
    sources: [],
  },
  {
    id: "export",
    q: "How do you take your data out?",
    a: [
      "Consent records download as CSV or JSON, and the cookie list as CSV. You can send new consents to your own system with a webhook or fetch them regularly with an API key. If you change tools, this is how you take your records with you.",
      "Write to us about the country where records are kept, the retention period and the data processing agreement. Those belong in your contract rather than in general text on a website.",
    ],
    sources: [],
  },
];
