## =======================================
 
  locator.frameLocator("iframe");
 
  // Waiting and element count
  await locator.waitFor();
  await locator.waitForFunction((element) => element);
 
  await locator.setChecked(true);
 
  await locator.selectText();
  await locator.dispatchEvent("click");

  // JavaScript execution
  await locator.evaluate((element) => element);
  await locator.evaluateAll((elements) => elements);
  await locator.evaluateHandle((element) => element);

  // Element handles
  await locator.elementHandle();
  await locator.elementHandles();

  // Accessibility
  await locator.ariaSnapshot();
  await locator.ariaSnapshotJSON();

  // Screenshots and highlighting
  await locator.screenshot({ path: "locator.png" });
  await locator.scrollIntoViewIfNeeded();

  locator.page();

## =======================================

  
  await page.reload();
  
  await page.waitForURL("**/*");
  await page.waitForLoadState();
  await page.waitForNavigation();
  await page.close();

  // Locators
  page.frameLocator("iframe");
  page.frames();
  page.mainFrame();
  page.frame("frame-name");

  // Element actions

  await page.setChecked("input", true);
  await page.dispatchEvent("button", "click");

  // Waiting
  await page.waitForSelector("button");
  await page.waitForFunction(() => true);
  await page.waitForTimeout(1000);
  await page.waitForEvent("request");
  await page.waitForRequest("**/*");
  await page.waitForResponse("**/*");

  // Element information
  await page.textContent("div");
  await page.content();

  // Element state
  await page.isClosed();

  // JavaScript execution
  await page.evaluate(() => document.title);
  await page.evaluateHandle(() => document.body);
  await page.addInitScript(() => {});
  await page.exposeFunction("example", () => {});
  await page.exposeBinding("exampleBinding", () => {});
  await page.requestGC();

  // Workers
  page.workers();

  // Network and routing
  await page.route("**/*", async route => route.continue());
  await page.routeWebSocket("**/*", ws => ws.close());
  await page.routeFromHAR("example.har");
  await page.unroute("**/*");
  await page.unrouteAll();
  await page.context();
  page.requests;
  page.opener;

  // Page output
  await page.screenshot({ path: "page.png" });
  await page.pdf({ path: "page.pdf" });
  await page.setContent("<h1>Hello</h1>");
  await page.addScriptTag({ content: "console.log('script')" });
  await page.addStyleTag({ content: "body { background: white }" });

  // Browser and page configuration
  await page.setExtraHTTPHeaders({ "X-Test": "1" });
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.setDefaultTimeout(5000);
  await page.setDefaultNavigationTimeout(30000);
  await page.emulateMedia({ media: "screen" });
  await page.bringToFront();

  // Console and page errors
  page.consoleMessages();
  page.pageErrors();
  page.clearConsoleMessages();
  page.clearPageErrors();

  // Accessibility
  await page.ariaSnapshot();
  await page.ariaSnapshotJSON();

  // Utilities
  await page.pause();
  await page.hideHighlight();
  page.video();
  page.viewportSize();

  // Locator handlers
  await page.addLocatorHandler(page.locator("dialog"), async () => {});
  await page.removeLocatorHandler(page.locator("dialog"));

  // Scripts and attachments
  await page.addScriptTag({ url: "https://example.com/script.js" });
  await page.addStyleTag({ url: "https://example.com/style.css" });
