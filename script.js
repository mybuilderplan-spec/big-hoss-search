const searchData = [
    { "title": "Google", "url": "https://www.google.com", "description": "The world's most popular search engine for information, images, and videos." },
    { "title": "Bing", "url": "https://www.bing.com", "description": "Microsoft's search engine and AI companion for finding news and info." },
    { "title": "Baidu", "url": "https://www.baidu.com", "description": "The leading Chinese language search engine and AI technology company." },
    { "title": "Yandex", "url": "https://yandex.com", "description": "Russian multinational providing search and internet-related products." },
    { "title": "DuckDuckGo", "url": "https://duckduckgo.com", "description": "Privacy-focused search engine that doesn't track your search history." },
    { "title": "YouTube", "url": "https://www.youtube.com", "description": "Enjoy the videos and music you love, upload content, and share it all." },
    { "title": "Facebook", "url": "https://www.facebook.com", "description": "Connect with friends, family and other people you know globally." },
    { "title": "Instagram", "url": "https://www.instagram.com", "description": "Capture, edit & share photos and videos with friends and family." },
    { "title": "Twitter / X", "url": "https://x.com", "description": "Real-time news, entertainment, and politics microblogging platform." },
    { "title": "LinkedIn", "url": "https://www.linkedin.com", "description": "World's largest professional network for careers and business." },
    { "title": "TikTok", "url": "https://www.tiktok.com", "description": "Leading destination for short-form mobile videos and creativity." },
    { "title": "Reddit", "url": "https://www.reddit.com", "description": "The front page of the internet. A network of community forums." },
    { "title": "Discord", "url": "https://discord.com", "description": "Easy way to talk over voice, video, and text for global communities." },
    { "title": "WhatsApp", "url": "https://www.whatsapp.com", "description": "Simple, secure, and reliable messaging and calling used worldwide." },
    { "title": "OpenAI / ChatGPT", "url": "https://openai.com", "description": "AI research company creating safe and beneficial artificial intelligence." },
    { "title": "Claude AI", "url": "https://claude.ai", "description": "Helpful and harmless AI assistant by Anthropic." },
    { "title": "GitHub", "url": "https://github.com", "description": "The world's leading platform for software development and hosting." },
    { "title": "Stack Overflow", "url": "https://stackoverflow.com", "description": "Largest community for developers to learn and share knowledge." },
    { "title": "MDN Web Docs", "url": "https://developer.mozilla.org", "description": "Authoritative documentation for HTML, CSS, and JavaScript." },
    { "title": "W3Schools", "url": "https://www.w3schools.com", "description": "The world's largest web developer tutorial site." },
    { "title": "Amazon", "url": "https://www.amazon.com", "description": "Global leader in e-commerce, cloud computing, and streaming." },
    { "title": "eBay", "url": "https://www.ebay.com", "description": "Buy and sell electronics, cars, fashion, and collectibles globally." },
    { "title": "Alibaba", "url": "https://www.alibaba.com", "description": "Leading B2B marketplace for global trade and wholesale." },
    { "title": "Mercado Libre", "url": "https://www.mercadolibre.com", "description": "The most popular e-commerce ecosystem in Latin America." },
    { "title": "Flipkart", "url": "https://www.flipkart.com", "description": "One of India's leading online shopping marketplaces." },
    { "title": "Wikipedia", "url": "https://www.wikipedia.org", "description": "The free encyclopedia that anyone can edit, in many languages." },
    { "title": "BBC News", "url": "https://www.bbc.com/news", "description": "International news and reporting from the British Broadcasting Corp." },
    { "title": "The New York Times", "url": "https://www.nytimes.com", "description": "Live news, investigations, and opinion by NYT journalists." },
    { "title": "Al Jazeera", "url": "https://www.aljazeera.com", "description": "Global news network headquartered in Doha, Qatar." },
    { "title": "CNN", "url": "https://www.cnn.com", "description": "Breaking news and latest video coverage from around the world." },
    { "title": "Netflix", "url": "https://www.netflix.com", "description": "Leading global streaming entertainment service for movies and TV." },
    { "title": "Spotify", "url": "https://www.spotify.com", "description": "Digital music service providing access to millions of songs." },
    { "title": "Twitch", "url": "https://www.twitch.tv", "description": "World's leading live streaming platform for gamers." },
    { "title": "among us free", "url": "http://amongusfree.io", "description": "play amoung us free without download" },
    { "title": "Roblox", "url": "https://www.roblox.com", "description": "Global platform where millions of people gather together every day to imagine, create, and share experiences." },
    { "title": "Steam", "url": "https://store.steampowered.com", "description": "The ultimate destination for playing, discussing, and creating games." },
    { "title": "Epic Games", "url": "https://www.epicgames.com", "description": "Store and platform for popular titles like Fortnite and the Unreal Engine." },
    { "title": "IGN", "url": "https://www.ign.com", "description": "Your #1 source for gaming news, reviews, and walkthroughs." },
    { "title": "GameSpot", "url": "https://www.gamespot.com", "description": "Gaming news, reviews, and videos." },
    { "title": "Minecraft", "url": "https://www.minecraft.net", "description": "The official site for the sandbox game about placing blocks and going on adventures." },
    { "title": "Perplexity AI", "url": "https://www.perplexity.ai", "description": "AI-powered search engine that provides direct answers with citations." },
    { "title": "Gemini", "url": "https://gemini.google.com", "description": "Google's conversational AI assistant and creative collaborator." },
    { "title": "Midjourney", "url": "https://www.midjourney.com", "description": "An independent research lab exploring new mediums of thought and expanding imaginative powers with AI imagery." },
    { "title": "Hugging Face", "url": "https://huggingface.co", "description": "The platform where the machine learning community collaborates on models, datasets, and apps." },
    { "title": "Character.AI", "url": "https://character.ai", "description": "Where you can chat with AI characters and create your own." },
    { "title": "Jasper AI", "url": "https://www.jasper.ai", "description": "AI writer and marketing software for teams to create high-quality content." },
    { "title": "Manorama Online", "url": "https://www.manoramaonline.com", "description": "Leading news portal in Malayalam, very popular in Kerala." },
    { "title": "The Hindu", "url": "https://www.thehindu.com", "description": "National newspaper with strong roots and headquarters in Chennai, South India." },
    { "title": "Puthiya Thalaimurai", "url": "https://www.puthiyathalaimurai.com", "description": "Popular Tamil news and infotainment website." },
    { "title": "Eenadu", "url": "https://www.eenadu.net", "description": "The largest Telugu news portal popular in Andhra Pradesh and Telangana." },
    { "title": "Prajavani", "url": "https://www.prajavani.net", "description": "Major Kannada news website focused on Karnataka." },
    { "title": "Zomato India", "url": "https://www.zomato.com/india", "description": "Popular food delivery and restaurant discovery service across India." },
    { "title": "BookMyShow", "url": "https://in.bookmyshow.com", "description": "India's biggest entertainment ticketing platform." },
    { "title": "Myntra", "url": "https://www.myntra.com", "description": "Major fashion e-commerce site, headquartered in Bengaluru." },
    { "title": "JioSaavn", "url": "https://www.jiosaavn.com", "description": "India's leading music streaming service with millions of songs in multiple languages." },
    { "title": "Hotstar (Disney+ Hotstar)", "url": "https://www.hotstar.com", "description": "India's largest premium streaming platform for live sports, movies, and TV shows." },
    { "title": "Paytm", "url": "https://paytm.com", "description": "India's leading financial services company and digital payment platform." },
    { "title": "MakeMyTrip", "url": "https://www.makemytrip.com", "description": "One of India's oldest and most popular online travel companies for flights and hotels." },
    { "title": "Inshorts", "url": "https://www.inshorts.com", "description": "India's highest-rated news app that selects the latest news in 60 words." },
    { "title": "NDTV", "url": "https://www.ndtv.com", "description": "One of India's most trusted news networks for national and international news." },
    { "title": "IndiaMart", "url": "https://www.indiamart.com", "description": "India's largest online B2B marketplace, connecting buyers with suppliers." },
    { "title": "Swiggy", "url": "https://www.swiggy.com", "description": "Popular Indian on-demand food delivery platform based in Bengaluru." },
    { "title": "Cricbuzz", "url": "https://www.cricbuzz.com", "description": "The most popular Indian website for live cricket scores and news." },
    { "title": "IRCTC", "url": "https://www.irctc.co.in", "description": "The official Indian Railways portal for train ticket bookings." },
    { "title": "WeChat", "url": "https://www.wechat.com", "description": "China's 'app for everything' - messaging, social media, and payments." },
    { "title": "LINE", "url": "https://line.me", "description": "Most popular messaging app in Japan, Thailand, and Taiwan." },
    { "title": "Grab", "url": "https://www.grab.com", "description": "Southeast Asia's leading super-app for ride-hailing and food delivery." },
    { "title": "Shopee", "url": "https://shopee.com", "description": "The leading e-commerce platform in Southeast Asia and Taiwan." },
    { "title": "Naver", "url": "https://www.naver.com", "description": "South Korea's primary search engine and web portal." },
    { "title": "Rakuten", "url": "https://www.rakuten.co.jp", "description": "Japan's largest e-commerce and retail website." },
    { "title": "Lazada", "url": "https://www.lazada.com", "description": "Major Southeast Asian e-commerce destination owned by Alibaba." },
    { "title": "Coupang", "url": "https://www.coupang.com", "description": "The largest e-commerce website in South Korea." },
    { "title": "Hulu", "url": "https://www.hulu.com", "description": "U.S.-based streaming service for current TV shows and movies." },
    { "title": "Reddit", "url": "https://www.reddit.com", "description": "Massive American social news and discussion website." },
    { "title": "Walmart", "url": "https://www.walmart.com", "description": "Online storefront for the world's largest American retail corporation." },
    { "title": "Target", "url": "https://www.target.com", "description": "Popular American retail website for fashion, home, and electronics." },
    { "title": "Craigslist", "url": "https://www.craigslist.org", "description": "American classified advertisements website for housing, jobs, and items." },
    { "title": "Etsy", "url": "https://www.etsy.com", "description": "American e-commerce site focused on handmade or vintage items and supplies." },
    { "title": "Zillow", "url": "https://www.zillow.com", "description": "The leading real estate and rental marketplace in the United States." },
    { "title": "DoorDash", "url": "https://www.doordash.com", "description": "The largest food delivery platform in the United States." },
    { "title": "Quora", "url": "https://www.quora.com", "description": "American social question-and-answer website based in California." },
    { "title": "Weibo", "url": "https://weibo.com", "description": "The 'Chinese Twitter' - one of China's largest social media platforms." },
    { "title": "Grab", "url": "https://www.grab.com", "description": "Southeast Asia's leading super-app for ride-hailing, food delivery, and payments." },
    { "title": "Shopee", "url": "https://shopee.com", "description": "The primary e-commerce destination for Southeast Asia and Taiwan." },
    { "title": "Lazada", "url": "https://www.lazada.com", "description": "Top-tier Southeast Asian online shopping mall owned by Alibaba." },
    { "title": "Tokopedia", "url": "https://www.tokopedia.com", "description": "Indonesia's largest e-commerce platform and technology unicorn." },
    { "title": "Gojek", "url": "https://www.gojek.com", "description": "The 'on-demand' everything app serving Indonesia and SE Asia." },
    { "title": "Bilibili", "url": "https://www.bilibili.com", "description": "Chinese video sharing website themed around animation, comics, and games." },
    { "title": "Kakao", "url": "https://www.kakaocorp.com", "description": "South Korean internet company famous for KakaoTalk and web portal Daum." },    { "title": "Pinterest", "url": "https://www.pinterest.com", "description": "Visual discovery engine for finding ideas like recipes and home inspiration." },
    { "title": "Snapchat", "url": "https://www.snapchat.com", "description": "Popular American visual messaging app for fast photo and video sharing." },
    { "title": "Airbnb", "url": "https://www.airbnb.com", "description": "Global marketplace for vacation rentals and travel experiences." },
    { "title": "Uber", "url": "https://www.uber.com", "description": "The world's largest mobility service provider for ride-hailing and delivery." },
    { "title": "Expedia", "url": "https://www.expedia.com", "description": "Comprehensive American travel tech company for booking flights and hotels." },
    { "title": "Medium", "url": "https://medium.com", "description": "Open writing platform where experts and developers share ideas and stories." },
    { "title": "Disney+", "url": "https://www.disneyplus.com", "description": "American subscription video-on-demand streaming service." },
    { "title": "HBO Max", "url": "https://www.max.com", "description": "Premium American streaming service featuring HBO, Warner Bros., and DC content." },    { "title": "Notion", "url": "https://www.notion.so", "description": "All-in-one workspace for notes, tasks, wikis, and databases." },
    { "title": "Slack", "url": "https://slack.com", "description": "The leading professional communication and team collaboration platform." },
    { "title": "Canva", "url": "https://www.canva.com", "description": "User-friendly graphic design platform for creating social media graphics." },
    { "title": "Zoom", "url": "https://zoom.us", "description": "American communications technology company providing video telephony." },
    { "title": "Coursera", "url": "https://www.coursera.org", "description": "Massive open online course provider founded by Stanford professors." },
    { "title": "Chennai Super Kings (CSK)", "url": "https://www.chennaisuperkings.com", "description": "Official website of the IPL team CSK, the pride of Tamil Nadu." },
    { "title": "IPL Official", "url": "https://www.iplt20.com", "description": "The official site for Indian Premier League scores, news, and highlights." },
    { "title": "Vikatan", "url": "https://www.vikatan.com", "description": "Leading Tamil magazine and news outlet covering politics and entertainment." },
    { "title": "Thanthi TV", "url": "https://www.thanthitv.com", "description": "Popular 24-hour Tamil news channel website." },
    { "title": "Dina Thanthi", "url": "https://www.dailythanthi.com", "description": "The highest circulated Tamil daily newspaper." },
    { "title": "Tamil Nadu Government Portal", "url": "https://www.tn.gov.in", "description": "Official portal for Tamil Nadu state government services and info." },
    { "title": "TNEB (TANGEDCO)", "url": "https://www.tangedco.gov.in", "description": "Official site for Tamil Nadu electricity bill payments and services." },
    { "title": "TNEGA", "url": "https://www.tnega.tn.gov.in", "description": "Tamil Nadu e-Governance Agency for online citizen services." },
    { "title": "Behindwoods", "url": "https://www.behindwoods.com", "description": "Leading source for Tamil cinema (Kollywood) news and reviews." },
    { "title": "Sify Tamil", "url": "https://www.sify.com/tamil", "description": "Tamil news, movies, and lifestyle content portal." },
    { "title": "Sun NXT", "url": "https://www.sunnxt.com", "description": "Streaming service for Sun TV Network's Tamil movies and shows." },
    { "title": "Greater Chennai Corporation", "url": "https://chennaicorporation.gov.in", "description": "Civic services portal for the city of Chennai." },
    { "title": "TNSTC", "url": "https://www.tnstc.in", "description": "Official Tamil Nadu State Transport Corporation bus booking site." },
    { "title": "Aavin", "url": "https://aavin.tn.gov.in", "description": "Official website for the Tamil Nadu Co-operative Milk Producers' Federation." },
    { "title": "Maalaimalar", "url": "https://www.maalaimalar.com", "description": "Popular Tamil evening daily news website." },
    { "title": "Apple TV+", "url": "https://tv.apple.com", "description": "Streaming service featuring Apple Originals from the world's greatest storytellers." },
    { "title": "Paramount+", "url": "https://www.paramountplus.com", "description": "Direct-to-consumer digital subscription video-on-demand from Paramount Global." },
    { "title": "Crunchyroll", "url": "https://www.crunchyroll.com", "description": "The world's largest destination for anime and manga." },
    { "title": "iQIYI", "url": "https://www.iq.com", "description": "Asian movies and TV shows streaming platform." },
    { "title": "Vimeo", "url": "https://vimeo.com", "description": "Professional video hosting and creative tools for businesses and creators." },
    { "title": "Pinterest", "url": "https://www.pinterest.com", "description": "Visual discovery engine for finding ideas like recipes and home inspiration." },
    { "title": "Threads", "url": "https://www.threads.net", "description": "Instagram's text-based conversation app." },
    { "title": "Mastodon", "url": "https://mastodon.social", "description": "Decentralized social media based on open-source software." },
    { "title": "Bluesky", "url": "https://bsky.app", "description": "A new decentralized social network for open public conversation." },
    { "title": "Behance", "url": "https://www.behance.net", "description": "Adobe's social media platform to showcase and discover creative work." },
    { "title": "Dribbble", "url": "https://dribbble.com", "description": "Leading destination to find and showcase creative work." },
    { "title": "Etsy", "url": "https://www.etsy.com", "description": "Global marketplace for unique and creative goods, handmade or vintage." },
    { "title": "Walmart", "url": "https://www.walmart.com", "description": "Largest American multinational retail corporation." },
    { "title": "Target", "url": "https://www.target.com", "description": "Popular American retail chain for fashion, household, and electronics." },
    { "title": "Best Buy", "url": "https://www.bestbuy.com", "description": "Leading retailer for consumer electronics and appliances." },
    { "title": "IKEA", "url": "https://www.ikea.com", "description": "Swedish-founded multinational group that designs and sells ready-to-assemble furniture." },
    { "title": "Zalando", "url": "https://www.zalando.com", "description": "European online fashion and lifestyle retailer based in Berlin." },
    { "title": "ASOS", "url": "https://www.asos.com", "description": "British online fashion and cosmetic retailer." },
    { "title": "GitLab", "url": "https://about.gitlab.com", "description": "The complete DevOps platform for software development." },
    { "title": "Bitbucket", "url": "https://bitbucket.org", "description": "Git-based source code repository hosting service owned by Atlassian." },
    { "title": "CodePen", "url": "https://codepen.io", "description": "Social development environment for front-end designers and developers." },
    { "title": "Replit", "url": "https://replit.com", "description": "Collaborative browser-based IDE for building software." },
    { "title": "Vercel", "url": "https://vercel.com", "description": "Platform for frontend developers, providing speed and reliability for deployments." },
    { "title": "Netlify", "url": "https://www.netlify.com", "description": "Development platform that allows you to build and deploy modern web projects." },
    { "title": "Notion", "url": "https://www.notion.so", "description": "All-in-one workspace for your notes, tasks, wikis, and databases." },
    { "title": "Slack", "url": "https://slack.com", "description": "Professional messaging app for teams and workplaces." },
    { "title": "Trello", "url": "https://trello.com", "description": "Visual tool that empowers your team to manage any type of project or task." },
    { "title": "Asana", "url": "https://asana.com", "description": "Work management platform that helps teams stay focused on their goals." },
    { "title": "Monday.com", "url": "https://monday.com", "description": "Cloud-based platform that allows companies to create their own applications and work management software." },
    { "title": "Zoom", "url": "https://zoom.us", "description": "Leading video telephony and online chat services platform." },
    { "title": "Microsoft Teams", "url": "https://www.microsoft.com/teams", "description": "Proprietary business communication platform developed by Microsoft." },
    { "title": "WolframAlpha", "url": "https://www.wolframalpha.com", "description": "Computational intelligence and knowledge engine." },
    { "title": "Quora", "url": "https://www.quora.com", "description": "Social question-and-answer website where knowledge is shared." },
    { "title": "Britannica", "url": "https://www.britannica.com", "description": "Authoritative online encyclopedia with verified information." },
    { "title": "Internet Archive", "url": "https://archive.org", "description": "Non-profit library of millions of free books, movies, software, and music." },
    { "title": "Airbnb", "url": "https://www.airbnb.com", "description": "Online marketplace for lodging, primarily homestays for vacation rentals." },
    { "title": "TripAdvisor", "url": "https://www.tripadvisor.com", "description": "World's largest travel guidance platform for reviews and bookings." },
    { "title": "Uber", "url": "https://www.uber.com", "description": "Global mobility service provider for ride-hailing and food delivery." },
    { "title": "Lyft", "url": "https://www.lyft.com", "description": "American ride-sharing company serving US and Canada." },
    { "title": "Coinbase", "url": "https://www.coinbase.com", "description": "American publicly traded company that operates a cryptocurrency exchange platform." },
    { "title": "Binance", "url": "https://www.binance.com", "description": "Global cryptocurrency exchange that provides a platform for trading various cryptocurrencies." },
    { "title": "Robinhood", "url": "https://www.robinhood.com", "description": "American financial services company facilitating commission-free trades." },
    { "title": "Stripe", "url": "https://www.stripe.com", "description": "Financial infrastructure for the internet - payment processing for businesses." },
    { "title": "TED", "url": "https://www.ted.com", "description": "Influential videos from expert speakers on education, business, science, and tech." },
    { "title": "Unsplash", "url": "https://unsplash.com", "description": "The internet's source for freely usable images and photography." },
    { "title": "Pixabay", "url": "https://pixabay.com", "description": "Vibrant community of creatives, sharing royalty-free images, videos, and music." },
    { "title": "Coursera", "url": "https://www.coursera.org", "description": "Global online learning platform that offers massive open online courses." },
    { "title": "Udemy", "url": "https://www.udemy.com", "description": "Online learning and teaching marketplace with over 213,000 courses." },
    { "title": "Khan Academy", "url": "https://www.khanacademy.org", "description": "Free, world-class education for anyone, anywhere." },
    { "title": "Duolingo", "url": "https://www.duolingo.com", "description": "The world's most popular way to learn a language online." },
    { "title": "Patreon", "url": "https://www.patreon.com", "description": "Membership platform that provides business tools for content creators to run a subscription service." },
    // --- E-Commerce & Retail ---
    { "title": "Snapdeal", "url": "https://www.snapdeal.com", "description": "One of India's largest online marketplace for fashion and home goods." },
    { "title": "Ajio", "url": "https://www.ajio.com", "description": "Reliance Retail's digital fashion destination for trendy clothing." },
    { "title": "Nykaa", "url": "https://www.nykaa.com", "description": "India's leading beauty and wellness e-commerce platform." },
    { "title": "BigBasket", "url": "https://www.bigbasket.com", "description": "India's largest online grocery store." },
    { "title": "FirstCry", "url": "https://www.firstcry.com", "description": "Asia's largest online shopping store for kids and baby products." },
    { "title": "Lenskart", "url": "https://www.lenskart.com", "description": "India's leading online portal for eyewear and prescription glasses." },
    { "title": "Pepperfry", "url": "https://www.pepperfry.com", "description": "Leading Indian online furniture and home decor marketplace." },

    // --- Banking & Finance ---
    { "title": "SBI Official", "url": "https://www.onlinesbi.sbi", "description": "Official net banking portal for State Bank of India." },
    { "title": "HDFC Bank", "url": "https://www.hdfcbank.com", "description": "Leading private sector bank in India for digital banking." },
    { "title": "ICICI Bank", "url": "https://www.icicibank.com", "description": "Personal banking and net banking services from ICICI." },
    { "title": "Axis Bank", "url": "https://www.axisbank.com", "description": "Popular Indian private sector bank offering various financial products." },
    { "title": "Zerodha", "url": "https://zerodha.com", "description": "India's largest stock broker offering trading in stocks and direct mutual funds." },
    { "title": "Groww", "url": "https://groww.in", "description": "Popular Indian investment platform for stocks and mutual funds." },
    { "title": "PolicyBazaar", "url": "https://www.policybazaar.com", "description": "India's largest insurance comparison and buying portal." },

    // --- Government & Public Services ---
    { "title": "UIDAI (Aadhaar)", "url": "https://uidai.gov.in", "description": "Official website for Aadhaar cards and biometric identity in India." },
    { "title": "Income Tax India", "url": "https://www.incometax.gov.in", "description": "Official e-filing portal for Indian income tax returns." },
    { "title": "DigiLocker", "url": "https://www.digilocker.gov.in", "description": "Indian government's platform for issuance and verification of documents." },
    { "title": "Passport Seva", "url": "https://www.passportindia.gov.in", "description": "Official Indian portal for passport applications and tracking." },
    { "title": "MyGov India", "url": "https://www.mygov.in", "description": "Citizen engagement platform of the Government of India." },
    { "title": "CoWIN", "url": "https://www.cowin.gov.in", "description": "Official portal for COVID-19 vaccination registration in India." },

    // --- Education & Jobs ---
    { "title": "Naukri.com", "url": "https://www.naukri.com", "description": "India's number one job search site." },
    { "title": "BYJU'S", "url": "https://byjus.com", "description": "Leading Indian ed-tech company for school and competitive exams." },
    { "title": "Unacademy", "url": "https://unacademy.com", "description": "India's largest learning platform for various competitive exams." },
    { "title": "Sarkari Result", "url": "https://www.sarkariresult.com", "description": "The most popular portal for Indian government job alerts and results." },
    { "title": "Upgrad", "url": "https://www.upgrad.com", "description": "Indian platform for higher education and professional certification." },
    { "title": "GeeksforGeeks", "url": "https://www.geeksforgeeks.org", "description": "Massive Indian computer science portal for geeks." },

    // --- News & Media ---
    { "title": "Times of India", "url": "https://timesofindia.indiatimes.com", "description": "The world's largest selling English language daily newspaper." },
    { "title": "Hindustan Times", "url": "https://www.hindustantimes.com", "description": "Leading Indian English-language daily newspaper." },
    { "title": "Moneycontrol", "url": "https://www.moneycontrol.com", "description": "India's #1 financial news and stock market tracking website." },
    { "title": "Dainik Jagran", "url": "https://www.jagran.com", "description": "Highest read Hindi news portal in India." },
    { "title": "Zee News", "url": "https://zeenews.india.com", "description": "Major Indian Hindi-language news channel website." },

    // --- Entertainment & Travel ---
    { "title": "SonyLIV", "url": "https://www.sonyliv.com", "description": "Indian streaming platform for TV shows, movies, and sports." },
    { "title": "Voot", "url": "https://www.voot.com", "description": "Indian video-on-demand service from Viacom18." },
    { "title": "Zee5", "url": "https://www.zee5.com", "description": "Popular Indian video on demand service." },
    { "title": "Gaana", "url": "https://gaana.com", "description": "India's largest commercial music streaming service." },
    { "title": "Hungama", "url": "https://www.hungama.com", "description": "Digital entertainment service for songs and videos in India." },
    { "title": "Cleartrip", "url": "https://www.cleartrip.com", "description": "Popular travel booking site for flights, hotels, and trains." },
    { "title": "RedBus", "url": "https://www.redbus.in", "description": "India's largest online bus ticketing platform." },
    { "title": "Goibibo", "url": "https://www.goibibo.com", "description": "Major Indian online travel booking platform." },

    // --- Tech & Lifestyle ---
    { "title": "Beebom", "url": "https://beebom.com", "description": "Indian consumer technology resource and news website." },
    { "title": "Digit", "url": "https://www.digit.in", "description": "One of the most trusted tech news and review sites in India." },
    { "title": "Trak.in", "url": "https://trak.in", "description": "Popular Indian news blog covering business and technology." },
    { "title": "CarWale", "url": "https://www.carwale.com", "description": "The largest automotive portal for car prices and reviews in India." },
    { "title": "1mg (Tata 1mg)", "url": "https://www.1mg.com", "description": "Leading Indian online pharmacy and healthcare platform." },
    { "title": "Pharmeasy", "url": "https://pharmeasy.in", "description": "Popular Indian digital healthcare platform for medicine delivery." },
    { "title": "Ola Cabs", "url": "https://www.olacabs.com", "description": "India's largest mobility platform and ride-hailing service." },
    { "title": "Urban Company", "url": "https://www.urbancompany.com", "description": "India's largest home services marketplace." },
    { "title": "Dunzo", "url": "https://www.dunzo.com", "description": "Indian delivery company that provides 24x7 delivery in cities." },
    { "title": "Hike Messenger", "url": "https://hike.in", "description": "Indian cross-platform instant messaging and social platform." },
    { "title": "BCCI", "url": "https://www.bcci.tv", "description": "Official website for the Board of Control for Cricket in India." }

];

