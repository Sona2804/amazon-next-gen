import { useState, useEffect } from 'react';

export const useAmazonData = (isConnected, endpoint) => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (!isConnected) return;

        const fetchData = async () => {
            setLoading(true);
            try {
                // In production, this hits your Backend Proxy which signs the AWS request
                // const response = await fetch(`https://your-api.com/amazon/${endpoint}`);
                // const result = await response.json();
                // setData(result);

                console.log(`🔍 Authenticating SP-API request to /products/${endpoint}...`);
            } catch (err) {
                console.error("Connection failed", err);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [isConnected, endpoint]);

    return { data, loading };
};
