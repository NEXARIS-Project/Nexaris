import AxeBuilder from "@axe-core/playwright";
import { test, expect, type Page } from "@playwright/test";
import { normalizeContactChannels } from "../../apps/web/lib/contact-channels";

async function openSite(page: Page, path = "/") {
  await page.addInitScript(() => {
    window.sessionStorage.setItem("nexaris-brand-intro-seen", "true");
  });
  await page.goto(path);
}

test("homepage uses the official brand kit and labels concept work honestly", async ({
  page,
}) => {
  await openSite(page);
  await expect(
    page.getByRole("heading", {
      name: /el futuro no se improvisa.*se construye/i,
    }),
  ).toBeVisible();
  await expect(page.locator(".hero-actions a.button").first()).toHaveAttribute(
    "href",
    "/contacto",
  );
  await expect(page.locator(".site-header .brand img")).toHaveAttribute(
    "srcset",
    /nexaris-horizontal-black-1400w\.png/,
  );
  await expect(page.locator(".capability-core img")).toHaveAttribute(
    "srcset",
    /nexaris-horizontal-white-1400w\.png/,
  );
  await expect(page.locator(".capability-node[data-service]")).toHaveCount(6);
  await expect(page.locator(".site-footer img")).toHaveAttribute(
    "srcset",
    /nexaris-horizontal-white-1400w\.png/,
  );
  await expect(
    page.locator('link[rel="icon"][href*="favicon.ico"]'),
  ).toHaveCount(1);
  await expect(page.locator('link[rel="icon"][href*="icon.png"]')).toHaveCount(
    1,
  );
  await expect(page.locator('link[rel="apple-touch-icon"]')).toHaveAttribute(
    "href",
    /apple-icon\.png/,
  );
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
    "content",
    /nexaris-open-graph-1200x630\.png/,
  );
  await expect(page.locator(".service-icons img")).toHaveCount(9);
  for (const icon of [
    "analytics",
    "automation-ai",
    "ecommerce",
    "integration",
    "product-design",
    "software",
    "strategy",
    "support",
    "website",
  ]) {
    const response = await page.request.get(
      `/brand/icons/services/${icon}.svg`,
    );
    expect(response.ok(), `${icon}.svg should load`).toBe(true);
  }
  const manifest = await page.request.get("/manifest.webmanifest");
  expect(manifest.ok()).toBe(true);
  expect(await manifest.json()).toMatchObject({
    name: "NEXARIS",
    icons: [
      { src: "/brand/icons/app/nexaris-app-icon-dark-192.png" },
      { src: "/brand/icons/app/nexaris-app-icon-dark-512.png" },
    ],
  });
  for (const asset of [
    "/brand/lockups/nexaris-horizontal-black-1400w.png",
    "/brand/lockups/nexaris-horizontal-white-1400w.png",
    "/brand/marks/nexaris-symbol-only-black-transparent.png",
    "/brand/marks/nexaris-symbol-only-white-transparent.png",
    "/brand/icons/app/nexaris-app-icon-dark-192.png",
    "/brand/icons/app/nexaris-app-icon-dark-512.png",
    "/brand/social/nexaris-open-graph-1200x630.png",
    "/favicon.ico",
    "/icon.png",
    "/apple-icon.png",
  ]) {
    const response = await page.request.get(asset);
    expect(response.ok(), `${asset} should load`).toBe(true);
  }
  await expect(page.locator("#proyectos .section-intro")).toContainText(
    /No representan proyectos de clientes/,
  );
});

