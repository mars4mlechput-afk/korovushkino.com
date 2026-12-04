import "dotenv/config";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { pool } from "../src/db.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const outputFile = path.resolve(
  __dirname,
  "../../prod/data/products.json"
);

async function getProductsRecordReadOnly() {
    const client = await pool.connect();
  
    try {
      await client.query("BEGIN READ ONLY");
  
      const result = await client.query(`
        SELECT data
        FROM products
        ORDER BY sort_order ASC, created_at ASC, id ASC
      `);
  
      const products = Object.fromEntries(
        result.rows.map(({ data }) => [data.id, data])
      );
  
      await client.query("COMMIT");
  
      return products;
    } catch (error) {
      await client.query("ROLLBACK");
      throw error;
    } finally {
      client.release();
    }
  }

async function main() {
    const products = await getProductsRecordReadOnly();

    for (const product of Object.values(products)) {
        const productId = encodeURIComponent(product.id);

        if (Array.isArray(product.images)) {
        product.images = product.images.map((src, index) =>
            typeof src === "string" && src.startsWith("data:image/")
            ? `/api/products/${productId}/image/${index}`
            : src
        );
        }

        if (product.openGraph?.image?.startsWith("data:image/")) {
        product.openGraph.image =
            `/api/products/${productId}/og-image/`;
        }
    }
  const count = Object.keys(products).length;

  if (count === 0) {
    throw new Error("Cannot export empty product catalog");
  }

  await fs.mkdir(path.dirname(outputFile), {
    recursive: true,
  });

  await fs.writeFile(
    `${outputFile}.tmp`,
    JSON.stringify(products, null, 2),
    "utf8"
  );

  await fs.rename(`${outputFile}.tmp`, outputFile);

  console.log(`Exported ${count} products`);
  console.log(`Output: ${outputFile}`);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("Product export failed:", error);
    process.exit(1);
  });