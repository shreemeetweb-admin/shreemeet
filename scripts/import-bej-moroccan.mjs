import fs from "node:fs";
import path from "node:path";
import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;
const BUCKET = process.env.SUPABASE_STORAGE_BUCKET || "catalog-images";
const MAX_STORAGE_BYTES = Number(process.env.MAX_STORAGE_BYTES || "900000000");

if (!SUPABASE_URL || !SERVICE_ROLE_KEY) {
  console.error("Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in environment.");
  process.exit(1);
}

const supabase = createClient(SUPABASE_URL, SERVICE_ROLE_KEY, {
  auth: { persistSession: false, autoRefreshToken: false },
});

const IMAGE_DIR = path.resolve(process.cwd(), "public/images/bej-moroccan");

const PRODUCTS = [
  // Moroccan Patterned Tiles – Monochrome & Cool Tones
  {
    id: "prod-bej-m-10102",
    slug: "bej-m-10102",
    sku: "BEJ-M-10102",
    product_name: "M-10102",
    colour: "Grey, White & Charcoal",
    series: "Moroccan Patterned Tiles – Monochrome & Cool Tones",
    subtitle: "Digital Moroccan Floor & Wall Tile",
    description: "Grey, white and charcoal arabesque lantern motif with a central eight-petal flower and corner leaf accents. Suited to feature floors and accent walls.",
    badge: "MOROCCAN",
    badge_tone: "default",
    specs_extra: { size: "30 x 30 cm (12 x 12 in)", edge: "Rectified", body: "Red Body", use: "Floor & Wall", print: "Inkjet (Digital)", group: "Group BIIb", thickness: "7–7.5 mm", packing: "9 pcs/box, 0.81 sq m/box, 12.0 kg/box" },
  },
  {
    id: "prod-bej-m-10119",
    slug: "bej-m-10119",
    sku: "BEJ-M-10119",
    product_name: "M-10119",
    colour: "Black & White",
    series: "Moroccan Patterned Tiles – Monochrome & Cool Tones",
    subtitle: "Digital Moroccan Floor & Wall Tile",
    description: "Bold black-and-white chevron (herringbone) pattern in a high-contrast graphic layout. Works on floors and statement walls.",
    badge: "MOROCCAN",
    badge_tone: "default",
    specs_extra: { size: "30 x 30 cm (12 x 12 in)", edge: "Rectified", body: "Red Body", use: "Floor & Wall", print: "Inkjet (Digital)", group: "Group BIIb", thickness: "7–7.5 mm", packing: "9 pcs/box, 0.81 sq m/box, 12.0 kg/box" },
  },
  {
    id: "prod-bej-m-10123",
    slug: "bej-m-10123",
    sku: "BEJ-M-10123",
    product_name: "M-10123",
    colour: "Sage Green & White",
    series: "Moroccan Patterned Tiles – Monochrome & Cool Tones",
    subtitle: "Digital Moroccan Floor & Wall Tile",
    description: "Sage green and white geometric floral tile with a quatrefoil leaf motif in a repeating square grid.",
    badge: "MOROCCAN",
    badge_tone: "default",
    specs_extra: { size: "30 x 30 cm (12 x 12 in)", edge: "Rectified", body: "Red Body", use: "Floor & Wall", print: "Inkjet (Digital)", group: "Group BIIb", thickness: "7–7.5 mm", packing: "9 pcs/box, 0.81 sq m/box, 12.0 kg/box" },
  },
  {
    id: "prod-bej-m-10124",
    slug: "bej-m-10124",
    sku: "BEJ-M-10124",
    product_name: "M-10124",
    colour: "Slate-Blue & White",
    series: "Moroccan Patterned Tiles – Monochrome & Cool Tones",
    subtitle: "Digital Moroccan Floor & Wall Tile",
    description: "Slate-blue and white geometric floral tile with the same quatrefoil leaf motif as M-10123 in a cool blue colorway.",
    badge: "MOROCCAN",
    badge_tone: "default",
    specs_extra: { size: "30 x 30 cm (12 x 12 in)", edge: "Rectified", body: "Red Body", use: "Floor & Wall", print: "Inkjet (Digital)", group: "Group BIIb", thickness: "7–7.5 mm", packing: "9 pcs/box, 0.81 sq m/box, 12.0 kg/box" },
  },
  {
    id: "prod-bej-m-10134",
    slug: "bej-m-10134",
    sku: "BEJ-M-10134",
    product_name: "M-10134",
    colour: "Grey, White & Charcoal",
    series: "Moroccan Patterned Tiles – Monochrome & Cool Tones",
    subtitle: "Digital Moroccan Floor & Wall Tile",
    description: "Grey, white and charcoal heart-scroll medallion with a small dark four-petal flower at the centre and leaf accents at the corners.",
    badge: "MOROCCAN",
    badge_tone: "default",
    specs_extra: { size: "30 x 30 cm (12 x 12 in)", edge: "Rectified", body: "Red Body", use: "Floor & Wall", print: "Inkjet (Digital)", group: "Group BIIb", thickness: "7–7.5 mm", packing: "9 pcs/box, 0.81 sq m/box, 12.0 kg/box" },
  },
  {
    id: "prod-bej-m-10189",
    slug: "bej-m-10189",
    sku: "BEJ-M-10189",
    product_name: "M-10189 (NEW)",
    colour: "Grey, Charcoal & White",
    series: "Moroccan Patterned Tiles – Monochrome & Cool Tones",
    subtitle: "Digital Moroccan Floor & Wall Tile",
    description: "Grey, charcoal and white eight-point star inside a clover frame with triangular corner accents.",
    badge: "NEW",
    badge_tone: "premium",
    specs_extra: { size: "30 x 30 cm (12 x 12 in)", edge: "Rectified", body: "Red Body", use: "Floor & Wall", print: "Inkjet (Digital)", group: "Group BIIb", thickness: "7–7.5 mm", packing: "9 pcs/box, 0.81 sq m/box, 12.0 kg/box" },
  },

  // Moroccan Patterned Tiles – Warm & Multicolor
  {
    id: "prod-bej-m-10142",
    slug: "bej-m-10142",
    sku: "BEJ-M-10142",
    product_name: "M-10142 (NEW)",
    colour: "Black, Brown, Ochre & Beige",
    series: "Moroccan Patterned Tiles – Warm & Multicolor",
    subtitle: "Digital Moroccan Floor & Wall Tile",
    description: "Encaustic-style quatrefoil medallion in black, brown, ochre and beige with fleur-de-lis corner details.",
    badge: "NEW",
    badge_tone: "premium",
    specs_extra: { size: "30 x 30 cm (12 x 12 in)", edge: "Rectified", body: "Red Body", use: "Floor & Wall", print: "Inkjet (Digital)", group: "Group BIIb", thickness: "7–7.5 mm", packing: "9 pcs/box, 0.81 sq m/box, 12.0 kg/box" },
  },
  {
    id: "prod-bej-m-10170",
    slug: "bej-m-10170",
    sku: "BEJ-M-10170",
    product_name: "M-10170 (NEW)",
    colour: "Beige, Grey & Charcoal",
    series: "Moroccan Patterned Tiles – Warm & Multicolor",
    subtitle: "Digital Moroccan Floor & Wall Tile · Luster Effect",
    description: "Soft beige, grey and charcoal star medallion with scrolled borders and fan-shaped corner details. Carries the brochure's Luster Effect feature.",
    badge: "LUSTER",
    badge_tone: "premium",
    specs_extra: { size: "30 x 30 cm (12 x 12 in)", edge: "Rectified", body: "Red Body", use: "Floor & Wall", print: "Inkjet (Digital)", group: "Group BIIb", thickness: "7–7.5 mm", packing: "9 pcs/box, 0.81 sq m/box, 12.0 kg/box", feature: "Luster Effect" },
  },
  {
    id: "prod-bej-m-10190",
    slug: "bej-m-10190",
    sku: "BEJ-M-10190",
    product_name: "M-10190 (NEW)",
    colour: "Terracotta, Taupe & Charcoal",
    series: "Moroccan Patterned Tiles – Warm & Multicolor",
    subtitle: "Digital Moroccan Floor & Wall Tile",
    description: "Terracotta, taupe and charcoal eight-point star inside a clover frame with triangle accents; warm colorway of M-10189.",
    badge: "NEW",
    badge_tone: "premium",
    specs_extra: { size: "30 x 30 cm (12 x 12 in)", edge: "Rectified", body: "Red Body", use: "Floor & Wall", print: "Inkjet (Digital)", group: "Group BIIb", thickness: "7–7.5 mm", packing: "9 pcs/box, 0.81 sq m/box, 12.0 kg/box" },
  },
  {
    id: "prod-bej-m-10196",
    slug: "bej-m-10196",
    sku: "BEJ-M-10196",
    product_name: "M-10196",
    colour: "Cream, Green & Brown",
    series: "Moroccan Patterned Tiles – Warm & Multicolor",
    subtitle: "Digital Moroccan Floor & Wall Tile",
    description: "Cream tile with a green stencil-style medallion and brown geometric border, dotted and fleur-de-lis details.",
    badge: "MOROCCAN",
    badge_tone: "default",
    specs_extra: { size: "30 x 30 cm (12 x 12 in)", edge: "Rectified", body: "Red Body", use: "Floor & Wall", print: "Inkjet (Digital)", group: "Group BIIb", thickness: "7–7.5 mm", packing: "9 pcs/box, 0.81 sq m/box, 12.0 kg/box" },
  },

  // Terracotta Series
  {
    id: "prod-bej-m-10191",
    slug: "bej-m-10191",
    sku: "BEJ-M-10191",
    product_name: "M-10191 (NEW)",
    colour: "Terracotta Brown & White",
    series: "Terracotta Series",
    subtitle: "Digital Moroccan Floor & Wall Tile",
    description: "Terracotta-brown tile with white triangular line-work and small circle/dot details in four quadrants; designed to be mixed and rotated.",
    badge: "TERRACOTTA",
    badge_tone: "premium",
    specs_extra: { size: "30 x 30 cm (12 x 12 in)", edge: "Rectified", body: "Red Body", use: "Floor & Wall", print: "Inkjet (Digital)", group: "Group BIIb", thickness: "7–7.5 mm", packing: "9 pcs/box, 0.81 sq m/box, 12.0 kg/box" },
  },
  {
    id: "prod-bej-m-10198",
    slug: "bej-m-10198",
    sku: "BEJ-M-10198",
    product_name: "M-10198",
    colour: "Terracotta Red & White",
    series: "Terracotta Series",
    subtitle: "Digital Moroccan Floor & Wall Tile",
    description: "Solid terracotta-red field with small white four-petal accents at the corners that form flower shapes when tiles meet.",
    badge: "TERRACOTTA",
    badge_tone: "default",
    specs_extra: { size: "30 x 30 cm (12 x 12 in)", edge: "Rectified", body: "Red Body", use: "Floor & Wall", print: "Inkjet (Digital)", group: "Group BIIb", thickness: "7–7.5 mm", packing: "9 pcs/box, 0.81 sq m/box, 12.0 kg/box" },
  },
  {
    id: "prod-bej-m-10310",
    slug: "bej-m-10310",
    sku: "BEJ-M-10310",
    product_name: "M-10310",
    colour: "Terracotta & Cream",
    series: "Terracotta Series",
    subtitle: "Digital Moroccan Floor & Wall Tile",
    description: "Terracotta tile with a cream-toned scroll and fleur-de-lis medallion for use as a decor accent among plain tiles (M-10311).",
    badge: "TERRACOTTA",
    badge_tone: "default",
    specs_extra: { size: "30 x 30 cm (12 x 12 in)", edge: "Rectified", body: "Red Body", use: "Floor & Wall", print: "Inkjet (Digital)", group: "Group BIIb", thickness: "7–7.5 mm", packing: "9 pcs/box, 0.81 sq m/box, 12.0 kg/box" },
  },
  {
    id: "prod-bej-m-10311",
    slug: "bej-m-10311",
    sku: "BEJ-M-10311",
    product_name: "M-10311",
    colour: "Terracotta",
    series: "Terracotta Series",
    subtitle: "Digital Moroccan Floor & Wall Tile",
    description: "Plain textured terracotta tile used as the field tile alongside decor tile M-10310.",
    badge: "TERRACOTTA",
    badge_tone: "default",
    specs_extra: { size: "30 x 30 cm (12 x 12 in)", edge: "Rectified", body: "Red Body", use: "Floor & Wall", print: "Inkjet (Digital)", group: "Group BIIb", thickness: "7–7.5 mm", packing: "9 pcs/box, 0.81 sq m/box, 12.0 kg/box" },
  },

  // Octagon & Border Collection
  {
    id: "prod-bej-m-10161",
    slug: "bej-m-10161",
    sku: "BEJ-M-10161",
    product_name: "M-10161 (NEW)",
    colour: "White & Black",
    series: "Octagon & Border Collection",
    subtitle: "Digital Moroccan Floor & Wall Tile",
    description: "Octagon field tile: white with black diamond corner inserts, forming an octagon-and-dot pattern when laid. Part of a field/border/corner set.",
    badge: "NEW",
    badge_tone: "premium",
    specs_extra: { packing: "9 pcs/box, 0.81 sq m/box, 12.0 kg/box" },
  },
  {
    id: "prod-bej-m-10159",
    slug: "bej-m-10159",
    sku: "BEJ-M-10159",
    product_name: "M-10159 (NEW)",
    colour: "Black & White",
    series: "Octagon & Border Collection",
    subtitle: "Digital Moroccan Floor & Wall Tile",
    description: "Border tile: black-and-white diamond band with double lines along the lower edge, paired with octagon field tile M-10161.",
    badge: "NEW",
    badge_tone: "premium",
    specs_extra: { packing: "9 pcs/box, 0.81 sq m/box, 12.0 kg/box" },
  },
  {
    id: "prod-bej-m-10160",
    slug: "bej-m-10160",
    sku: "BEJ-M-10160",
    product_name: "M-10160 (NEW)",
    colour: "Black & White",
    series: "Octagon & Border Collection",
    subtitle: "Digital Moroccan Floor & Wall Tile",
    description: "Corner tile: black diamond border turning a right angle beside the octagon field, completing the set with M-10161 and M-10159.",
    badge: "NEW",
    badge_tone: "premium",
    specs_extra: { packing: "9 pcs/box, 0.81 sq m/box, 12.0 kg/box" },
  },

  // Petal Series
  {
    id: "prod-bej-petal-blue",
    slug: "bej-petal-blue",
    sku: "BEJ-PETAL-BLUE",
    product_name: "Petal Blue",
    colour: "Deep Blue & Cream",
    series: "Petal Series",
    subtitle: "Digital Floor Tile",
    description: "Deep blue textured field tile with cream petal accents at the corners; four tiles together form a petal flower.",
    badge: "PETAL SERIES",
    badge_tone: "default",
    specs_extra: { use: "Floor", packing: "9 pcs/box, 0.81 sq m/box, 12.0 kg/box" },
  },
  {
    id: "prod-bej-petal-grey",
    slug: "bej-petal-grey",
    sku: "BEJ-PETAL-GREY",
    product_name: "Petal Grey",
    colour: "Charcoal & White",
    series: "Petal Series",
    subtitle: "Digital Floor Tile",
    description: "Charcoal textured field tile with white petal accents at the corners; four tiles together form a petal flower.",
    badge: "PETAL SERIES",
    badge_tone: "default",
    specs_extra: { use: "Floor", packing: "9 pcs/box, 0.81 sq m/box, 12.0 kg/box" },
  },
];

