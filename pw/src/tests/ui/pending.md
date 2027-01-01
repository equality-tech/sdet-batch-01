## =============================================

callbacks in TS
asynchronoues prog in JS/TS
promise methods
shallow copy/deep copy
function clousers

json, JSON.parse, JSON.stringify
file handling in node

map vs records vs interface vs object (obj = {})

regex in ts
npm, npx, package.json

## =======================================
 
  locator.frameLocator("iframe");
 
  // Accessibility
  await locator.ariaSnapshot();
  await locator.ariaSnapshotJSON();

## =======================================
  
  // Locators
  page.frameLocator("iframe");
  page.frames();
  page.mainFrame();
  page.frame("frame-name");

  // Element state
  await page.isClosed();

  // JavaScript execution
  await page.addInitScript(() => {});
  await page.exposeFunction("example", () => {});
  await page.exposeBinding("exampleBinding", () => {});
  await page.requestGC();

  // Workers
  page.workers();

  // Network and routing
  await page.routeWebSocket("**/*", ws => ws.close());
  await page.routeFromHAR("example.har");
  await page.unroute("**/*");
  await page.unrouteAll();
  await page.context();
  page.requests;
  page.opener;

  // Page output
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
  page.video();
  page.viewportSize();

  // Locator handlers
  await page.addLocatorHandler(page.locator("dialog"), async () => {});
  await page.removeLocatorHandler(page.locator("dialog"));