test("contact form validates fields and persists a valid enquiry", async ({
  page,
}) => {
  const browserErrors: string[] = [];
  let submittedPayload: Record<string, unknown> | undefined;
  page.on("pageerror", (error) => browserErrors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") browserErrors.push(message.text());
  });
  page.on("request", (request) => {
    if (
      request.url().endsWith("/api/enquiries") &&
      request.method() === "POST"
    ) {
      submittedPayload = request.postDataJSON() as Record<string, unknown>;
    }
  });
  page.on("requestfailed", (request) => {
    if (request.url().endsWith("/api/enquiries")) {
      browserErrors.push("The enquiry request failed at the network layer.");
    }
  });
  await openSite(page, "/contacto");
  await page.locator("#name").fill("Local QA");
  await page.locator("#email").fill("local.qa@example.test");
  await page.locator("#country").selectOption("US");
  await expect(page.locator(".phone-dial-code")).toHaveText("+1");
  await page.locator("#phone").fill("415 555 0132");
  await page.locator("#projectType").selectOption("WEBSITE");
  await page
    .locator("#description")
    .fill("This local browser test checks the NEXARIS enquiry workflow.");
  await page.locator("input[name=privacyAccepted]").check();
  const responsePromise = page.waitForResponse(
    (response) =>
      response.url().endsWith("/api/enquiries") &&
      response.request().method() === "POST",
  );
  await page.getByRole("button", { name: /Enviar solicitud/ }).click();
  const response = await responsePromise;
  expect(response.status()).toBe(201);
  const receipt = (await response.json()) as {
    id: string;
    receivedAt: string;
  };
  expect(receipt.id).toMatch(/^[0-9a-f-]{36}$/iu);
  expect(Number.isNaN(Date.parse(receipt.receivedAt))).toBe(false);
  expect(submittedPayload?.phone).toBe("+14155550132");
  await expect(page.locator(".form-status.success")).toBeVisible();
  await expect(page.locator(".form-status.success")).toContainText(
    /Recibimos tu solicitud correctamente/,
  );
  expect(browserErrors).toEqual([]);
});

test("contact form prevents duplicate submissions while a request is in flight", async ({
  page,
}) => {
  let requestCount = 0;
  await page.route("**/api/enquiries", async (route) => {
    requestCount++;
    await new Promise((resolve) => setTimeout(resolve, 200));
    await route.fulfill({
      status: 201,
      contentType: "application/json",
      body: JSON.stringify({
        id: "00000000-0000-4000-8000-000000000001",
        receivedAt: "2026-12-09T12:00:00.000Z",
      }),
    });
  });
  await openSite(page, "/contacto");
  await page.locator("#name").fill("Local QA");
  await page.locator("#email").fill("local.qa@example.test");
  await page.locator("#phone").fill("3001234567");
  await page.locator("#projectType").selectOption("WEBSITE");
  await page
    .locator("#description")
    .fill("This test checks that duplicate enquiry requests are prevented.");
  await page.locator("input[name=privacyAccepted]").check();
  await page.locator("form.contact-form").evaluate((form) => {
    const submit = () =>
      form.dispatchEvent(
        new Event("submit", { bubbles: true, cancelable: true }),
      );
    submit();
    submit();
  });

  await expect(page.locator(".form-status.success")).toBeVisible();
  expect(requestCount).toBe(1);
});

test("contact form blocks malformed phone numbers before sending", async ({
  page,
}) => {
  let sent = false;
  page.on("request", (request) => {
    if (request.url().endsWith("/api/enquiries")) sent = true;
  });
  await openSite(page, "/contacto");
  await page.locator("#name").fill("Local QA");
  await page.locator("#email").fill("local.qa@example.test");
  await page.locator("#phone").fill("abc-123");
  await page.locator("#projectType").selectOption("WEBSITE");
  await page
    .locator("#description")
    .fill("This test checks client-side phone number validation.");
  await page.locator("input[name=privacyAccepted]").check();

  await page.getByRole("button", { name: /Enviar solicitud/ }).click();
  await expect(page.locator("#phone")).toHaveJSProperty(
    "validity.valid",
    false,
  );
  expect(sent).toBe(false);
});

test("contact form explains API errors and allows retry", async ({ page }) => {
  await page.route("**/api/enquiries", (route) =>
    route.fulfill({
      status: 400,
      contentType: "application/json",
      body: JSON.stringify({ message: "Validation failed" }),
    }),
  );
  await openSite(page, "/contacto");
  await page.locator("#name").fill("Local QA");
  await page.locator("#email").fill("local.qa@example.test");
  await page.locator("#phone").fill("3001234567");
  await page.locator("#projectType").selectOption("WEBSITE");
  await page
    .locator("#description")
    .fill("This test checks a safe error message and retry state.");
  await page.locator("input[name=privacyAccepted]").check();

  await page.getByRole("button", { name: /Enviar solicitud/ }).click();
  await expect(page.locator(".form-status.error")).toBeVisible();
  await expect(page.locator(".form-status.error")).toContainText(
    "No pudimos enviar tu solicitud.",
  );
  await expect(
    page.getByRole("button", { name: /Enviar solicitud/ }),
  ).toBeEnabled();
});

