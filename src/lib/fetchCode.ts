const GITHUB_BASE_URL = "https://raw.githubusercontent.com/gamingdy/My-HomeLab/refs/heads/main/";

const cache = new Map<string, Promise<string>>();

export function fetchCodeFile(url: string, isGithub = true): Promise<string> {
    const resolvedUrl = isGithub ? `${GITHUB_BASE_URL}/${url}` : url;

    let pending = cache.get(resolvedUrl);
    if (!pending) {
        pending = (async () => {
            try {
                const response = await fetch(resolvedUrl);
                if (!response.ok) {
                    console.error(new Error(`Failed to fetch data: ${response.statusText}`));
                    return "";
                }
                return await response.text();
            } catch (error) {
                console.error(error);
                return "";
            }
        })();
        cache.set(resolvedUrl, pending);
    }

    return pending;
}
