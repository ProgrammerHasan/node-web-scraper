import cheerio from "cheerio";
import { fetchPage } from "./utils/fetchPage.js";

export async function scrapeWebsite(url, options = {}) {
    const {
        selector, // optional CSS selector
        dynamic = false, // if true, use Puppeteer for JS-rendered pages
        attr = null // if set, extract attribute value (e.g., 'href')
    } = options;

    const html = await fetchPage(url, dynamic);
    const $ = cheerio.load(html);

    if (!selector) {
        return $.html(); // return full HTML if no selector provided
    }

    const elements = $(selector).map((_, el) => {
        if (attr) return $(el).attr(attr);
        return $(el).text().trim();
    }).get();

    return elements;
}
