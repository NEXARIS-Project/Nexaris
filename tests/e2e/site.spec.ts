import AxeBuilder from "@axe-core/playwright";
import { test, expect } from "@playwright/test";
import { normalizeContactChannels } from "../../apps/web/lib/contact-channels";

test("homepage uses the official brand kit and labels concept work honestly", async ({
  page,
}) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", {
      name: /transformamos ideas en soluciones digitales/i,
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
  await expect(page.locator(".hero-logo")).toHaveAttribute(
    "srcset",
    /nexaris-symbol-only-black-transparent\.png/,
  );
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
  await page.goto("/contacto");
  await page.locator("#name").fill("Local QA");
  await page.locator("#email").fill("local.qa@example.test");
  await page.locator("#projectType").selectOption("WEBSITE");
  await page
    .locator("#description")
    .fill("This local browser test checks the NEXARIS enquiry workflow.");
  await page.locator("input[name=privacyAccepted]").check();
  await page.getByRole("button", { name: /Enviar solicitud/ }).click();
  await expect(page.locator(".form-status.success")).toBeVisible();
  await expect(page.locator(".form-status.success")).toContainText(
    /No se envió ningún correo ni notificación automática/,
  );
});

test("contact form prevents an empty submission", async ({ page }) => {
  await page.goto("/contacto");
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
  await page.goto("/");
  await page.locator(".menu-button").click();
  await expect(page.locator(".menu-button")).toHaveAttribute(
    "aria-expanded",
    "true",
  );
  await expect(page.locator(".main-nav a[href='/contacto']")).toBeVisible();
});

test("homepage has no automated WCAG A/AA violations", async ({ page }) => {
  await page.goto("/");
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
  await page.goto("/contacto");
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
  await page.goto("/");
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
  await page.goto("/");
  await expect(page.locator(".site-header .brand img")).toBeVisible();
  await expect(page.locator(".hero-logo")).toBeVisible();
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
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(page.locator(".skip-link")).toBeFocused();
});

test("about page presents the NEXARIS company profile and principles", async ({
  page,
}) => {
  await page.goto("/nosotros");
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
  await page.goto("/nosotros");
  const dimensions = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    content: document.documentElement.scrollWidth,
  }));
  expect(dimensions.content).toBeLessThanOrEqual(dimensions.viewport);
});

test("contact page does not invent direct contact details", async ({
  page,
}) => {
  await page.goto("/contacto");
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
  await page.goto("/contacto");
  const dimensions = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    content: document.documentElement.scrollWidth,
  }));
  expect(dimensions.content).toBeLessThanOrEqual(dimensions.viewport);
});

test("homepage has no horizontal overflow on mobile", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const dimensions = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    content: document.documentElement.scrollWidth,
  }));
  expect(dimensions.content).toBeLessThanOrEqual(dimensions.viewport);
});
