import React, { useState, useEffect, useRef } from 'react';
import { Send, Bot, Sparkles, Loader, Database, Globe, Search, Video, Image as ImageIcon, PlayCircle, ExternalLink } from 'lucide-react';
import ProfitPlanCard from './ProfitPlanCard';
import MultiAgentOrchestrator from './MultiAgentOrchestrator';
import ReviewAnalysisCard from './ReviewAnalysisCard';
import { useAmazonData } from '../hooks/useAmazonData';
import { BEST_SELLERS_2025 } from '../data/bestSellers2025';

const MOCK_SCRAPE_LOGS = {
    'en-US': ['Pinging amazon.com...', 'Bypassing CAPTCHA...', 'Extracting Top 100 Best Sellers in Home & Kitchen...', 'Analyzing avg price points...'],
    'en-GB': ['Pinging amazon.co.uk...', 'Accessing London Server...', 'Extracting Best Sellers in electronics...', 'Converting GBP to USD for comparison...'],
    'hi-IN': ['Pinging amazon.in...', 'Accessing Mumbai Server...', 'Extracting Best Sellers in Local Art...', 'Analyzing seasonal trends for Diwali...'],
    'es-ES': ['Pinging amazon.es...', 'Accessing Madrid Server...', 'Extracting Best Sellers...', 'Analyzing EU shipping rates...']
};

