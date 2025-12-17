export const translations = {
    'en-US': {
        sidebar: {
            dashboard: 'Dashboard',
            agent: 'Profit Agent',
            products: 'Inventory',
            settings: 'Settings',
            admin: 'Store Admin',
            proSeller: 'Pro Seller'
        },
        header: {
            searchPlaceholder: 'Search products, orders, or ask agent...',
        },
        dashboard: {
            totalSales: 'Total Sales',
            unitsSold: 'Units Sold',
            openOrders: 'Open Orders',
            accountHealth: 'Account Health',
            salesOverview: 'Sales Overview',
            revenue: 'Revenue'
        },
        inventory: {
            title: 'Inventory Management',
            addProduct: 'Add New Product',
            colName: 'Product Name',
            colSku: 'SKU',
            colPrice: 'Price',
            colStock: 'Stock',
            colStatus: 'Status',
            active: 'Active',
            inactive: 'Inactive',
            lowStock: 'Low Stock'
        },
        agent: {
            greeting: "Hello! I'm your Profit Assistant. I can analyze products, answer seller questions, or find videos and images.",
            marketChanged: "Market changed to",
            placeholder: "Ask about products or general questions...",
            thinking: "Agent is thinking...",
            crawlerActive: "AGENT WEB CRAWLER ACTIVE",
            analyzing: "Analyzing",
            videosFound: "I found some relevant video guides for",
            imagesFound: "Here are some visual references for"
        },
        settings: {
            title: 'Settings',
            globalMarkets: 'Global Markets',
            preferences: 'Assistant Preferences',
            autoTranslate: 'Auto-Translate Agent Responses',
            defaultRegion: 'Default Dashboard Region',
            save: 'Save Changes'
        }
    },
    'hi-IN': {
        sidebar: {
            dashboard: 'डैशबोर्ड',
            agent: 'प्रॉफिट एजेंट',
            products: 'इन्वेंटरी', // Transliteration often used, or 'स्टॉक'
            settings: 'सेटिंग्स',
            admin: 'स्टोर एडमिन',
            proSeller: 'प्रो सेलर'
        },
        header: {
            searchPlaceholder: 'उत्पाद खोजें, ऑर्डर, या एजेंट से पूछें...',
        },
        dashboard: {
            totalSales: 'कुल बिक्री',
            unitsSold: 'बेची गई इकाइयाँ',
            openOrders: 'खुले ऑर्डर',
            accountHealth: 'खाते की स्थिति',
            salesOverview: 'बिक्री अवलोकन',
            revenue: 'राजस्व'
        },
        inventory: {
            title: 'इन्वेंटरी प्रबंधन',
            addProduct: 'नया उत्पाद जोड़ें',
            colName: 'उत्पाद का नाम',
            colSku: 'SKU',
            colPrice: 'कीमत',
            colStock: 'स्टॉक',
            colStatus: 'स्थिति',
            active: 'सक्रिय',
            inactive: 'निष्क्रिय',
            lowStock: 'कम स्टॉक'
        },
        agent: {
            greeting: "नमस्ते! मैं आपका प्रॉफिट असिस्टेंट हूँ। मैं उत्पादों का विश्लेषण कर सकता हूँ और आपके सवालों का जवाब दे सकता हूँ।",
            marketChanged: "बाज़ार बदला गया:",
            placeholder: "उत्पादों या सामान्य प्रश्नों के बारे में पूछें...",
            thinking: "एजेंट सोच रहा है...",
            crawlerActive: "एजेंट वेब क्रॉलर सक्रिय",
            analyzing: "विश्लेषण कर रहा है",
            videosFound: "मुझे इसके लिए कुछ वीडियो मिले:",
            imagesFound: "यहाँ कुछ चित्र संदर्भ हैं:"
        },
        settings: {
            title: 'सेटिंग्स',
            globalMarkets: 'वैश्विक बाज़ार',
            preferences: 'सहायक प्राथमिकताएँ',
            autoTranslate: 'एजेंट प्रतिक्रियाओं का स्वचालित अनुवाद',
            defaultRegion: 'डिफ़ॉल्ट डैशबोर्ड क्षेत्र',
            save: 'परिवर्तन सहेजें'
        }
    },
    'es-ES': {
        sidebar: {
            dashboard: 'Panel',
            agent: 'Agente de Beneficios',
            products: 'Inventario',
            settings: 'Ajustes',
            admin: 'Admin Tienda',
            proSeller: 'Vendedor Pro'
        },
        header: {
            searchPlaceholder: 'Buscar productos, pedidos, o preguntar al agente...',
        },
        dashboard: {
            totalSales: 'Ventas Totales',
            unitsSold: 'Unidades Vendidas',
            openOrders: 'Pedidos Abiertos',
            accountHealth: 'Salud de Cuenta',
            salesOverview: 'Resumen de Ventas',
            revenue: 'Ingresos'
        },
        inventory: {
            title: 'Gestión de Inventario',
            addProduct: 'Añadir Producto',
            colName: 'Producto',
            colSku: 'SKU',
            colPrice: 'Precio',
            colStock: 'Stock',
            colStatus: 'Estado',
            active: 'Activo',
            inactive: 'Inactivo',
            lowStock: 'Stock Bajo'
        },
        agent: {
            greeting: "¡Hola! Soy tu Asistente de Beneficios. Puedo analizar productos y responder preguntas.",
            marketChanged: "Mercado cambiado a",
            placeholder: "Pregunta sobre productos o temas generales...",
            thinking: "El agente está pensando...",
            crawlerActive: "RASTREADOR WEB ACTIVO",
            analyzing: "Analizando",
            videosFound: "Encontré algunos videos relevantes para",
            imagesFound: "Aquí hay algunas referencias visuales para"
        },
        settings: {
            title: 'Ajustes',
            globalMarkets: 'Mercados Globales',
            preferences: 'Preferencias del Asistente',
            autoTranslate: 'Auto-traducir respuestas',
            defaultRegion: 'Región por Defecto',
            save: 'Guardar Cambios'
        }
    }
};

// Fallback to English for en-GB or others
export const getTranslation = (code) => {
    return translations[code] || translations['en-US'];
};
