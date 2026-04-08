/**
 * eBay API Integration Module
 * Handles OAuth 2.0 Client Credentials flow and Browse API search.
 */

// In-memory token cache
let cachedToken = null;
let tokenExpiry = null;

const EBAY_BASE_URL =
  process.env.EBAY_ENVIRONMENT === "production"
    ? "https://api.ebay.com"
    : "https://api.sandbox.ebay.com";

const EBAY_AUTH_URL = `${EBAY_BASE_URL}/identity/v1/oauth2/token`;
const EBAY_SEARCH_URL = `${EBAY_BASE_URL}/buy/browse/v1/item_summary/search`;

/**
 * Get an OAuth 2.0 access token using Client Credentials flow.
 * Caches the token and reuses it until 60 seconds before expiry.
 */
export async function getAccessToken() {
  // Return cached token if still valid (with 60s buffer)
  if (cachedToken && tokenExpiry && Date.now() < tokenExpiry - 60000) {
    return cachedToken;
  }

  const clientId = process.env.EBAY_CLIENT_ID;
  const clientSecret = process.env.EBAY_CLIENT_SECRET;

  if (!clientId || !clientSecret) {
    throw new Error("Missing eBay API credentials. Check your .env.local file.");
  }

  const credentials = Buffer.from(`${clientId}:${clientSecret}`).toString("base64");

  const response = await fetch(EBAY_AUTH_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      Authorization: `Basic ${credentials}`,
    },
    body: new URLSearchParams({
      grant_type: "client_credentials",
      scope: "https://api.ebay.com/oauth/api_scope",
    }),
  });

  if (!response.ok) {
    const errorBody = await response.text();
    console.error("eBay OAuth error:", response.status, errorBody);
    throw new Error(`eBay authentication failed: ${response.status}`);
  }

  const data = await response.json();

  // Cache the token with its expiry time
  cachedToken = data.access_token;
  tokenExpiry = Date.now() + data.expires_in * 1000;

  return cachedToken;
}

/**
 * Search for products using the eBay Browse API.
 * @param {string} query - Search keyword
 * @param {object} options - Optional filters
 * @param {number} options.page - Page number (1-indexed)
 * @param {number} options.limit - Results per page (max 200)
 * @param {string} options.condition - Filter: NEW, USED, or empty for all
 * @param {number} options.minPrice - Minimum price filter
 * @param {number} options.maxPrice - Maximum price filter
 * @returns {object} Normalized search results
 */
export async function searchProducts(query, options = {}) {
  const token = await getAccessToken();

  const { page = 1, limit = 20, condition, minPrice, maxPrice } = options;
  const offset = (page - 1) * limit;

  // Build the URL with query params
  const url = new URL(EBAY_SEARCH_URL);
  url.searchParams.set("q", query);
  url.searchParams.set("limit", String(limit));
  url.searchParams.set("offset", String(offset));

  // Build filter string
  const filters = [];
  if (condition && condition !== "ALL") {
    filters.push(`conditionIds:{${condition === "NEW" ? "1000" : "3000"}}`);
  }
  if (minPrice !== undefined && minPrice !== null && minPrice !== "") {
    filters.push(`price:[${minPrice}..${maxPrice || ""}],priceCurrency:USD`);
  } else if (maxPrice !== undefined && maxPrice !== null && maxPrice !== "") {
    filters.push(`price:[..${maxPrice}],priceCurrency:USD`);
  }
  if (filters.length > 0) {
    url.searchParams.set("filter", filters.join(","));
  }

  const response = await fetch(url.toString(), {
    headers: {
      Authorization: `Bearer ${token}`,
      "X-EBAY-C-MARKETPLACE-ID": "EBAY_US",
      "Content-Type": "application/json",
    },
  });

  if (response.status === 401) {
    // Token expired — clear cache and retry once
    cachedToken = null;
    tokenExpiry = null;
    const retryToken = await getAccessToken();
    const retryResponse = await fetch(url.toString(), {
      headers: {
        Authorization: `Bearer ${retryToken}`,
        "X-EBAY-C-MARKETPLACE-ID": "EBAY_US",
        "Content-Type": "application/json",
      },
    });
    if (!retryResponse.ok) {
      throw new Error(`eBay API error after retry: ${retryResponse.status}`);
    }
    return normalizeResponse(await retryResponse.json(), page);
  }

  if (!response.ok) {
    const errorBody = await response.text();
    console.error("eBay search error:", response.status, errorBody);
    throw new Error(`eBay API error: ${response.status}`);
  }

  const data = await response.json();
  return normalizeResponse(data, page);
}

/**
 * Normalize the raw eBay API response into a clean JSON shape.
 */
function normalizeResponse(data, page) {
  const items = data.itemSummaries || [];
  const total = data.total || 0;

  const results = items.map((item) => ({
    id: item.itemId,
    title: item.title,
    price: item.price
      ? `${getCurrencySymbol(item.price.currency)}${item.price.value}`
      : "N/A",
    priceValue: item.price ? parseFloat(item.price.value) : null,
    currency: item.price?.currency || "USD",
    condition: item.condition || "Not specified",
    image: item.thumbnailImages?.[0]?.imageUrl || item.image?.imageUrl || null,
    link: item.itemWebUrl || item.itemHref || "#",
    seller: item.seller?.username || "Unknown",
    location: item.itemLocation?.country || null,
  }));

  return {
    results,
    total,
    page,
    hasMore: data.next !== undefined,
  };
}

function getCurrencySymbol(currency) {
  const symbols = {
    USD: "$",
    EUR: "€",
    GBP: "£",
    CAD: "C$",
    AUD: "A$",
  };
  return symbols[currency] || `${currency} `;
}