test("contact form explains network failures without claiming success", async ({
  page,
}) => {
  await page.route("**/api/enquiries", (route) => route.abort());
  await openSite(page, "/contacto");
  await page.locator("#name").fill("Local QA");
  await page.locator("#email").fill("local.qa@example.test");
  await page.locator("#phone").fill("3001234567");
  await page.locator("#projectType").selectOption("WEBSITE");
  await page
    .locator("#description")
    .fill("This test checks network error handling in the enquiry form.");
  await page.locator("input[name=privacyAccepted]").check();

  await page.getByRole("button", { name: /Enviar solicitud/ }).click();
  await expect(page.locator(".form-status.error")).toBeVisible();
  await expect(page.locator(".form-status.error")).toContainText(
    "Tu solicitud no se guardó",
  );
  await expect(page.locator(".form-status.success")).toHaveCount(0);
});

test("contact form prevents an empty submission", async ({ page }) => {
  await openSite(page, "/contacto");
  let sent = false;
  page.on("request", (request) => {
    if (request.url().endsWith("/api/enquiries")) sent = true;
  });
  await page.getByRole("button", { name: /Enviar solicitud/ }).click();
  await expect(page.locator("#name")).toHaveJSProperty("validity.valid", false);
  expect(sent).toBe(false);
});

test("mobile navigation opens and exposes the contact link", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await openSite(page);
  await page.locator(".menu-button").click();
  await expect(page.locator(".menu-button")).toHaveAttribute(
    "aria-expanded",
    "true",
  );
  await expect(page.locator("#mobile-navigation")).toBeVisible();
  await expect(
    page.locator("#mobile-navigation a[href='/contacto']"),
  ).toBeVisible();
});

test("homepage has no automated WCAG A/AA violations", async ({ page }) => {
  await openSite(page);
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();
  expect(
    results.violations,
    JSON.stringify(
      results.violations.map(({ id, impact, description, nodes }) => ({
        id,
        impact,
        description,
        nodes: nodes.map(({ target, failureSummary }) => ({
          target,
          failureSummary,
        })),
      })),
      null,
      2,
    ),
  ).toEqual([]);
});

test("contact form has no automated WCAG A/AA violations", async ({ page }) => {
  await openSite(page, "/contacto");
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();
  expect(
    results.violations.map(({ id, impact, description }) => ({
      id,
      impact,
      description,
    })),
  ).toEqual([]);
});

test("about mark and white footer lockup load after scrolling", async ({
  page,
}) => {
  await openSite(page);
  const aboutMark = page.locator(".about-symbol");
  await aboutMark.scrollIntoViewIfNeeded();
  await expect
    .poll(() =>
      aboutMark.evaluate((image) => (image as HTMLImageElement).naturalWidth),
    )
    .toBeGreaterThan(0);
  await page.screenshot({ path: ".data/brand-kit-about-review.png" });

  const footerLockup = page.locator(".site-footer img");
  await footerLockup.scrollIntoViewIfNeeded();
  await expect
    .poll(() =>
      footerLockup.evaluate(
        (image) => (image as HTMLImageElement).naturalWidth,
      ),
    )
    .toBeGreaterThan(0);
  await page.screenshot({ path: ".data/brand-kit-footer-review.png" });

  await page.setViewportSize({ width: 390, height: 844 });
  await openSite(page);
  await expect(page.locator(".site-header .brand img")).toBeVisible();
  await expect(page.locator(".capability-core img")).toBeVisible();
  await page.locator(".about-symbol").scrollIntoViewIfNeeded();
  await expect
    .poll(() =>
      page
        .locator(".about-symbol")
        .evaluate((image) => (image as HTMLImageElement).naturalWidth),
    )
    .toBeGreaterThan(0);
  await page.screenshot({ path: ".data/brand-kit-about-mobile-review.png" });
  await page.locator(".site-footer img").scrollIntoViewIfNeeded();
  await expect
    .poll(() =>
      page
        .locator(".site-footer img")
        .evaluate((image) => (image as HTMLImageElement).naturalWidth),
    )
    .toBeGreaterThan(0);
  await page.screenshot({ path: ".data/brand-kit-footer-mobile-review.png" });
});

test("keyboard can reach the skip link first", async ({ page }) => {
  await openSite(page);
  await page.keyboard.press("Tab");
  await expect(page.locator(".skip-link")).toBeFocused();
});

