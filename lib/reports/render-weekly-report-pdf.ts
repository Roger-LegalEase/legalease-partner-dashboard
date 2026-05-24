export async function renderWeeklyReportPdf(html: string): Promise<Buffer> {
  const executablePath = process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH;
  const { chromium } = require("playwright") as {
    chromium: {
      launch(args: { executablePath?: string; headless: boolean }): Promise<{
        newPage(args: { viewport: { width: number; height: number }; deviceScaleFactor: number }): Promise<{
          setContent(content: string, args: { waitUntil: "domcontentloaded" }): Promise<void>;
          emulateMedia(args: { media: "print" }): Promise<void>;
          pdf(args: {
            format: "Letter";
            printBackground: boolean;
            preferCSSPageSize: boolean;
            margin: { top: string; right: string; bottom: string; left: string };
          }): Promise<Buffer>;
        }>;
        close(): Promise<void>;
      }>;
    };
  };
  const browser = await chromium.launch({
    ...(executablePath ? { executablePath } : {}),
    headless: true
  });

  try {
    const page = await browser.newPage({
      viewport: { width: 816, height: 1056 },
      deviceScaleFactor: 1
    });
    await page.setContent(html, { waitUntil: "domcontentloaded" });
    await page.emulateMedia({ media: "print" });
    return await page.pdf({
      format: "Letter",
      printBackground: true,
      preferCSSPageSize: true,
      margin: {
        top: "0in",
        right: "0in",
        bottom: "0in",
        left: "0in"
      }
    });
  } finally {
    await browser.close();
  }
}