const input = document.getElementById('search-input');
const clearBtn = document.getElementById('clear-search');
const resultsList = document.getElementById('search-results-list');
const featuredProfile = document.getElementById('featured-profile');

// Theme Toggle
document.getElementById('themeToggle').addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
});

// Clear Button Logic
clearBtn.addEventListener('click', () => {
    input.value = '';
    clearBtn.style.display = 'none';
    resultsList.innerHTML = '';
    if (featuredProfile) featuredProfile.style.display = 'none';
    input.focus();
});

// Search Logic
input.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase().trim();
    resultsList.innerHTML = '';
    
    clearBtn.style.display = query.length > 0 ? 'block' : 'none';

    if (!query) {
        if (featuredProfile) featuredProfile.style.display = 'none';
        return;
    }

   const matches = searchData.filter(item => 
    item.title.toLowerCase().includes(query) || 
    item.description.toLowerCase().includes(query) // Checks description too!
);

    matches.forEach(item => {
        renderResult(item.title, item.url, item.description);
    });
});

function renderResult(title, url, desc) {
    const div = document.createElement('div');
    div.className = 'result-item';
    div.innerHTML = `
        <cite class="result-cite">${url}</cite>
        <a href="${url}" class="result-title">${title}</a>
        <div class="result-desc">${desc}</div>
    `;
    resultsList.appendChild(div);
}

// Logic to send user data to the Python Backend
document.getElementById('createprofileBtn').addEventListener('click', async () => {
    const name = prompt("Enter Profile Name:");
    const title = prompt("Enter Job Title (e.g., Software Engineer):");

    if (name && title) {
        try {
            const response = await fetch('http://localhost:5000/create-profile', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ 
                    name: name, 
                    title: title,
                    dateCreated: new Date().toLocaleDateString()
                })
            });

            const result = await response.json();
            alert(result.message);
        } catch (error) {
            console.error('Connection Error:', error);
            alert("Error: Make sure your Python server (app.py) is running!");
        }
    }
});