test("about page presents the NEXARIS company profile and principles", async ({
  page,
}) => {
  await openSite(page, "/nosotros");
  await expect(page.locator("h1")).toContainText("Tecnología con");
  await expect(page.getByText("NUESTRA MISIÓN")).toBeVisible();
  await expect(page.getByText("NUESTRA VISIÓN")).toBeVisible();
  await expect(page.locator(".about-capability-card")).toHaveCount(6);
  await expect(page.locator(".about-audience-grid article")).toHaveCount(4);
  await expect(page.locator(".about-principles-grid article")).toHaveCount(4);
  await expect(page.locator(".about-process .process-step")).toHaveCount(6);
  await expect(page.locator(".about-team")).toContainText("dos personas");

  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();
  expect(
    results.violations.map(({ id, impact, description }) => ({
      id,
      impact,
      description,
    })),
  ).toEqual([]);
});

test("about page has no horizontal overflow on mobile", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await openSite(page, "/nosotros");
  const dimensions = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    content: document.documentElement.scrollWidth,
  }));
  expect(dimensions.content).toBeLessThanOrEqual(dimensions.viewport);
});

test("contact page does not invent direct contact details", async ({
  page,
}) => {
  await openSite(page, "/contacto");
  await expect(page.locator(".contact-channels")).toHaveCount(0);
  await expect(page.locator(".contact-form")).toBeVisible();
});

test("contact channels build safe links from valid test values", async () => {
  expect(
    normalizeContactChannels({
      email: "  qa@nexaris.example  ",
      phone: "+57 (300) 123-4567",
      whatsappNumber: "+57 300 123 4567",
    }),
  ).toEqual({
    email: "qa@nexaris.example",
    phone: { display: "+57 (300) 123-4567", href: "tel:+573001234567" },
    whatsapp: "573001234567",
  });
  expect(
    normalizeContactChannels({
      email: "javascript:alert(1)",
      phone: "javascript:alert(1)",
      whatsappNumber: "1234",
    }),
  ).toEqual({ email: "", phone: null, whatsapp: "" });
  expect(
    normalizeContactChannels({ phone: "++57 300 123 4567" }).phone,
  ).toBeNull();
  expect(normalizeContactChannels({})).toEqual({
    email: "",
    phone: null,
    whatsapp: "",
  });
});

test("contact page has no horizontal overflow on mobile", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await openSite(page, "/contacto");
  const dimensions = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    content: document.documentElement.scrollWidth,
  }));
  expect(dimensions.content).toBeLessThanOrEqual(dimensions.viewport);
});

test("homepage has no horizontal overflow on mobile", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await openSite(page);
  const dimensions = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    content: document.documentElement.scrollWidth,
  }));
  expect(dimensions.content).toBeLessThanOrEqual(dimensions.viewport);
});

test("mobile navigation is a full-height dialog with touch-sized controls", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await openSite(page);
  const trigger = page.getByRole("button", {
    name: "Abrir menú de navegación",
  });
  await expect(trigger).toBeVisible();
  await expect(trigger).toHaveAttribute("aria-expanded", "false");
  await expect
    .poll(() =>
      trigger.evaluate((element) => element.getBoundingClientRect().width),
    )
    .toBe(48);

  await trigger.click();
  const dialog = page.getByRole("dialog", { name: /ideas que avanzan/i });
  await expect(dialog).toBeVisible();
  await expect(page.locator(".menu-button")).toHaveAttribute(
    "aria-expanded",
    "true",
  );
  await expect(dialog.locator(".mobile-nav-brand img")).toHaveAttribute(
    "srcset",
    /nexaris-horizontal-white-1400w\.png/,
  );
  await expect
    .poll(() =>
      dialog.evaluate((element) => element.getBoundingClientRect().height),
    )
    .toBe(844);

  const close = dialog.getByRole("button", {
    name: "Cerrar menú de navegación",
  });
  await expect
    .poll(() =>
      close.evaluate((element) => element.getBoundingClientRect().width),
    )
    .toBe(48);
  await close.click();
  await expect(dialog).toBeHidden();
  await expect(page.locator(".menu-button")).toHaveAttribute(
    "aria-expanded",
    "false",
  );
  await expect(trigger).toBeFocused();
  expect(
    await page.locator("body").evaluate((body) => body.style.overflow),
  ).toBe("");
});

test("open mobile navigation has no automated WCAG A/AA violations", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await openSite(page);
  await page.getByRole("button", { name: "Abrir menú de navegación" }).click();
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();
  expect(
    results.violations.map(({ id, impact, description }) => ({
      id,
      impact,
      description,
    })),
  ).toEqual([]);
});