function resolveLocalImage(slug) {
  const png = path.join(IMAGE_DIR, `${slug}.png`);
  if (fs.existsSync(png)) return { filePath: png, ext: "png", contentType: "image/png" };
  const jpg = path.join(IMAGE_DIR, `${slug}.jpg`);
  if (fs.existsSync(jpg)) return { filePath: jpg, ext: "jpg", contentType: "image/jpeg" };
  throw new Error(`Missing extracted image for ${slug} in ${IMAGE_DIR}`);
}

async function getBucketUsageBytes(prefix = "") {
  let total = 0;
  const { data, error } = await supabase.storage.from(BUCKET).list(prefix, { limit: 1000 });
  if (error || !data) return 0;
  for (const item of data) {
    if (item.id === null) {
      total += await getBucketUsageBytes(prefix ? `${prefix}/${item.name}` : item.name);
    } else if (item.metadata && typeof item.metadata.size === "number") {
      total += item.metadata.size;
    }
  }
  return total;
}

async function main() {
  console.log(`Starting BEJ Ceramic Moroccan Collection import (${PRODUCTS.length} products)...`);

  const currentBytes = await getBucketUsageBytes();
  let uploadBytes = 0;
  for (const p of PRODUCTS) {
    const { filePath } = resolveLocalImage(p.slug);
    uploadBytes += fs.statSync(filePath).size;
  }
  console.log(
    `Storage check: current=${(currentBytes / 1024 / 1024).toFixed(2)} MB, new=${(uploadBytes / 1024).toFixed(1)} KB, limit=${(MAX_STORAGE_BYTES / 1024 / 1024).toFixed(0)} MB`,
  );
  if (currentBytes + uploadBytes >= MAX_STORAGE_BYTES) {
    throw new Error("Storage quota exceeded!");
  }

  // Ensure Brand + Tiles Division + Designer & Moroccan Tiles Subcategory exist
  const { error: brandErr } = await supabase.from("brands").upsert(
    { id: "brand-bej-ceramic", slug: "bej-ceramic", name: "BEJ Ceramic" },
    { onConflict: "id" },
  );
  if (brandErr) throw new Error(`Brand upsert failed: ${brandErr.message}`);

  const { error: divErr } = await supabase.from("categories").upsert(
    {
      id: "cat-tiles",
      slug: "tiles",
      name: "Tiles",
      parent_id: null,
      description: "Porcelain Slabs, GVT, Moroccan & Designer Floor/Wall Tiles",
      backdrop_url: "/images/covers/tiles-cover.jpg",
      sort_order: 1,
    },
    { onConflict: "id" },
  );
  if (divErr) throw new Error(`Division upsert failed: ${divErr.message}`);

  const { error: subErr } = await supabase.from("categories").upsert(
    {
      id: "sub-designer-tiles",
      slug: "designer-moroccan-tiles",
      name: "Designer & Moroccan Tiles",
      parent_id: "cat-tiles",
      description: "Moroccan Patterned, Terracotta, Octagon & Petal Series Floor & Wall Tiles",
      backdrop_url: "",
      sort_order: 3,
    },
    { onConflict: "id" },
  );
  if (subErr) throw new Error(`Subcategory upsert failed: ${subErr.message}`);
  console.log("Brand, Tiles division, and Designer & Moroccan Tiles subcategory upserted.");

  // Upload 19 images & build product rows
  const productRows = [];
  for (const p of PRODUCTS) {
    const { filePath, ext, contentType } = resolveLocalImage(p.slug);
    const fileBuffer = fs.readFileSync(filePath);
    const storagePath = `bej-moroccan/${p.slug}.${ext}`;

    const { error: upErr } = await supabase.storage
      .from(BUCKET)
      .upload(storagePath, fileBuffer, {
        contentType,
        upsert: true,
        cacheControl: "31536000",
      });
    if (upErr) throw new Error(`Upload failed for ${storagePath}: ${upErr.message}`);

    const { data: pubData } = supabase.storage.from(BUCKET).getPublicUrl(storagePath);
    const publicUrl = pubData.publicUrl;

    productRows.push({
      id: p.id,
      slug: p.slug,
      sku: p.sku,
      company_name: "BEJ Ceramic",
      product_name: p.product_name,
      colour: p.colour,
      division: "Tiles",
      main_category: "tiles",
      subcategory: "designer-moroccan-tiles",
      product_type: "Designer & Moroccan Tiles",
      category_id: "cat-tiles",
      subcategory_id: "sub-designer-tiles",
      brand_id: "brand-bej-ceramic",
      department: p.series,
      finish: "Satin",
      subtitle: p.subtitle,
      description: p.description,
      badge: p.badge,
      badge_tone: p.badge_tone,
      featured_border: false,
      quote_label: "Request Quote",
      search_keywords: `bej ceramic ${p.product_name} ${p.series} ${p.colour} moroccan tile floor wall`.toLowerCase(),
      image_url: publicUrl,
      specs: {
        brand: "BEJ Ceramic",
        collection: "Moroccan Collection",
        series: p.series,
        finish: "Satin",
        ...p.specs_extra,
      },
      visibility: "published",
    });
  }

  const { error: prodErr } = await supabase
    .from("products")
    .upsert(productRows, { onConflict: "id" });
  if (prodErr) throw new Error(`Products upsert failed: ${prodErr.message}`);
  console.log(`Upserted ${productRows.length} BEJ Ceramic products into public.products.`);

  // Verify DB rows and HTTP 200 image URLs
  const { data: verifyRows, error: verErr } = await supabase
    .from("products")
    .select("id, product_name, image_url, visibility")
    .eq("brand_id", "brand-bej-ceramic")
    .eq("category_id", "cat-tiles");
  if (verErr) throw new Error(`Verification query failed: ${verErr.message}`);

  console.log(`DB verification: found ${verifyRows.length} rows under brand-bej-ceramic.`);
  if (verifyRows.length !== 19) {
    throw new Error(`Expected 19 DB rows, found ${verifyRows.length}`);
  }

  let okUrls = 0;
  for (const row of verifyRows) {
    const res = await fetch(row.image_url, { method: "HEAD" });
    if (!res.ok) {
      throw new Error(`Image URL check failed (${res.status}) for ${row.id}: ${row.image_url}`);
    }
    okUrls++;
  }
  console.log(`Image URL verification: ${okUrls}/${verifyRows.length} returned HTTP 200.`);
  console.log("ALL 19 BEJ CERAMIC MOROCCAN TILES IMPORTED AND VERIFIED SUCCESSFULLY.");
}

main().catch((err) => {
  console.error("Import failed:", err);
  process.exit(1);
});
