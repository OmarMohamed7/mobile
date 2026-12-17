/* Flutter version of the CV. Loaded after site-data.js and shares its
   contact details and education. Open as cv.html?v=flutter.
   Edit the Flutter-specific text here. */
const CV_FLUTTER = {
  educationLast: true,   // mobile roles: experience first, education after projects
  profile: {
    ...SITE.profile,
    title: "Senior Mobile Engineer | Flutter and Android (Kotlin)",
    summary: "Senior Mobile Engineer with 5+ years building production apps in Flutter and native Android (Kotlin) for fintech, insurance, e-commerce, EV charging and ride-hailing. Designs Clean Architecture and real-time features (WebSockets, SignalR) and builds CI/CD pipelines on Azure DevOps. Cut crash rates by 40% on the Tameeni app (1M+ downloads) and led a team of 3 engineers. Uses AI tools (Claude Code, Cursor) to speed up delivery.",
    training: [
      { name: "Android Nanodegree", where: "Udacity", when: "" },
      { name: "Data Science Nanodegree", where: "Udacity", when: "" },
      { name: "Data Science Internship", where: "ALX", when: "Jun 2023 - Sep 2024" }
    ]
  },
  /* the Flutter CV points at the mobile portfolio instead of listing every store link */
  contact: { ...SITE.contact, site: "https://omarmohamed7.github.io/mobile/" },
  cvFile: "Omar-Mohamed-Flutter-Developer.pdf",

  /* ---- used only by mobile.html (the mobile portfolio) ---- */
  apps: [
    { name: "Tameeni", kind: "Insurance", tint: "#1B5CFF",
      text: "Car insurance aggregator that compares 20+ providers, 1M+ downloads. I worked on state management, crash monitoring, payments and CI/CD.",
      tags: ["Flutter", "Sentry", "Azure DevOps"],
      play: "https://play.google.com/store/apps/details?id=tameeni.com", ios: "https://apps.apple.com/us/app/id1501339487" },
    { name: "LA7 Fitness", kind: "Fitness", tint: "#FF5B37",
      text: "Subscriptions, class booking, e-commerce over GraphQL, chat and payments, built end to end.",
      tags: ["Flutter", "GraphQL", "Payments"],
      play: "https://play.google.com/store/apps/details?id=com.shelterTech.la7", ios: "https://apps.apple.com/us/app/la7/id6692622061" },
    { name: "PT Finder", kind: "Fitness", tint: "#0FB5BA",
      text: "Connects people with certified personal trainers: searchable trainer profiles, locations and contact.",
      tags: ["Flutter", "BLoC"],
      play: "https://play.google.com/store/apps/details?id=com.shelterTech.ptfinder", ios: "https://apps.apple.com/us/app/pt-finder/id6739170257" },
    { name: "PT Finder Trainer", kind: "Fitness", tint: "#2E7DF6",
      text: "The trainer side of the same product: trainers build profiles with their specialties, activities, photos and videos.",
      tags: ["Flutter", "BLoC"],
      play: "https://play.google.com/store/apps/details?id=com.sheltertech.ptfinder.trainer.trainerptfinder", ios: "https://apps.apple.com/us/app/pt-finder-trainer/id6751919697" },
    { name: "ABSI", kind: "Security", tint: "#1FA971",
      text: "Secure file sharing. Flutter platform channels connect the app to native code for AES encryption.",
      tags: ["Flutter", "Platform channels", "AES"],
      play: "https://play.google.com/store/apps/details?id=com.sheltertech.absi2", ios: "https://apps.apple.com/us/app/absi/id6670169968" },
    { name: "Wee In", kind: "Events", tint: "#8A5CFF",
      text: "Event management with ticket tracking and attendee analytics.",
      tags: ["Flutter", "Analytics"],
      play: "https://play.google.com/store/apps/details?id=com.shelterTechnology.weeIn", ios: "https://apps.apple.com/us/app/wee-in/id6670319006" }
  ],
  decisions: [
    { title: "Live location and chat without rebuilding the map", where: "Ride-hailing app, ESC Tech Hub",
      text: "SignalR carries live trip location and rider-driver chat. BLoC event transformers throttle high-frequency location updates, so the map does not rebuild on every one.",
      tags: ["SignalR", "BLoC", "Mapbox"] },
    { title: "Streaming data that survives bad networks", where: "Real-time trading platform",
      text: "Live prices over WebSockets with throttled UI updates, automatic reconnection with exponential backoff, symbol resubscription, and a Hive cache with stale-data fallback and expiry.",
      tags: ["WebSockets", "RxDart", "Hive"] },
    { title: "Crashes found with data, then fixed", where: "Tameeni, Rasan",
      text: "Sentry and UXCam traced crashes to state-management defects. Fixing them cut the crash rate by 40%.",
      tags: ["Sentry", "UXCam", "State management"] },
    { title: "Releases without manual steps", where: "Rasan and ESC Tech Hub",
      text: "Azure DevOps pipelines automate build, test and release. On the ride-hailing app they also distribute builds to testers through Firebase App Distribution.",
      tags: ["Azure DevOps", "Firebase App Distribution"] },
    { title: "Payments wired into an insurance app", where: "Tameeni, Rasan",
      text: "Integrated and maintained the payment gateways, and built a POS payment integration from scratch including tag extraction and secure transmission to the backend.",
      tags: ["Payments", "POS", "Flutter"] },
    { title: "A card payment MVP on POS hardware", where: "ESC Tech Hub",
      text: "An EMV card processing MVP for SUNMI POS devices, built as a native Android app in Kotlin with Jetpack Compose. Requests and responses are AES encrypted, and the flow meets the backend's tokenization and card scheme requirements.",
      tags: ["Kotlin", "Jetpack Compose", "AES", "EMV"] },
    { title: "Images for a government violations system", where: "Shelter Technology",
      text: "Contributed to the image service behind the Centralized Traffic Violations System: a Python and FastAPI service that processes the images, with schema migrations behind it. On a compliance system, accuracy and stability are not cosmetic.",
      tags: ["Python", "FastAPI", "Image processing", "Migrations"] }
  ],
  skills: [
    { group: "Languages", items: ["Dart", "Kotlin", "Swift", "Java", "TypeScript"] },
    { group: "Frameworks and Libraries", items: ["Flutter", "Spring Boot", "React Native"] },
    { group: "Native Android", items: ["Kotlin", "Jetpack Compose"] },
    { group: "Tools and Platforms", items: ["Firebase", "Azure DevOps", "GitHub", "GitLab", "Docker", "Sentry", "UXCam"] },
    { group: "Architecture and Methodologies", items: ["BLoC", "Riverpod", "Provider", "Clean Architecture", "TDD", "Agile (Scrum, Kanban)"] },
    { group: "AI Dev Tools", items: ["Claude Code", "Cursor", "GitHub Copilot", "MCP", "LLM APIs"] },
    { group: "APIs and Protocols", items: ["REST", "GraphQL", "SOAP", "OAuth", "SignalR", "WebSockets"] }
  ],
  /* Newest first. ESC Tech Hub appears as two separate entries (each with its own
     title and dates) because the Rasan role sits between them in time. */
  experience: [
    {
      role: "Senior Flutter Developer (Contract)",
      org: "ESC Tech Hub",
      when: "May 2026 - Present",
      points: [
        "Building the rider app for a ride-hailing platform in Flutter, with Arabic and English (RTL and LTR) support.",
        "Used BLoC event transformers to throttle high-frequency location updates and avoid unnecessary map rebuilds.",
        "Built real-time features over SignalR, including live trip location tracking on Mapbox maps and in-trip chat between rider and driver.",
        "Built an Azure DevOps pipeline that builds the app and distributes it to testers through Firebase App Distribution and to the app stores."
      ]
    },
    {
      role: "Senior Software Engineer | Senior Flutter Engineer",
      org: "Rasan",
      when: "Dec 2024 - May 2026",
      points: [
        "Worked on Tameeni, a car insurance aggregator that compares 20+ providers (1M+ downloads).",
        "Worked with Product Owners and Business Analysts to turn BRDs and user stories into technical specifications and Flutter features.",
        "Used Sentry and UXCam to trace crashes to state-management defects and fixed them, cutting the crash rate by 40%.",
        "Integrated and maintained payment gateways and built a POS payment integration from scratch, including tag extraction and secure transmission to the backend.",
        "Built CI/CD pipelines on Azure DevOps that automate build, test and release.",
        "Integrated AI-assisted workflows into daily engineering: LLM tools for code generation, debugging, documentation drafts and faster PR reviews."
      ],
      links: [
        { label: "Tameeni on Google Play", url: "https://play.google.com/store/apps/details?id=tameeni.com" },
        { label: "Tameeni on App Store", url: "https://apps.apple.com/us/app/id1501339487" }
      ]
    },
    {
      role: "Senior Mobile Engineer (Freelance)",
      org: "ESC Tech Hub",
      when: "2024 - 2025",
      points: [
        "Built an EMV card processing MVP for SUNMI POS devices as a native Android app in Kotlin, with the UI in Jetpack Compose and modern Android practices.",
        "Worked across the app and the backend, including AES-based encryption of requests and responses between the two.",
        "Collaborated with backend teams to meet tokenization and card scheme protocol requirements."
      ]
    },
    {
      role: "Software Engineer",
      org: "Shelter Technology",
      when: "May 2021 - Dec 2024",
      points: [
        "Contributed to the Centralized Traffic Violations System, a government project, including its Python and FastAPI image processing service and its database migrations.",
        "Led a team of 3 engineers: mentored them, ran code reviews and owned delivery from requirements to release.",
        "Integrated native Android and iOS services to improve performance.",
        "Ran weekly knowledge-sharing sessions on Clean Architecture and TDD, improving team test coverage.",
        "Built the LA7 Fitness app with subscriptions, classes, e-commerce (GraphQL), chat and payments.",
        "Built PT Finder as a two-app product: a client app for finding certified personal trainers and a trainer app for building profiles and reaching trainees.",
        "Built the ABSI secure file-sharing app using Flutter platform channels and AES encryption.",
        "Built the Wee In event management app with ticket tracking and attendee analytics.",
        "Shipped LA7 Fitness, PT Finder, PT Finder Trainer, ABSI and Wee In to Google Play and the App Store."
      ],
      cvLinks: [{ label: "All apps and store links", url: "https://omarmohamed7.github.io/mobile/" }],
          },
    {
      role: "Software Developer",
      org: "Override Startup Software House",
      when: "Jun 2020 - May 2021",
      points: SITE.experience[SITE.experience.length - 1].points
    }
  ],
  projects: [
    {
      title: "E-Learning Platform with HLS Streaming",
      stack: ["Flutter", "FastAPI", "PostgreSQL", "FFmpeg"],
      repo: "https://github.com/OmarMohamed7/e-learning-app",
      cv: [
        "Built a full-stack e-learning platform demonstrating adaptive video streaming, with a Flutter client and a FastAPI backend for video transcoding and delivery.",
        "Designed an HLS pipeline with FFmpeg that turns uploaded MP4 videos into multi-bitrate variants (360p, 720p), configured through a PostgreSQL variant system with Alembic migrations.",
        "Built the Flutter client with Riverpod and Retrofit, streaming HLS directly, with watch progress stored locally in Isar for offline-first playback state.",
        "Structured the code as a monorepo with a separate backend and mobile app, documented in an architecture spec."
      ]
    },
    {
      title: "Real-Time Trading Platform",
      stack: ["Flutter", "BLoC", "RxDart", "WebSockets", "Hive", "Dio", "Clean Architecture"],
      cv: [
        "Built a real-time trading app that streams live stock market data over WebSockets with throttled, reactive UI updates.",
        "Designed a Clean Architecture with modular features, dependency inversion and event-driven state management using BLoC and RxDart.",
        "Implemented resilient WebSocket handling: automatic reconnection, exponential backoff, lifecycle-aware streaming and symbol resubscription.",
        "Built an offline-first cache with Hive, with stale-data fallback and expiration policies.",
        "Used Claude and Cursor for debugging and architecture review, which shortened iteration on WebSocket edge cases."
      ]
    }
  ]
};
