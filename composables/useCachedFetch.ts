import axios from "axios";

export const useCachedFetch = <T>(key: string, endpoint: string) => {
    const config = useRuntimeConfig();
    const apiUrl = config.public.apiUrl;
    const fullUrl = `${apiUrl}${endpoint}`;

    const data = ref<T>();
    const loading = ref(false);
    const error = ref<Error | null>(null);

    // Private function to handle localStorage operations
    const getFromCache = (): T | null => {
        try {
            const cachedData = localStorage.getItem(key);
            return cachedData ? JSON.parse(cachedData) : null;
        } catch (e) {
            console.error('Failed to parse cached data', e);
            return null;
        }
    };

    // Private function to fetch from API
    const fetchFromApi = async (): Promise<T> => {
        const response = await axios.get(fullUrl, {
            withCredentials: true
        });
        
        if (!response?.data?.data) {
            throw new Error('No data received from API');
        }
        
        return response.data.data;
    };

    const fetchData = async (options: {
        forceRefresh?: boolean;  // Bypass cache and fetch fresh data
        skipCache?: boolean;     // Don't use cache, but don't update it either
    } = {}) => {
        const { forceRefresh = false, skipCache = false } = options;

        loading.value = true;
        error.value = null;

        try {
            // 1. Check cache first if not forcing refresh and not skipping cache
            if (!forceRefresh && !skipCache) {
                const cachedData = getFromCache();
                if (cachedData) {
                    data.value = cachedData;
                    loading.value = false;
                    return;
                }
            }

            // 2. Fetch from API
            const apiData = await fetchFromApi();
            data.value = apiData;

            // 3. Update cache unless we're skipping it
            if (!skipCache) {
                localStorage.setItem(key, JSON.stringify(apiData));
            }
        } catch (err) {
            error.value = err as Error;
            
            // Fallback to cache if available and not skipping cache
            if (!skipCache) {
                const cachedData = getFromCache();
                if (cachedData) {
                    data.value = cachedData;
                }
            }
        } finally {
            loading.value = false;
        }
    };

    // clear cache
    const clearCache = () => {
        localStorage.removeItem(key);
    };

    return {
        data,
        loading,
        error,
        fetchData,
        clearCache
    };
};
