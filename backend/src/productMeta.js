import { imageSize } from "image-size";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const PUBLIC_DIRS = [
  path.resolve(__dirname, "../public"),
  path.resolve(__dirname, "../../prod/public"),
];

const IMAGE_MIME_TYPES = {
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
  gif: "image/gif",
  avif: "image/avif",
};

export const CATEGORY_LABELS = {
  dairy: "Молочная продукция",
  meat: "Мясо",
  cheese: "Сыры",
  poultry: "Птица",
  "meat-products": "Мясная продукция",
  honey: "Мед",
  fish: "Рыба",
  "semi-finished": "Полуфабрикаты",
};

export function isCategorySlug(value) {
  return typeof value === "string" && value in CATEGORY_LABELS;
}

export function productBreadcrumbs(productName, categorySlug) {
  return [
    { label: "Главная", href: "/" },
    { label: "Каталог", href: "/catalog" },
    {
      label: CATEGORY_LABELS[categorySlug],
      href: `/catalog?category=${categorySlug}`,
    },
    { label: productName, href: "#", active: true },
  ];
}

export function slugifyId(value) {
  return String(value || "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-]/g, "")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

function getImageMetadata(src) {
  const value = String(src || "").trim();

  try {
    let buffer;

    if (value.startsWith("data:image/")) {
      const match = value.match(
        /^data:(image\/[^;]+);base64,(.+)$/
      );

      if (!match) return {};

      buffer = Buffer.from(match[2], "base64");
    } else if (value.startsWith("/images/")) {
      for (const publicDir of PUBLIC_DIRS) {
        const filePath = path.resolve(publicDir, `.${value}`);
        const imagesDir = path.resolve(publicDir, "images");

        if (!filePath.startsWith(imagesDir + path.sep)) {
          continue;
        }

        if (fs.existsSync(filePath)) {
          buffer = fs.readFileSync(filePath);
          break;
        }
      }
    }

    if (!buffer) return {};

    const dimensions = imageSize(buffer);

    return {
      imageWidth: dimensions.width,
      imageHeight: dimensions.height,
      imageType: IMAGE_MIME_TYPES[dimensions.type],
    };
  } catch {
    return {};
  }
}

export function normalizeProduct(body, existingId) {
  const id = existingId || slugifyId(body.id || body.name);
  const categorySlug = String(body.categorySlug || "").trim();

  if (!id) {
    throw new Error("Укажите ID или название товара");
  }
  if (!isCategorySlug(categorySlug)) {
    throw new Error("Выберите категорию");
  }

  const name = String(body.name || "").trim();
  const series = String(body.series || "").trim();
  const price = Number(body.price);
  const description = String(body.description || "").trim();

  if (!name || !series || !Number.isFinite(price) || price < 0 || !description) {
    throw new Error("Заполните название, серию, цену и описание");
  }

  const images = Array.isArray(body.images)
    ? body.images.map((item) => String(item).trim()).filter(Boolean)
    : String(body.images || "")
        .split(/[\n,]/)
        .map((item) => item.trim())
        .filter(Boolean);

  const modalNutrition =
    body.modalNutrition &&
    (body.modalNutrition.macrosPer100g || body.modalNutrition.kcal)
      ? {
          macrosPer100g: String(body.modalNutrition.macrosPer100g || "").trim(),
          kcal: String(body.modalNutrition.kcal || "").trim(),
        }
      : undefined;

  const descriptionBlocks = Array.isArray(body.descriptionBlocks)
    ? body.descriptionBlocks
        .map((item) => ({
          type: ["p", "h2", "h3"].includes(item?.type) ? item.type : "p",
          text: String(item?.text || "").trim(),
        }))
        .filter((item) => item.text)
    : undefined;

  const imageAlts = Array.isArray(body.imageAlts)
    ? body.imageAlts.map((item) => String(item || "").trim())
    : undefined;

  const parametersTable = Array.isArray(body.parametersTable)
    ? body.parametersTable
        .map((table) => ({
          title: String(table?.title || "").trim(),
          headers: Array.isArray(table?.headers)
            ? table.headers.map((item) => String(item || "").trim())
            : [],
          rows: Array.isArray(table?.rows)
            ? table.rows.map((row) =>
                Array.isArray(row) ? row.map((cell) => String(cell || "").trim()) : []
              )
            : [],
        }))
        .filter((table) => table.title || table.headers.length || table.rows.length)
    : undefined;

  const seoTitle = String(body.seo?.title || "").trim();
  const seoDescription = String(body.seo?.description || "").trim();
  const seoKeywords = String(body.seo?.keywords || "").trim();
  const seo =
    seoTitle || seoDescription || seoKeywords
      ? {
          title: seoTitle || undefined,
          description: seoDescription || undefined,
          keywords: seoKeywords || undefined,
        }
      : undefined;
      
      const ogTitle = String(body.openGraph?.title || "").trim();
      const ogDescription = String(body.openGraph?.description || "").trim();
      const ogImage = String(body.openGraph?.image || "").trim();
      const ogImageAlt = String(body.openGraph?.imageAlt || "").trim();
      
      const ogImageMetadata = getImageMetadata(
        ogImage || images[0]
      );
      
      const openGraph =
        ogTitle ||
        ogDescription ||
        ogImage ||
        ogImageAlt ||
        ogImageMetadata.imageWidth
          ? {
              title: ogTitle || undefined,
              description: ogDescription || undefined,
              image: ogImage || undefined,
              imageAlt: ogImageAlt || undefined,
              ...ogImageMetadata,
            }
          : undefined;

  return {
    id,
    name,
    series,
    category: CATEGORY_LABELS[categorySlug],
    categorySlug,
    price,
    description,
    descriptionBlocks,
    briefDescription: String(body.briefDescription || "").trim(),
    ...(Object.prototype.hasOwnProperty.call(body, "extraInfo")
      ? { extraInfo: String(body.extraInfo ?? "").trim() }
      : {}),
    catalogCardTeaser: String(body.catalogCardTeaser || "").trim() || undefined,
    modalNutrition,
    images: images.length > 0 ? images : ["/images/home/hero-bg.png"],
    imageAlts,
    breadcrumbs: productBreadcrumbs(name, categorySlug),
    urlSlug: slugifyId(body.urlSlug || body.id || id) || id,
    seo,
    openGraph,
    advantages: Array.isArray(body.advantages)
      ? body.advantages.map((item) => String(item).trim()).filter(Boolean)
      : undefined,
    parametersTable,
  };
}
