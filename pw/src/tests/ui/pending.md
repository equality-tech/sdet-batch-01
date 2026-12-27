## =======================================
  const locator = page.locator("body");

  // Finding and chaining locators
  locator.locator("child");
  locator.frameLocator("iframe");
  locator.getByRole("button");
  locator.getByText("Text");
  locator.getByLabel("Label");
  locator.getByPlaceholder("Placeholder");
  locator.getByAltText("Alt text");
  locator.getByTitle("Title");
  locator.getByTestId("test-id");
  locator.filter({ hasText: "Text" });
  locator.and(page.locator("visible=true"));
  locator.or(page.locator("text=Alternative"));
  locator.first();
  locator.last();
  locator.nth(0);
  locator.all();

  // Waiting and element count
  await locator.waitFor();
  await locator.waitForFunction((element) => element);
  await locator.count();

  // Clicking and mouse actions
  await locator.click();
  await locator.dblclick();
  await locator.tap();
  await locator.hover();
  await locator.dragTo(page.locator("target"));
  await locator.drop(page.locator("target"));

  // Text and input actions
  await locator.fill("value");
  await locator.type("text");
  await locator.pressSequentially("text");
  await locator.press("Enter");
  await locator.clear();
  await locator.focus();
  await locator.blur();
  await locator.setInputFiles("file.txt");

  // Selection actions
  await locator.check();
  await locator.uncheck();
  await locator.setChecked(true);
  await locator.selectOption("value");

  // Text selection and events
  await locator.selectText();
  await locator.dispatchEvent("click");

  // Element information
  await locator.textContent();
  await locator.innerText();
  await locator.innerHTML();
  await locator.inputValue();
  await locator.getAttribute("id");
  await locator.boundingBox();

  // Element state
  await locator.isChecked();
  await locator.isDisabled();
  await locator.isEditable();
  await locator.isEnabled();
  await locator.isHidden();
  await locator.isVisible();
  await locator.allInnerTexts();
  await locator.allTextContents();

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
  await locator.highlight();
  await locator.hideHighlight();
  await locator.scrollIntoViewIfNeeded();

  // Description and page access
  locator.describe("Main page locator");
  locator.page();

## =======================================

  await page.goto("https://example.com");
  await page.reload();
  await page.goBack();
  await page.goForward();
  await page.waitForURL("**/*");
  await page.waitForLoadState();
  await page.waitForNavigation();
  await page.close();

  // Locators
  const locator = page.locator("body");
  page.frameLocator("iframe");
  page.locator("input");
  page.getByRole("button");
  page.getByText("Text");
  page.getByLabel("Label");
  page.getByPlaceholder("Placeholder");
  page.getByAltText("Alt text");
  page.getByTitle("Title");
  page.getByTestId("test-id");
  page.frames();
  page.mainFrame();
  page.frame("frame-name");

  // Element actions
  await page.click("button");
  await page.dblclick("button");
  await page.tap("button");
  await page.hover("button");
  await page.fill("input", "value");
  await page.type("input", "text");
  await page.press("input", "Enter");
  await page.check("input");
  await page.uncheck("input");
  await page.setChecked("input", true);
  await page.selectOption("select", "value");
  await page.focus("input");
  await page.setInputFiles("input", "file.txt");
  await page.dragAndDrop("source", "target");
  await page.dispatchEvent("button", "click");

  // Waiting
  await page.waitForSelector("button");
  await page.waitForFunction(() => true);
  await page.waitForTimeout(1000);
  await page.waitForEvent("request");
  await page.waitForRequest("**/*");
  await page.waitForResponse("**/*");

  // Element information
  await page.getAttribute("button", "id");
  await page.inputValue("input");
  await page.innerHTML("div");
  await page.innerText("div");
  await page.textContent("div");
  await page.title();
  await page.url();
  await page.content();

  // Element state
  await page.isChecked("input");
  await page.isDisabled("button");
  await page.isEditable("input");
  await page.isEnabled("button");
  await page.isHidden("div");
  await page.isVisible("div");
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