test("mobile menu traps focus, closes with Escape and restores document scroll", async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await openSite(page);
  const trigger = page.getByRole("button", {
    name: "Abrir menú de navegación",
  });
  await trigger.click();
  const dialog = page.getByRole("dialog", { name: /ideas que avanzan/i });
  await expect(
    dialog.getByRole("button", { name: "Cerrar menú de navegación" }),
  ).toBeFocused();
  await expect(page.locator("body")).toHaveCSS("overflow", "hidden");

  for (let index = 0; index < 12; index += 1) {
    await page.keyboard.press("Tab");
    expect(
      await page.evaluate(() =>
        Boolean(
          document
            .querySelector("#mobile-navigation")
            ?.contains(document.activeElement),
        ),
      ),
    ).toBe(true);
  }

  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();
  expect(
    await page.locator("body").evaluate((body) => body.style.overflow),
  ).toBe("");
});

test("tapping the mobile menu backdrop closes it and returns focus", async ({
  page,
}) => {
  await page.setViewportSize({ width: 430, height: 932 });
  await openSite(page);
  const trigger = page.getByRole("button", {
    name: "Abrir menú de navegación",
  });
  await trigger.click();
  const dialog = page.locator("#mobile-navigation");
  await expect(dialog).toBeVisible();
  await page.mouse.click(2, 460);
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();
});

test("choosing a mobile menu link navigates and closes the modal", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await openSite(page);
  await page.getByRole("button", { name: "Abrir menú de navegación" }).click();
  const dialog = page.locator("#mobile-navigation");
  await dialog.getByRole("link", { name: /nosotros/i }).click();
  await expect(page).toHaveURL(/\/nosotros$/);
  await expect(dialog).toBeHidden();
  await expect(page.locator(".menu-button")).toHaveAttribute(
    "aria-expanded",
    "false",
  );
  expect(
    await page.locator("body").evaluate((body) => body.style.overflow),
  ).toBe("");
});

test("official header lockup and layout stay within all required viewports", async ({
  page,
}) => {
  for (const [width, height] of [
    [320, 700],
    [360, 800],
    [390, 844],
    [430, 932],
    [768, 1024],
    [1440, 900],
  ]) {
    await page.setViewportSize({ width, height });
    await openSite(page);
    const logo = page.locator(".site-header .brand img");
    await expect(logo).toBeVisible();
    await expect(logo).toHaveAttribute(
      "srcset",
      /nexaris-horizontal-black-1400w\.png/,
    );
    const metrics = await page.evaluate(() => {
      const image = document.querySelector<HTMLImageElement>(
        ".site-header .brand img",
      );
      const box = image?.getBoundingClientRect();
      return {
        overflow: document.documentElement.scrollWidth - window.innerWidth,
        logoLoaded: Boolean(image?.naturalWidth),
        logoLeft: box?.left ?? -1,
        logoRight: box?.right ?? Number.POSITIVE_INFINITY,
      };
    });
    expect(metrics.overflow, `${width}px page overflow`).toBeLessThanOrEqual(0);
    expect(metrics.logoLoaded, `${width}px official logo`).toBe(true);
    expect(
      metrics.logoLeft,
      `${width}px logo left edge`,
    ).toBeGreaterThanOrEqual(0);
    expect(metrics.logoRight, `${width}px logo right edge`).toBeLessThanOrEqual(
      width,
    );

    if (width <= 840) {
      await expect(page.locator(".menu-button")).toBeVisible();
      await page.locator(".menu-button").click();
      await expect(page.locator("#mobile-navigation")).toBeVisible();
      await expect(page.locator(".mobile-nav-brand img")).toBeVisible();
      await page.locator(".mobile-nav-close").click();
    } else {
      await expect(page.locator(".main-nav")).toBeVisible();
      await expect(page.locator(".menu-button")).toBeHidden();
    }
  }
});

test("the brand intro appears once per session without delaying the hero", async ({
  page,
}) => {
  await page.goto("/");
  const intro = page.getByTestId("brand-preloader");
  await expect(intro).toBeVisible({ timeout: 5000 });
  await expect(page.locator(".hero-signature h1")).toBeVisible();
  await expect(page.locator("#site-shell")).toHaveJSProperty("inert", true);
  const initialHero = await page.locator(".hero-signature h1").boundingBox();

  await expect(intro).toBeHidden({ timeout: 2000 });
  const settledHero = await page.locator(".hero-signature h1").boundingBox();
  expect(settledHero?.x).toBe(initialHero?.x);
  expect(settledHero?.y).toBe(initialHero?.y);
  expect(
    await page.evaluate(() =>
      sessionStorage.getItem("nexaris-brand-intro-seen"),
    ),
  ).toBe("true");

  await page.getByRole("link", { name: "NEXARIS, inicio" }).click();
  await expect(intro).toHaveCount(0);
  await page.reload();
  await expect(intro).toHaveCount(0);
});