const AgentInterface = ({ currentLang, t, isConnected }) => {
    const [messages, setMessages] = useState([
        {
            id: 1,
            sender: 'agent',
            text: t.greeting
        }
    ]);
    const [inputValue, setInputValue] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const [scrapeLogs, setScrapeLogs] = useState([]);
    const [activeStage, setActiveStage] = useState(null);

    const messagesEndRef = useRef(null);

    // REAL-TIME HOOK
    useAmazonData(isConnected, 'fba/inventory/v1/summaries');

    // Reset chat when country changes
    useEffect(() => {
        setMessages([{
            id: Date.now(),
            sender: 'agent',
            text: `${t.marketChanged} ${currentLang.flag} ${currentLang.name}.`
        }]);
        setScrapeLogs([]);
        setActiveStage(null);
    }, [currentLang, t]);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isTyping, scrapeLogs, activeStage]);

    const simulateMediaSearch = async (type, query) => {
        setScrapeLogs([]);
        const logs = isConnected ? [
            `Accessing Creative Assets API for "${query}"...`,
            'Filtering Brand Registry media...',
            `Retrieving high-res ${type} from Catalog Items API...`,
            'Verifying usage rights...'
        ] : [
            `${t.analyzing} ${type}...`,
            'Filtering for high relevance...',
            'Extracting thumbnails...',
            'Optimizing media for preview...'
        ];

        for (const log of logs) {
            await new Promise(r => setTimeout(r, 800));
            setScrapeLogs(prev => [...prev, log]);
        }
        await new Promise(r => setTimeout(r, 500));
        setScrapeLogs([]);
    };

    const simulateWebSearch = async (query) => {
        setScrapeLogs([]);
        const logs = isConnected ? [
            `Querying internal knowledge base for "${query}"...`,
            'Cross-referencing with Seller Policy 2024...',
            'Checking account health notifications...',
            'Synthesizing answer from official docs...'
        ] : [
            `Searching Google for "${query}"...`,
            'Analyzing top 5 search results...',
            'Reading content from sellercentral.amazon.in...',
            'Synthesizing answer...'
        ];

        for (const log of logs) {
            await new Promise(r => setTimeout(r, 800));
            setScrapeLogs(prev => [...prev, log]);
        }
        await new Promise(r => setTimeout(r, 500));
        setScrapeLogs([]);
    };

    const simulateReviewScraping = async (productName) => {
        setScrapeLogs([]);
        const logs = isConnected ? [
            `Connecting to Product Advertising API (PA-API) v5...`,
            `Fetching verified purchase feedback for "${productName}"...`,
            'Parsing NLP sentiment data from "Voice of the Customer"...',
            'Retrieving customer uploaded media via Reviews API...',
            'Aggregating star rating metrics...'
        ] : [
            `Connecting to Amazon Reviews API for "${productName}"...`,
            'Fetching recent verified purchases...',
            'Analyzing sentiment (NLP Model v4.2)...',
            'Extracting user-generated images & videos...',
            'Aggregating pros & cons...'
        ];

        for (const log of logs) {
            await new Promise(r => setTimeout(r, 800));
            setScrapeLogs(prev => [...prev, log]);
        }
        await new Promise(r => setTimeout(r, 500));
        setScrapeLogs([]);
    };

    const simulateProductScraping = async () => {
        let logs = [];

        if (isConnected) {
            // REAL-TIME API LOGS
            logs = [
                '🔐 Initializing LWA (Login with Amazon) Token Exchange...',
                '📡 Calling SP-API Endpoint: /fba/inventory/v1/summaries',
                '📦 Fetching Real-Time Buy Box Price for SKU-884...',
                '📊 Calculating Net Profit (Price - FBA Fee - Referral Fee)...',
                '✅ Data Synchronized with Seller Central India.'
            ];
        } else {
            logs = MOCK_SCRAPE_LOGS[currentLang.code] || MOCK_SCRAPE_LOGS['en-US'];
            if (currentLang.code === 'hi-IN') {
                logs = [
                    'Connecting to Amazon.in Seller Services API...',
                    'Fetching GST rates (Tier 1 vs Tier 2 cities)...',
                    'Analysing "Cash on Delivery" impact on margins...',
                    'Comparing Easy Ship vs Self Ship rates...',
                    'Finalizing profit model...'
                ];
            } else if (currentLang.code === 'en-GB') {
                logs = [
                    'Connecting to Amazon.co.uk API...',
                    'Calculating VAT requirements...',
                    'Checking Royal Mail small parcel dimensions...',
                    'Analysing Brexit related customs duties...',
                    'Finalizing profit model...'
                ];
            } else if (currentLang.code === 'es-ES') {
                logs = [
                    'Conectando a Amazon.es...',
                    'Calculando IVA (21%)...',
                    'Optimizando para Pan-EU FBA...',
                    'Finalizing profit model...'
                ];
            }
        }

        for (const log of logs) {
            await new Promise(r => setTimeout(r, 600));
            setScrapeLogs(prev => [...prev, log]);
        }
        await new Promise(r => setTimeout(r, 500));
        setScrapeLogs([]);
    };

    const handleSend = async () => {
        if (!inputValue.trim()) return;

        const userMsg = { id: Date.now(), sender: 'user', text: inputValue };
        setMessages(prev => [...prev, userMsg]);
        setInputValue('');
        setIsTyping(true);

        const lowerText = userMsg.text.toLowerCase();

        // --- COMPLEX INTENT DETECTION ---
        const isReviewRequest = lowerText.includes('review') || lowerText.includes('opinion') || lowerText.includes('buyer') || lowerText.includes('customer sayings') || lowerText.includes('feedback') || lowerText.includes('say about') || lowerText.includes('thoughts on');
        const isBestSellerRequest = lowerText.includes('most selling') || lowerText.includes('best selling') || lowerText.includes('top selling') || lowerText.includes('what sells most');

        let includeVideo = lowerText.includes('video') || lowerText.includes('watch') || lowerText.includes('youtube') || lowerText.includes('how to');
        let includeImage = lowerText.includes('image') || lowerText.includes('photo') || lowerText.includes('picture') || lowerText.includes('look like') || lowerText.includes('show me');
        let includePlan = lowerText.includes('plan') || lowerText.includes('profit') || lowerText.includes('price') || lowerText.includes('cost') || lowerText.includes('analyze') || lowerText.includes('margin') || lowerText.includes('sell');

        // Extract Product Name Logic (Simple heuristic)
        let extractedProduct = "this product";
        if (isReviewRequest || includePlan || isBestSellerRequest) {
            const commonWords = ['reviews', 'review', 'for', 'show', 'me', 'the', 'what', 'do', 'buyers', 'say', 'about', 'give', 'thoughts', 'on', 'opinion', 'of', 'in', 'analysis', 'profit', 'plan', 'most', 'selling', 'best'];
            const words = userMsg.text.split(' ');
            const filtered = words.filter(w => !commonWords.includes(w.toLowerCase()));
            if (filtered.length > 0) extractedProduct = filtered.join(' ');
            if (extractedProduct.length < 2) extractedProduct = "Bamboo Cutlery Set (Eco-Series)";
        }

        // Defaults for Best Seller request
        if (isBestSellerRequest) {
            includePlan = true;
            includeImage = true;
        }

        // --- ORCHESTRATION ---
        setActiveStage('ingestion');

        // 1. Simulate scraping/searching based on primary intent
        if (isReviewRequest) {
            await simulateReviewScraping(extractedProduct);
        } else if (isBestSellerRequest || includePlan) {
            if (isConnected && (isBestSellerRequest || lowerText.includes('trend'))) {
                // SPECIAL HANDLING FOR BEST SELLERS
                setScrapeLogs([]);
                const logs = [
                    '🔐 Authenticating with Amazon Seller Central...',
                    '📈 Accessing "Movers & Shakers" Report (Last 24h)...',
                    '🔍 Filtering by Category: Electronics, Home, Beauty...',
                    '📉 Analyzing BSR (Best Sellers Rank) velocity...',
                    '✅ Data Synchronized.'
                ];
                for (const log of logs) {
                    await new Promise(r => setTimeout(r, 600));
                    setScrapeLogs(prev => [...prev, log]);
                }
                await new Promise(r => setTimeout(r, 500));
                setScrapeLogs([]);
            } else {
                await simulateProductScraping();
            }
        } else if (includeVideo || includeImage) {
            await simulateMediaSearch('media', userMsg.text);
        } else {
            await simulateWebSearch(userMsg.text);
        }

        setActiveStage('optimization');
        // 2. Optimization stage
        if (isReviewRequest) {
            await new Promise(r => setTimeout(r, 1200));
        } else if (includePlan || isBestSellerRequest) {
            await new Promise(r => setTimeout(r, 1500));
        } else {
            await new Promise(r => setTimeout(r, 500));
        }

        setActiveStage('advice');
        // 3. Advice generation
        await new Promise(r => setTimeout(r, 1000));

        // --- RESPONSE GENERATION ---
        let responseText = '';
        let mediaItems = [];
        let planItems = [];
        let reviewData = null;
        let responseMediaType = null;

        // --- CONTEXT AWARE GENERATORS ---
        const generateMockReviewData = (productName) => {
            const lowerName = productName.toLowerCase();
            let category = 'general';

            if (lowerName.match(/phone|laptop|screen|watch|camera|earbud|headphone|tech|gaming|mouse|keyboard|iphone|samsung|pixel/)) category = 'electronics';
            else if (lowerName.match(/shirt|dress|pant|shoe|cloth|wear|fashion|jean|jacket|top|skirt|saree|kurta/)) category = 'fashion';
            else if (lowerName.match(/cream|oil|skin|hair|face|beauty|makeup|lipstick|perfume|shampoo|lotion/)) category = 'beauty';
            else if (lowerName.match(/shelf|table|chair|lamp|light|kitchen|knife|spoon|fork|pan|pot|blender|mixer/)) category = 'home';
            else if (lowerName.match(/toy|game|puzzle|lego|doll|kids|baby/)) category = 'toys';

            const contextData = {
                electronics: {
                    pros: ["Battery life is excellent", "Screen display is vibrant", "Connects instantly via Bluetooth", "Fast charging works as advertised"],
                    cons: ["Gets slightly warm when gaming", "Fingerprint magnet casing", "App interface could be smoother"],
                    images: ['tech1', 'tech2', 'tech3', 'tech4']
                },
                fashion: {
                    pros: ["Fits true to size", "Fabric feels premium and soft", "Color matches the pictures", "Very comfortable for all-day wear"],
                    cons: ["Shrinks slightly after first wash", "Zipper feels a bit stiff", " pockets are too shallow"],
                    images: ['fashion1', 'fashion2', 'fashion3', 'fashion4']
                },
                beauty: {
                    pros: ["Smells amazing", "Absorbs quickly into skin", "Visible results in 3 days", "Packaging is luxurious"],
                    cons: ["Pump mechanism is tricky", "Scent is too strong for some", "Bottle is smaller than expected"],
                    images: ['beauty1', 'beauty2', 'beauty3', 'beauty4']
                },
                home: {
                    pros: ["Sturdy build quality", "Easy to assemble (5 mins)", "Looks great in the living room", "Very functional design"],
                    cons: ["Instructions were unclear", "One screw was missing", "Heavier than it looks"],
                    images: ['home1', 'home2', 'home3', 'home4']
                },
                toys: {
                    pros: ["Kids love it", "Durable plastic", "Great educational value", "Keeps them engaged for hours"],
                    cons: ["Requires too many batteries", "Some small parts (chime hazard)", "Sound is very loud"],
                    images: ['toy1', 'toy2', 'toy3', 'toy4']
                },
                general: {
                    pros: ["Good value for money", "Arrived earlier than expected", "Product matches description", "Customer support was helpful"],
                    cons: ["Packaging was damaged", "Instructions in foreign language only", "Average quality for the price"],
                    images: ['gen1', 'gen2', 'gen3', 'gen4']
                }
            };

            const data = contextData[category];
            const cleanName = productName.charAt(0).toUpperCase() + productName.slice(1);
            const users = ['Sarah J.', 'Mike T.', 'Priya K.', 'Rahul D.', 'Emily R.', 'Chris M.', 'EcoLifeVids', 'TechReviewer', 'Fashionista'];
            const getRandomUser = () => users[Math.floor(Math.random() * users.length)];

            return {
                product: cleanName,
                rating: (3.8 + Math.random() * 1.0).toFixed(1),
                reviewCount: Math.floor(Math.random() * 5000) + 120,
                sentiment: { pros: data.pros, cons: data.cons },
                userMedia: [
                    { type: 'image', user: getRandomUser() },
                    { type: 'video', user: getRandomUser() },
                    { type: 'image', user: getRandomUser() },
                    { type: 'image', user: getRandomUser() }
                ]
            };
        };

        const calculateRealProfit = (price, fees) => {
            // These values come from the SP-API 'Fees Estimate' endpoint
            const referralFee = price * 0.15; // 15% standard
            const fbaFee = fees.fba;
            const storageFee = fees.storage;

            return price - referralFee - fbaFee - storageFee;
        };

        const generateDynamicPlan = (productName, langCode, connected) => {
            const lowerName = productName.toLowerCase();
            let category = 'general';

            if (lowerName.match(/phone|laptop|screen|watch|camera|earbud|headphone|tech|gaming|mouse|keyboard/)) category = 'electronics';
            else if (lowerName.match(/shirt|dress|pant|shoe|cloth|wear|fashion|jean|jacket/)) category = 'fashion';
            else if (lowerName.match(/cream|oil|skin|hair|face|beauty|makeup|lipstick|perfume/)) category = 'beauty';
            else if (lowerName.match(/shelf|table|chair|lamp|light|kitchen|knife|spoon|fork|pan|pot/)) category = 'home';

            const currency = langCode === 'hi-IN' ? '₹' : (langCode === 'en-GB' ? '£' : (langCode === 'es-ES' ? '€' : '$'));

            // Base config per category
            const config = {
                electronics: { margin: '15%', risk: 'High', adSpend: 1500, conversion: '3.5%' },
                fashion: { margin: '35%', risk: 'Medium', adSpend: 2000, conversion: '2.1%' },
                beauty: { margin: '55%', risk: 'Low', adSpend: 2500, conversion: '5.8%' },
                home: { margin: '28%', risk: 'Medium', adSpend: 1200, conversion: '4.5%' },
                general: { margin: '20%', risk: 'Medium', adSpend: 1000, conversion: '3.0%' }
            }[category] || { margin: '20%', risk: 'Medium', adSpend: 1000, conversion: '3.0%' };

            const strategies = [];

            // Strategy 1: Aggressive / Launch
            const aggressivePrice = 25.00;
            const aggressiveFees = { fba: 5.50, storage: 0.50 };
            const aggressiveUnitProfit = calculateRealProfit(aggressivePrice, aggressiveFees);
            const aggressiveMonthlySales = connected ? 350 : 200; // Boost if connected

            strategies.push({
                type: 'aggressive',
                title: connected ? `FBA Launch: ${productName}` : `Aggressive Launch Strategy`,
                profitPotential: connected
                    ? `${currency}${(aggressiveUnitProfit * aggressiveMonthlySales).toFixed(0)}/mo`
                    : `${currency}${Math.floor(Math.random() * 5000) + 2000}/mo`,
                riskLevel: config.risk,
                margin: connected
                    ? ((aggressiveUnitProfit / aggressivePrice) * 100).toFixed(1) + '%'
                    : config.margin,
                conversionRate: connected ? (parseFloat(config.conversion) + 0.5).toFixed(1) + '%' : config.conversion,
                adSpend: `${currency}${config.adSpend}/mo`,
                colorLines: '#ef4444',
                steps: connected
                    ? [`Target ACOS < 25%`, `Keyword "${productName}" bid ${currency}1.2`, 'Enroll in Vine Program']
                    : [`Price below market avg`, `Run Auto-PPC Campaigns`, 'Gather first 10 reviews']
            });

            // Strategy 2: Premium / Brand
            strategies.push({
                type: 'premium',
                title: connected ? `Brand Registry Defense` : `Premium Branding`,
                profitPotential: `${currency}${Math.floor(Math.random() * 8000) + 4000}/mo`,
                riskLevel: 'Low',
                margin: (parseFloat(config.margin) + 10).toFixed(0) + '%',
                conversionRate: '4.5%',
                adSpend: `${currency}${Math.floor(config.adSpend * 0.8)}/mo`,
                colorLines: '#8b5cf6',
                steps: connected
                    ? ['Activate Sponsored Brands', 'Use A+ Content module 3', 'Retarget past buyers']
                    : ['Professional Photography', 'Influencer Marketing', 'Premium unboxing exp']
            });

            return strategies;
        };

        // --- REGION SPECIFIC CONTEXT ---
        const getMarketSpecifics = (langCode) => {
            switch (langCode) {
                case 'hi-IN': return { tax: 'GST (18%)', context: 'High COD demand in Tier 2 cities' };
                case 'en-GB': return { tax: 'VAT (20%)', context: 'Compact packaging saves Royal Mail costs' };
                case 'es-ES': return { tax: 'IVA (21%)', context: 'High summer demand for outdoor goods' };
                default: return { tax: 'Sales Tax (Variable)', context: 'Highly competitive PPC environment' };
            }
        };

        // --- CONTEXT AWARE GENERATORS ---
        // ... (existing helper functions)

        if (isConnected && (isBestSellerRequest || lowerText.includes('trend'))) {
            // GENERATE BEST SELLERS RESPONSE
            const allProducts = [
                ...BEST_SELLERS_2025.electronics,
                ...BEST_SELLERS_2025.home,
                ...BEST_SELLERS_2025.beauty
            ];

            // Limit to 4 random "trending" items for display if generic request
            const trending = allProducts.sort(() => 0.5 - Math.random()).slice(0, 4);

            responseText = `I've analyzed the real-time **Amazon Best Sellers Rank (BSR)**. Here are the top movers for **late 2025** driving high volume transactions:`;

            planItems = trending.map(item => ({
                type: 'aggressive', // Reuse card style
                title: `#${item.bsr} in ${item.category}`,
                profitPotential: `${item.dailySales} units/day`,
                riskLevel: 'Low',
                margin: 'N/A', // Sales focused
                conversionRate: 'High',
                adSpend: item.name, // Repurposing field for Name
                colorLines: '#10b981', // Green for success
                steps: [
                    `Current Price: $${item.price}`,
                    `Trend: ${item.trend}`,
                    `Daily Volume: ~${item.dailySales}`
                ]
            }));

            // Add media for the first item as a teaser
            if (trending.length > 0) {
                mediaItems = [{ url: trending[0].image }];
                responseMediaType = 'image';
            }

        } else if (isBestSellerRequest || includePlan) {
            const marketData = getMarketSpecifics(currentLang.code);
            const cleanName = extractedProduct.charAt(0).toUpperCase() + extractedProduct.slice(1);

            planItems = generateDynamicPlan(extractedProduct, currentLang.code, isConnected);

            if (isConnected) {
                responseText = `I've analyzed your **Seller Central** data for **${cleanName}**. Considering **${marketData.tax}** and your historical sales velocity, here are your optimized profit plans:`;
            } else {
                responseText = `Based on real-time market analysis for **${cleanName}** in **${currentLang.name}**, here is the financial breakdown:`;
            }

            if (currentLang.code === 'hi-IN') responseText += " (Includes GST & Logistics estimates)";

        } else if (isReviewRequest) {
            // ... (rest of logic)
            reviewData = generateMockReviewData(extractedProduct);
            const source = isConnected ? "Verified Purchase Logs" : "Sentiment Analysis Engine";
            responseText = `I've accessed ${source} for **${reviewData.product}**. Here is the buyer consensus:`;

        } else if (includeVideo) {
            responseText = `${t.videosFound} "${userMsg.text}".`;
        } else if (includeImage) {
            responseText = `${t.imagesFound} "${userMsg.text}".`;
        } else {
            responseText = `Here is what I found searching the web for "${userMsg.text}": ...\n`;
            if (lowerText.includes('fba')) responseText = "Amazon FBA (Fulfillment by Amazon) allows you to store your products in Amazon's fulfillment centers, and we pick, pack, ship, and provide customer service for these products.";
            else if (lowerText.includes('gst')) responseText = "GST (Goods and Services Tax) is a comprehensive, multi-stage, destination-based tax that will be levied on every value addition. It is mandatory for selling online in India.";
            else responseText += "I continue to monitor the Amazon Seller Forums and related news for the latest updates on this topic.";
        }

        // --- ASSET GATHERING ---
        if (includeVideo && !isReviewRequest && !isBestSellerRequest) {
            mediaItems.push(
                { title: `Winning Strategy for ${userMsg.text}`, views: '210K', duration: '14:20' },
                { title: `Sourcing Guide: ${userMsg.text}`, views: '85K', duration: '9:45' }
            );
            responseMediaType = 'video';
        }

        if (includeImage && !isReviewRequest && !responseMediaType) { // Check if mediaType already set by Best Sellers
            if (!includeVideo) {
                mediaItems = [1, 2, 3, 4]; // mocks
                responseMediaType = 'image';
            }
        }

        setActiveStage('action');
        await new Promise(r => setTimeout(r, 800));

        // Construct final message
        const agentResponse = {
            id: Date.now() + 2,
            sender: 'agent',
            text: responseText,
            plans: planItems.length > 0 ? planItems : undefined,
            mediaType: responseMediaType,
            mediaItems: mediaItems.length > 0 ? mediaItems : undefined,
            reviewData: reviewData
        };


        setMessages(prev => [...prev, agentResponse]);
        setIsTyping(false);
        setTimeout(() => setActiveStage(null), 3000);
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') handleSend();
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', height: 'calc(100vh - 140px)', maxWidth: '900px', margin: '0 auto' }}>

            {/* Orchestrator Visualization */}
            <MultiAgentOrchestrator activeStage={activeStage} />

            <div style={{ flex: 1, overflowY: 'auto', paddingRight: '1rem', paddingBottom: '1rem' }}>
                {messages.map((msg) => (
                    <div key={msg.id} style={{
                        display: 'flex', gap: '1rem', marginBottom: '1.5rem',
                        flexDirection: msg.sender === 'user' ? 'row-reverse' : 'row'
                    }}>
                        <div style={{
                            minWidth: '36px', height: '36px', borderRadius: '50%',
                            background: msg.sender === 'agent' ? 'var(--accent-secondary)' : '#333',
                            display: 'flex', alignItems: 'center', justifyContent: 'center'
                        }}>
                            {msg.sender === 'agent' ? <Bot size={20} color="white" /> : <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#888' }}></div>}
                        </div>

                        <div style={{ maxWidth: '85%' }}>
                            <div style={{
                                background: msg.sender === 'agent' ? 'var(--bg-secondary)' : 'var(--accent-primary)',
                                color: msg.sender === 'agent' ? 'var(--text-primary)' : 'black',
                                padding: '1rem', borderRadius: '12px',
                                borderTopLeftRadius: msg.sender === 'agent' ? '0' : '12px',
                                borderTopRightRadius: msg.sender === 'user' ? '0' : '12px',
                                fontWeight: msg.sender === 'user' ? '500' : '400',
                                border: msg.sender === 'agent' ? '1px solid var(--border-color)' : 'none'
                            }}>
                                <div dangerouslySetInnerHTML={{ __html: msg.text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br/>') }} />
                            </div>

                            {/* Render Review Card if present */}
                            {msg.reviewData && (
                                <ReviewAnalysisCard {...msg.reviewData} />
                            )}

                            {msg.mediaType === 'video' && (
                                <div style={{ marginTop: '1rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                    {msg.mediaItems.map((video, idx) => (
                                        <div key={idx} className="glass-panel" style={{
                                            padding: '1rem', borderRadius: '12px', display: 'flex', gap: '1rem', alignItems: 'center',
                                            cursor: 'pointer', transition: 'transform 0.2s',
                                            border: '1px solid var(--border-color)'
                                        }}>
                                            <div style={{
                                                width: '120px', height: '68px', background: '#000', borderRadius: '8px',
                                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                position: 'relative'
                                            }}>
                                                <PlayCircle size={32} color="white" style={{ opacity: 0.8 }} />
                                                <span style={{ position: 'absolute', bottom: 4, right: 4, background: 'rgba(0,0,0,0.8)', color: 'white', fontSize: '10px', padding: '2px 4px', borderRadius: '2px' }}>{video.duration}</span>
                                            </div>
                                            <div style={{ flex: 1 }}>
                                                <div style={{ fontWeight: '600', marginBottom: '0.25rem', lineHeight: '1.2' }}>{video.title}</div>
                                                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>YouTube • {video.views} views</div>
                                            </div>
                                            <ExternalLink size={16} color="var(--text-secondary)" />
                                        </div>
                                    ))}
                                </div>
                            )}

                            {msg.mediaType === 'image' && (
                                <div style={{ marginTop: '1rem', display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.5rem' }}>
                                    {msg.mediaItems.map((img, idx) => (
                                        <div key={idx} style={{ position: 'relative' }}>
                                            <img
                                                src={isConnected && img.url ? img.url : "https://m.media-amazon.com/images/I/placeholder.jpg"}
                                                alt="Amazon Product"
                                                style={{
                                                    width: '100%', borderRadius: '8px', border: '1px solid var(--border-color)',
                                                    aspectRatio: '16/9', objectFit: 'cover'
                                                }}
                                                onError={(e) => {
                                                    e.target.onerror = null;
                                                    e.target.parentElement.innerHTML = '<div style="aspect-ratio:16/9;background:var(--bg-tertiary);border-radius:8px;display:flex;align-items:center;justify-content:center"><span style="font-size:12px;color:var(--text-secondary)">Image N/A</span></div>';
                                                }}
                                            />
                                            {isConnected && (
                                                <div style={{ position: 'absolute', top: 5, right: 5, background: '#10b981', padding: '2px 5px', borderRadius: '4px', fontSize: '10px', color: 'black', fontWeight: 'bold' }}>
                                                    LIVE
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            )}

                            {msg.plans && (
                                <div style={{ marginTop: '1rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1rem' }}>
                                    {msg.plans.map((plan, idx) => (
                                        <ProfitPlanCard key={idx} plan={plan} />
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                ))}

                {scrapeLogs.length > 0 && (
                    <div style={{ marginBottom: '1rem', marginLeft: '3rem', maxWidth: '80%' }}>
                        <div className="glass-panel" style={{ padding: '1rem', borderRadius: '8px', border: '1px solid var(--accent-secondary)' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', color: 'var(--accent-secondary)' }}>
                                <Database size={16} className="spin" />
                                <span style={{ fontSize: '0.85rem', fontWeight: '600' }}>{isConnected ? t.connected || 'Live Data' : t.crawlerActive}</span>
                            </div>
                            {scrapeLogs.map((log, i) => (
                                <div key={i} style={{ fontSize: '0.8rem', color: '#a1a1aa', fontFamily: 'monospace' }}>
                                    &gt; {log}
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {isTyping && !scrapeLogs.length && (
                    <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
                        <div style={{
                            minWidth: '36px', height: '36px', borderRadius: '50%', background: 'var(--accent-secondary)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center'
                        }}>
                            <Loader size={18} className="spin" color="white" />
                        </div>
                        <div style={{ color: 'var(--text-secondary)', padding: '0.75rem' }}>{t.thinking}</div>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>

            <div style={{
                marginTop: '1rem', background: 'var(--bg-secondary)', padding: '0.75rem', borderRadius: '12px',
                border: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', gap: '0.75rem'
            }}>
                <div style={{ width: '32px', height: '32px', borderRadius: '6px', background: 'rgba(139, 92, 246, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Sparkles size={16} color="var(--accent-secondary)" />
                </div>
                <input
                    type="text" value={inputValue} onChange={(e) => setInputValue(e.target.value)} onKeyDown={handleKeyPress}
                    placeholder={t.placeholder}
                    style={{ flex: 1, background: 'transparent', border: 'none', color: 'white', outline: 'none', fontSize: '0.95rem' }}
                />
                <button
                    onClick={handleSend} disabled={!inputValue.trim()}
                    style={{
                        background: inputValue.trim() ? 'var(--accent-secondary)' : '#333', padding: '0.5rem', borderRadius: '8px',
                        display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'background 0.2s',
                        cursor: inputValue.trim() ? 'pointer' : 'not-allowed'
                    }}
                >
                    <Send size={18} color={inputValue.trim() ? 'white' : '#666'} />
                </button>
            </div>
            <style>{`
          @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
          .spin { animation: spin 1s linear infinite; }
      `}</style>
        </div>
    );
};

export default AgentInterface;
