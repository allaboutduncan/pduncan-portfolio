window.SITE = {
  "person": {
    "name": "Phillip Duncan",
    "title": "Technical Program Leader",
    "location": "Nashville, TN",
    "headline": [
      "Program Leader",
      "Software Builder"
    ],
    "intro": "I turn company strategy into roadmaps, operating rhythms and clear executive narratives. I started my career as a web developer and never stopped building. Outside work I create open-source tools for self-hosters, including CLU, a comic library manager with 300+ stars on GitHub.",
    "email": "phillip.duncan@gmail.com",
    "github": "https://github.com/allaboutduncan",
    "linkedin": "https://linkedin.com/in/phillipduncan",
    "resumeUrl": "https://rx.cv/phillip.duncan/phillip-duncan-2"
  },
  "stats": [
    {
      "value": "1.1M",
      "label": "members moved to an in-house claims platform"
    },
    {
      "value": "42M+",
      "label": "data records migrated with minimal disruption"
    },
    {
      "value": "6,000+",
      "label": "AI camera units deployed across 21 countries"
    },
    {
      "value": "270k",
      "label": "Docker pulls for CLU and 311 GitHub stars"
    }
  ],
  "projects": [
    {
      "id": "clu-comics",
      "name": "CLU: Comic Library Utilities",
      "tagline": "Self-hosted comic library manager",
      "description": "A Flask web app that maintains large digital comic libraries from the browser. It converts CBR and PDF to CBZ in bulk, renames thousands of files to one pattern, edits pages inside a CBZ, and writes ComicInfo.xml metadata from Metron, ComicVine, GCD, AniList and MangaDex. It also has a built-in reader, pull lists, download automation, multi-user roles, a token API, OPDS feeds and Komga and Kavita reading sync. Shipped as a Docker image, with more than 400 test modules and CI for tests, lint and security scans.",
      "stack": [
        "Python",
        "Flask",
        "SQLite",
        "JavaScript",
        "Docker"
      ],
      "tags": [
        "Comics",
        "Self-hosted"
      ],
      "repo": "https://github.com/allaboutduncan/clu-comics",
      "url": "https://clucomics.org",
      "visibility": "public",
      "show": true,
      "featured": true,
      "media": {
        "type": "image",
        "src": "media/clu-publisher.png",
        "alt": "CLU Publisher page showing collection, file counts and reading UI"
      }
    },
    {
      "id": "foreground",
      "name": "Foreground",
      "tagline": "Wall-mounted Dashboard with interactive widgets",
      "description": "Foreground turns any spare screen into an always-on dashboard for your home or office, showing a grid of widgets such as a clock, weather, your calendar and what's playing. When something deserves attention (a record starts, a meeting begins, a scheduled time arrives), the relevant widget takes over the whole screen, then hands it back when it's done. It comes with three themes and is easy to extend: each widget is just a folder, and any device on your network can drive it through a simple HTTP API.",
      "stack": [
        "Python",
        "Raspberry Pi",
        "Home Assistant",
        "WebSockets"
      ],
      "tags": [
        "Hardware",
        "Self-hosted"
      ],
      "repo": "https://github.com/allaboutduncan/foreground",
      "url": "",
      "visibility": "public",
      "show": true,
      "featured": true,
      "media": {
        "type": "image",
        "src": "media/foreground-demo.gif",
        "alt": "Foreground UI"
      }
    },
    {
      "id": "mtg-stats",
      "name": "EDH Stats",
      "tagline": "Commander game tracking for playgroups",
      "description": "A web app and Discord bot for Magic: The Gathering Commander groups. Players log games and decks, then see win rates, ELO ratings, rivalries and streaks, with weekly summaries posted to their Discord server. Sign-in is Discord OAuth scoped to each guild. Decks import from Moxfield and Archidekt, and every player can pull their own stats from a read-only API.",
      "stack": [
        "Python",
        "Flask",
        "SQLAlchemy",
        "PostgreSQL",
        "Redis",
        "Discord bot",
        "Docker"
      ],
      "tags": [
        "MTG",
        "Self-hosted"
      ],
      "repo": "",
      "url": "https://edhstats.com",
      "visibility": "private",
      "show": true,
      "featured": true,
      "media": {
        "type": "image",
        "src": "media/edhstats-home.jpg",
        "alt": "EDH Stats homepage"
      }
    },
    {
      "id": "chapter-house",
      "name": "Chapter House",
      "tagline": "Multiplayer card-driven dungeon game for the browser",
      "description": "A cooperative, card-driven dungeon adventure that friends join by link. A FastAPI server runs the rules and browsers stay in sync over WebSockets, with no front-end framework and no build step. Adventures ship as modules of JSON cards, art and a theme, made in an in-app card workshop and shared as zip files. Optional Google sign-in, SQLite play history, one Docker container.",
      "stack": [
        "Python",
        "FastAPI",
        "WebSockets",
        "Vanilla JS",
        "SQLite",
        "Docker"
      ],
      "tags": [
        "Games",
        "Self-hosted"
      ],
      "repo": "",
      "url": "",
      "visibility": "private",
      "show": true,
      "featured": true,
      "media": {
        "type": "image",
        "src": "media/chapter-house.png",
        "alt": "Chapter House Games homepage"
      }
    },
    {
      "id": "arena-tracker",
      "name": "Arena Tracker",
      "tagline": "Self-hosted MTG Arena match tracker",
      "description": "Follows MTG Arena's Player.log, reconstructs each match and serves a local web UI. Match data stays on the machine: the only outbound request fetches card names and art from Scryfall. One TypeScript codebase runs as a Windows desktop app or as a Docker container.",
      "stack": [
        "TypeScript",
        "Fastify",
        "React",
        "SQLite",
        "Electron",
        "Vite",
        "Vitest"
      ],
      "tags": [
        "MTG",
        "Self-hosted"
      ],
      "repo": "",
      "url": "",
      "visibility": "private",
      "show": true,
      "featured": true,
      "media": {
        "type": "image",
        "src": "media/arena-tracker.png",
        "alt": "MTG Arena Tracker UI"
      }
    },
    {
      "id": "status-pi",
      "name": "status-pi",
      "tagline": "Wall-mounted busy/free board",
      "description": "A Raspberry Pi Zero 2 W and a 3.5-inch LCD that answer one question for anyone walking past: is this person in a meeting? It draws straight to the Linux framebuffer with no browser or desktop, flips to BUSY within a second when Home Assistant reports a live microphone or camera, and shows the next accepted meeting when free.",
      "stack": [
        "Python",
        "Raspberry Pi",
        "Home Assistant",
        "WebSockets"
      ],
      "tags": [
        "Hardware",
        "Self-hosted"
      ],
      "repo": "https://github.com/allaboutduncan/status-pi",
      "url": "",
      "visibility": "public",
      "show": true,
      "featured": false,
      "media": {
        "type": "image",
        "src": "media/status-pi.png",
        "alt": "Status Pi UI Example from Web Control Panel"
      }
    },
    {
      "id": "clu-comics-client",
      "name": "CLU Reader",
      "tagline": "Companion reading app for CLU, in development",
      "description": "A Flutter client for Windows, iOS and Android. It browses a CLU server, downloads comics for offline reading and syncs reading progress back when online.",
      "stack": [
        "Flutter",
        "Dart",
        "Riverpod",
        "Drift"
      ],
      "tags": [
        "Comics",
        "Mobile"
      ],
      "repo": "https://github.com/allaboutduncan/clu-comics-client",
      "url": "",
      "visibility": "public",
      "show": true,
      "featured": false,
      "media": {
        "type": "image",
        "src": "media/clu-reader-720.gif",
        "alt": "CLU Reader"
      }
    },
    {
      "id": "clu-docs",
      "name": "CLU Documentation",
      "tagline": "The documentation and setup site for CLU",
      "description": "More than 100 pages of install guides, feature walkthroughs and release notes for CLU, built with MkDocs Material.",
      "stack": [
        "MkDocs",
        "Markdown"
      ],
      "tags": [
        "Comics",
        "Docs"
      ],
      "repo": "https://github.com/allaboutduncan/clu-docs",
      "url": "https://clucomics.org",
      "visibility": "public",
      "show": true,
      "featured": false,
      "media": {
        "type": "image",
        "src": "media/clucomics.png",
        "alt": "Landing page for CluComics.org"
      }
    },
    {
      "id": "coda-sync-tools",
      "name": "Coda Sync Tools",
      "tagline": "Automated media and collection sync tools for Coda",
      "description": "A collection of Dockerized Python daemons (plus a TypeScript Coda Pack) that keep Coda tables in sync with external trackers: Discogs records, TVMaze shows with air dates and push notifications, movies with poster art, books by ISBN, and BoardGameGeek collections and plays, with generated banner covers stored on S3.",
      "stack": [
        "Python",
        "TypeScript",
        "Coda API",
        "Coda Pack SDK",
        "AWS S3",
        "Docker"
      ],
      "tags": [
        "Automation"
      ],
      "repo": "",
      "url": "",
      "links": [
        {
          "label": "coda-discogs",
          "url": "https://github.com/allaboutduncan/coda-discogs"
        },
        {
          "label": "coda-tv",
          "url": "https://github.com/allaboutduncan/coda-tv"
        },
        {
          "label": "coda-movies",
          "url": "https://github.com/allaboutduncan/coda-movies"
        },
        {
          "label": "coda-isbn",
          "url": "https://github.com/allaboutduncan/coda-isbn"
        },
        {
          "label": "coda-bgg",
          "url": "https://github.com/allaboutduncan/coda-bgg"
        }
      ],
      "visibility": "private",
      "show": true,
      "featured": false,
      "media": {
        "type": "image",
        "src": "media/coda-tv.png",
        "alt": "Coda TV Database Populated by Coda-TV"
      }
    },
    {
      "id": "ourlg-trade",
      "name": "OurLG Trade",
      "tagline": "Card pricing for a local MTG group",
      "description": "Paste a card list and get current Scryfall prices for each card, so trades inside a local playgroup start from the same numbers.",
      "stack": [
        "Python",
        "Flask",
        "Scryfall API",
        "Docker"
      ],
      "tags": [
        "MTG"
      ],
      "repo": "",
      "url": "",
      "visibility": "private",
      "show": true,
      "featured": false,
      "media": {
        "type": "image",
        "src": "media/ourlg.png",
        "alt": "OurLG Trade with prices for 3 cards"
      }
    },
    {
      "id": "notion-isbn",
      "name": "Notion-ISBN",
      "tagline": "A Notion library that fills itself in",
      "description": "Reads ISBNs from a Notion database, fills in book details from the Google Books API and generates banner-style page covers. Runs in Docker with optional push notifications.",
      "stack": [
        "Python",
        "Notion API",
        "Google Books API",
        "Docker"
      ],
      "tags": [
        "Automation"
      ],
      "repo": "https://github.com/allaboutduncan/notion-isbn",
      "url": "",
      "visibility": "public",
      "show": true,
      "featured": false,
      "media": {
        "type": "image",
        "src": "media/notion-isbn.png",
        "alt": "Notion Books Database populated by Notion-ISBN"
      }
    },
    {
      "id": "notion-tv-app",
      "name": "notion-tv-app",
      "tagline": "TV and movie tracking for Notion",
      "description": "Keeps a Notion database of shows up to date with season data, new episode checks and generated banners.",
      "stack": [
        "Python",
        "Notion API",
        "Docker"
      ],
      "tags": [
        "Automation"
      ],
      "repo": "https://github.com/allaboutduncan/notion-tv-app",
      "url": "",
      "visibility": "public",
      "show": false,
      "featured": false,
      "media": {
        "type": "",
        "src": "",
        "alt": ""
      }
    },
    {
      "id": "notion-discogs",
      "name": "notion-discogs",
      "tagline": "Discogs collection sync for Notion",
      "description": "Adds new Discogs records to a Notion database with track lists and banner art.",
      "stack": [
        "Python",
        "Notion API",
        "Discogs API",
        "Docker"
      ],
      "tags": [
        "Automation"
      ],
      "repo": "",
      "url": "",
      "visibility": "private",
      "show": false,
      "featured": false,
      "media": {
        "type": "",
        "src": "",
        "alt": ""
      }
    },
    {
      "id": "notion-movie",
      "name": "notion-movie",
      "tagline": "Movie data for Notion",
      "description": "Fills a Notion movie database with details and banner images.",
      "stack": [
        "Python",
        "Notion API",
        "Docker"
      ],
      "tags": [
        "Automation"
      ],
      "repo": "",
      "url": "",
      "visibility": "private",
      "show": false,
      "featured": false,
      "media": {
        "type": "",
        "src": "",
        "alt": ""
      }
    },
    {
      "id": "notion-helper",
      "name": "notion-helper",
      "tagline": "The first Notion media sync",
      "description": "The original Notion movie and TV helper that the later sync services grew out of.",
      "stack": [
        "Python",
        "Notion API",
        "Docker"
      ],
      "tags": [
        "Automation"
      ],
      "repo": "",
      "url": "",
      "visibility": "private",
      "show": false,
      "featured": false,
      "media": {
        "type": "",
        "src": "",
        "alt": ""
      }
    },
    {
      "id": "nfckeychain-cal",
      "name": "NFC keychain calendar",
      "tagline": "Tap a tag, refresh an e-paper agenda",
      "description": "A Raspberry Pi with an e-paper display that renders the day's calendar events and redraws when a specific NFC tag is tapped.",
      "stack": [
        "Python",
        "Raspberry Pi",
        "E-paper",
        "NFC"
      ],
      "tags": [
        "Hardware"
      ],
      "repo": "",
      "url": "",
      "visibility": "private",
      "show": false,
      "featured": false,
      "media": {
        "type": "",
        "src": "",
        "alt": ""
      }
    },
    {
      "id": "clu-custom-covers",
      "name": "CLU custom covers",
      "tagline": "Publisher folder art for comic libraries",
      "description": "A set of more than 250 publisher cover images for use as folder thumbnails in comic libraries.",
      "stack": [
        "Design"
      ],
      "tags": [
        "Comics"
      ],
      "repo": "https://github.com/allaboutduncan/clu-custom-covers",
      "url": "",
      "visibility": "public",
      "show": false,
      "featured": false,
      "media": {
        "type": "",
        "src": "",
        "alt": ""
      }
    },
    {
      "id": "nfomusicvideos",
      "name": "NFOMusicVideos",
      "tagline": "Fork of a Kodi music video NFO editor",
      "description": "A fork of an Electron app for creating and editing Kodi NFO files for a music video collection.",
      "stack": [
        "Electron",
        "JavaScript"
      ],
      "tags": [
        "Self-hosted"
      ],
      "repo": "https://github.com/allaboutduncan/NFOMusicVideos",
      "url": "",
      "visibility": "fork",
      "show": false,
      "featured": false,
      "media": {
        "type": "",
        "src": "",
        "alt": ""
      }
    }
  ],
  "about": {
    "heading": "About Me",
    "sections": [
      {
        "title": "What I do",
        "paragraphs": [
          "I lead large, cross-functional technical programs. At SmithRx I ran the company-wide migration of our core claims-processing platform off a $2.5M-a-year vendor system and onto an in-house platform. It went from first production claim to 100% adoption in under a year, with minimal impact to 1.1M active customers. I also built the cross-org planning and governance model the leadership team runs on, and I launched the company's first hackathon (140+ participants, 23 teams).",
          "Before that, I spent two years at Amazon deploying computer-vision and AI systems at global scale: 6,000+ depth-sensing units across 1,400+ locations in 21 countries. At Lyft I led the move of customer support from email and desk phones to in-app chat, shifting 72% of support volume to chat for 4K associates in four countries."
        ]
      },
      {
        "title": "How I got here",
        "paragraphs": [
          "I have a BA in Graphic Communication from Middle Tennessee State University, and I spent my first decade as a web developer and web manager. I built class-schedule systems, redesigned corporate sites, and ran global CMS projects serving 50,000+ pages across 22 country and language combinations. That background shapes how I run programs. I can read the code, talk to the engineers, and still explain the trade-offs to an executive in a paragraph."
        ]
      }
    ]
  },
  "experience": [
    {
      "role": "Senior Technical Program Manager III",
      "company": "SmithRx",
      "place": "San Francisco, CA",
      "dates": "Mar 2023 to present",
      "points": [
        "Led the migration of core claims processing from a $2.5M per year vendor to an in-house platform, from the first production claim in October 2025 to 100% adoption in August 2026 across 1.1M active members and 42M+ data records.",
        "Directed company-wide readiness for the 1/1/2026 enrollment of about 360K new members with a 53-component red, yellow, green Tech Readiness Assessment.",
        "Designed the quarterly intake, triage and scoring framework in Jira Product Discovery and led the 2027 move to twice-yearly OKR portfolio planning.",
        "Built an AI-assisted Enterprise Ticket Dashboard in Google Apps Script with weighted client health scoring, adopted by Account Management leadership.",
        "Launched the company's first hackathon (140+ participants, 23 teams) and ran three Product and Engineering leadership offsites."
      ]
    },
    {
      "role": "Technical Program Manager",
      "company": "Amazon",
      "place": "Nashville, TN",
      "dates": "Dec 2020 to Feb 2023",
      "points": [
        "Deployed and supported 6,000+ stand-alone AI depth-sensing camera units across 1,400+ locations in 21 countries.",
        "Took a machine learning inventory system to field alpha in 7 North American fulfillment centers in 9 months, counting objects with at least 92% accuracy.",
        "Managed per-site deployment cost, hardware procurement, CapEx, OpEx and a three-year entitlement of $39.3M."
      ]
    },
    {
      "role": "Technical Project Manager",
      "company": "Lyft",
      "place": "Nashville, TN",
      "dates": "May 2018 to Dec 2020",
      "points": [
        "Moved customer support from email and desk phones to a software-based phone and chat system, shifting 72% of support volume to chat over 18 months.",
        "Built out chat in the driver and rider apps alongside a support tool and training program for 4K support associates in four countries."
      ]
    },
    {
      "role": "Technical Services Lead",
      "company": "Emma",
      "place": "Nashville, TN",
      "dates": "Aug 2015 to May 2018",
      "points": [
        "Led engineers and contractors integrating client systems with the Emma API, and shaped Technical Services into a lean department that generated about $300K of sales in 2017."
      ]
    },
    {
      "role": "Web Manager",
      "company": "SVP Worldwide",
      "place": "LaVergne, TN",
      "dates": "Mar 2011 to Nov 2015",
      "points": [
        "Managed the $700K Husqvarna Viking and $600K PFAFF website redesigns on Kentico CMS, serving 50,000+ pages across 22 country and language combinations."
      ]
    },
    {
      "role": "Senior Web Developer",
      "company": "Fleet One",
      "place": "Nashville, TN",
      "dates": "Jul 2006 to Mar 2011",
      "points": [
        "Redesigned FleetOne.com and moved it, the company intranet and secondary sites to DotNetNuke."
      ]
    }
  ],
  "skills": [
    {
      "group": "Program leadership",
      "items": [
        "Technical program management",
        "Strategic planning and OKRs",
        "Cross-org governance",
        "Executive communication",
        "Vendor management",
        "Incident remediation",
        "Process optimization"
      ]
    },
    {
      "group": "Build",
      "items": [
        "Python",
        "Flask",
        "FastAPI",
        "TypeScript",
        "React",
        "SQL (PostgreSQL, SQLite, MySQL)",
        "Docker",
        "GitHub Actions",
        "Google Apps Script",
        "REST APIs and WebSockets"
      ]
    },
    {
      "group": "Tools",
      "items": [
        "Jira and Jira Product Discovery",
        "Confluence",
        "Claude and Gemini",
        "Zendesk",
        "Salesforce",
        "Twilio",
        "Asana",
        "Google Analytics"
      ]
    }
  ],
  "education": {
    "degree": "BA, Graphic Communication, with minors in English and Art",
    "school": "Middle Tennessee State University",
    "year": "2000"
  }
};