test("the brand intro can be skipped with the keyboard", async ({ page }) => {
  await page.goto("/");
  const intro = page.getByTestId("brand-preloader");
  await expect(intro).toBeVisible({ timeout: 5000 });
  const skip = page.getByRole("button", { name: /omitir presentación/i });
  await expect(skip).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(intro).toHaveCount(0);
  await expect(page.locator("#site-shell")).toHaveJSProperty("inert", false);
});

test("reduced-motion preference bypasses the brand intro and hero drawing", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator("[data-testid='brand-preloader']")).toHaveCount(0);
  await expect(page.locator(".hero-signature h1")).toBeVisible();
  expect(
    await page
      .locator(".network-line")
      .first()
      .evaluate((element) => getComputedStyle(element).animationName),
  ).toBe("none");
});

test("desktop navigation and the six-capability signature hero remain functional", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await openSite(page);
  await expect(page.locator(".main-nav")).toBeVisible();
  await expect(page.locator(".main-nav a[aria-current='page']")).toHaveCount(0);
  await expect(
    page.getByRole("heading", { name: /el futuro no se improvisa/i }),
  ).toBeVisible();
  await expect(page.locator(".hero-actions a.button")).toHaveAttribute(
    "href",
    "/contacto",
  );
  await expect(page.locator(".capability-node[data-service]")).toHaveCount(6);
  await expect(
    page.locator(".capability-node[data-service='web']"),
  ).toContainText("Experiencias web");
  await expect(
    page.locator(".capability-node[data-service='software']"),
  ).toContainText("Software a medida");
  await expect(
    page.locator(".capability-node[data-service='commerce']"),
  ).toContainText("E-commerce");
  await expect(
    page.locator(".capability-node[data-service='automation']"),
  ).toContainText("Automatización e IA");
  await expect(
    page.locator(".capability-node[data-service='design']"),
  ).toContainText("Diseño de producto");
  await expect(
    page.locator(".capability-node[data-service='support']"),
  ).toContainText("Consultoría y evolución");
  await page.locator(".main-nav a[href='/nosotros']").click();
  await expect(page).toHaveURL(/\/nosotros$/);
});

test("all public routes fit required viewports and pass mobile/desktop Axe scans", async ({
  page,
}) => {
  const routes = [
    ["home", "/"],
    ["services", "/servicios"],
    ["projects", "/proyectos"],
    ["about", "/nosotros"],
    ["contact", "/contacto"],
    ["privacy", "/privacidad"],
  ] as const;
  const viewports = [
    [320, 700],
    [360, 800],
    [390, 844],
    [430, 932],
    [768, 1024],
    [1440, 900],
  ] as const;

  await page.addInitScript(() => {
    window.sessionStorage.setItem("nexaris-brand-intro-seen", "true");
  });
  for (const [slug, path] of routes) {
    for (const [width, height] of viewports) {
      await page.setViewportSize({ width, height });
      await page.goto(path);
      await page.addStyleTag({ content: "nextjs-portal { display: none; }" });
      await expect(page.locator("h1").first()).toBeVisible();
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth,
      );
      const overflowingElements =
        overflow > 0
          ? await page.locator("body *").evaluateAll((elements) =>
              elements
                .map((element) => ({
                  selector: `${element.tagName.toLowerCase()}${element.className && typeof element.className === "string" ? `.${element.className.trim().replace(/\s+/gu, ".")}` : ""}`,
                  right: Math.round(element.getBoundingClientRect().right),
                  width: Math.round(element.getBoundingClientRect().width),
                }))
                .filter(
                  ({ right, width }) => right > window.innerWidth && width > 0,
                )
                .slice(0, 12),
            )
          : [];
      expect(
        overflow,
        `${path} overflows at ${width}x${height}: ${JSON.stringify(overflowingElements)}`,
      ).toBeLessThanOrEqual(0);

      if (width === 390 || width === 1440) {
        const results = await new AxeBuilder({ page })
          .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
          .analyze();
        expect(
          results.violations.map(({ id, impact, description }) => ({
            id,
            impact,
            description,
          })),
          `${path} Axe violations at ${width}px`,
        ).toEqual([]);
        await page.screenshot({
          path: `.data/release-${slug}-${width === 390 ? "mobile" : "desktop"}.png`,
          fullPage: true,
        });
      }
    }
  }
});
