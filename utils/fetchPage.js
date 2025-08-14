import axios from "axios";
import puppeteer from "puppeteer";

export async function fetchPage(url, dynamic = false) {
    if (dynamic) {
        const browser = await puppeteer.launch({ headless: true });
        const page = await browser.newPage();
        await page.goto(url, { waitUntil: "networkidle2" });
        const html = await page.content();
        await browser.close();
        return html;
    } else {
        const { data } = await axios.get(url, {
            headers: {
                "User-Agent": "Mozilla/5.0 (Node.js Scraper)"
            }
        });
        return data;
    }
}
