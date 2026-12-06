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

const IMAGE_DIR = path.resolve(process.cwd(), "public/images/kajaria-gvt");

const PRODUCTS = [
  // POLISH TILES (25)
  { id: "prod-kajaria-lapis-marfil", slug: "kajaria-lapis-marfil", name: "Lapis Marfil", cat: "Polish Tiles", finish: "Polish, Carving" },
  { id: "prod-kajaria-lykra-silver", slug: "kajaria-lykra-silver", name: "Lykra Silver", cat: "Polish Tiles", finish: "Polish, Swift Polish, Carving" },
  { id: "prod-kajaria-senor-white", slug: "kajaria-senor-white", name: "Senor White", cat: "Polish Tiles", finish: "Premium Polish" },
  { id: "prod-kajaria-cosmic-nero", slug: "kajaria-cosmic-nero", name: "Cosmic Nero", cat: "Polish Tiles", finish: "Premium Polish, Carving" },
  { id: "prod-kajaria-giba-satuario", slug: "kajaria-giba-satuario", name: "Giba Satuario", cat: "Polish Tiles", finish: "Polish, Carving" },
  { id: "prod-kajaria-chillion-crema", slug: "kajaria-chillion-crema", name: "Chillion Crema", cat: "Polish Tiles", finish: "Polish, Carving" },
  { id: "prod-kajaria-grancia-silver", slug: "kajaria-grancia-silver", name: "Grancia Silver", cat: "Polish Tiles", finish: "Polish, Carving" },
  { id: "prod-kajaria-venchy-grey", slug: "kajaria-venchy-grey", name: "Venchy Grey", cat: "Polish Tiles", finish: "Polish, Swift Polish, Carving" },
  { id: "prod-kajaria-onyx-pearl", slug: "kajaria-onyx-pearl", name: "Onyx Pearl", cat: "Polish Tiles", finish: "Polish" },
  { id: "prod-kajaria-latino-grey", slug: "kajaria-latino-grey", name: "Latino Grey", cat: "Polish Tiles", finish: "Polish, Carving" },
  { id: "prod-kajaria-onyx-alfa", slug: "kajaria-onyx-alfa", name: "Onyx Alfa", cat: "Polish Tiles", finish: "Polish, Carving" },
  { id: "prod-kajaria-stream-taupe", slug: "kajaria-stream-taupe", name: "Stream Taupe", cat: "Polish Tiles", finish: "Polish, Carving" },
  { id: "prod-kajaria-calacatta-roma", slug: "kajaria-calacatta-roma", name: "Calacatta Roma", cat: "Polish Tiles", finish: "Polish, Carving" },
  { id: "prod-kajaria-stream-taupe-light", slug: "kajaria-stream-taupe-light", name: "Stream Taupe (Polish)", cat: "Polish Tiles", finish: "Polish" },
  { id: "prod-kajaria-micheal-pearl", slug: "kajaria-micheal-pearl", name: "Micheal Pearl", cat: "Polish Tiles", finish: "Polish, Swift Polish" },
  { id: "prod-kajaria-dubai-gold", slug: "kajaria-dubai-gold", name: "Dubai Gold", cat: "Polish Tiles", finish: "Polish" },
  { id: "prod-kajaria-hagget-grey", slug: "kajaria-hagget-grey", name: "Hagget Grey", cat: "Polish Tiles", finish: "Polish, Carving" },
  { id: "prod-kajaria-florence-crema", slug: "kajaria-florence-crema", name: "Florence Crema", cat: "Polish Tiles", finish: "Premium Polish" },
  { id: "prod-kajaria-florence-bianco", slug: "kajaria-florence-bianco", name: "Florence Bianco", cat: "Polish Tiles", finish: "Premium Polish" },
  { id: "prod-kajaria-florence-taupe", slug: "kajaria-florence-taupe", name: "Florence Taupe", cat: "Polish Tiles", finish: "Premium Polish" },
  { id: "prod-kajaria-zenith-bianco", slug: "kajaria-zenith-bianco", name: "Zenith Bianco", cat: "Polish Tiles", finish: "Premium Polish" },
  { id: "prod-kajaria-inferno-nero", slug: "kajaria-inferno-nero", name: "Inferno Nero", cat: "Polish Tiles", finish: "Premium Polish" },
  { id: "prod-kajaria-inferno-gris", slug: "kajaria-inferno-gris", name: "Inferno Gris", cat: "Polish Tiles", finish: "Premium Polish" },
  { id: "prod-kajaria-onyx-terquoise", slug: "kajaria-onyx-terquoise", name: "Onyx Terquoise", cat: "Polish Tiles", finish: "Premium Polish" },
  { id: "prod-kajaria-traverto-marfil", slug: "kajaria-traverto-marfil", name: "Traverto Marfil", cat: "Polish Tiles", finish: "Polish, Grit Matt" },

  // MATT TILES (8)
  { id: "prod-kajaria-lapis-taupe", slug: "kajaria-lapis-taupe", name: "Lapis Taupe", cat: "Matt Tiles", finish: "Matt, Polish, Carving" },
  { id: "prod-kajaria-latino-taupe", slug: "kajaria-latino-taupe", name: "Latino Taupe", cat: "Matt Tiles", finish: "Matt, Carving" },
  { id: "prod-kajaria-jasper-beige", slug: "kajaria-jasper-beige", name: "Jasper Beige", cat: "Matt Tiles", finish: "Matt, Polish" },
  { id: "prod-kajaria-michael-pearl-beyond", slug: "kajaria-michael-pearl-beyond", name: "Michael Pearl Beyond", cat: "Matt Tiles", finish: "Premium Matt" },
  { id: "prod-kajaria-dubai-gold-beyond", slug: "kajaria-dubai-gold-beyond", name: "Dubai Gold Beyond", cat: "Matt Tiles", finish: "Premium Matt" },
  { id: "prod-kajaria-dubai-gold-rib", slug: "kajaria-dubai-gold-rib", name: "Dubai Gold Rib", cat: "Matt Tiles", finish: "Premium Matt" },
  { id: "prod-kajaria-lisbon-grey", slug: "kajaria-lisbon-grey", name: "Lisbon Grey", cat: "Matt Tiles", finish: "Roto Matt" },
  { id: "prod-kajaria-zenith-bianco-quad", slug: "kajaria-zenith-bianco-quad", name: "Zenith Bianco Quad", cat: "Matt Tiles", finish: "Premium Matt" },

  // FLUTED TILES (6)
  { id: "prod-kajaria-cosmic-nero-fluted", slug: "kajaria-cosmic-nero-fluted", name: "Cosmic Nero Fluted", cat: "Fluted Tiles", finish: "Premium Matt", extra: "Features a fluted (3D grooved) surface profile." },
  { id: "prod-kajaria-giba-satuario-fluted", slug: "kajaria-giba-satuario-fluted", name: "Giba Satuario Fluted", cat: "Fluted Tiles", finish: "Premium Matt, GVT Premium Matt", extra: "Features a fluted (3D grooved) surface profile." },
  { id: "prod-kajaria-chillion-crema-fluted", slug: "kajaria-chillion-crema-fluted", name: "Chillion Crema Fluted", cat: "Fluted Tiles", finish: "Premium Matt", extra: "Features a fluted (3D grooved) surface profile." },
  { id: "prod-kajaria-grancia-silver-fluted", slug: "kajaria-grancia-silver-fluted", name: "Grancia Silver Fluted", cat: "Fluted Tiles", finish: "Premium Matt", extra: "Features a fluted (3D grooved) surface profile." },
  { id: "prod-kajaria-venchy-grey-fluted", slug: "kajaria-venchy-grey-fluted", name: "Venchy Grey Fluted", cat: "Fluted Tiles", finish: "Premium Matt", extra: "Features a fluted (3D grooved) surface profile." },
  { id: "prod-kajaria-lisbon-grey-fluted", slug: "kajaria-lisbon-grey-fluted", name: "Lisbon Grey Fluted", cat: "Fluted Tiles", finish: "Premium Matt", extra: "Features a fluted (3D grooved) surface profile." },

  // CARVING TILES (1)
  { id: "prod-kajaria-kashmir-snow", slug: "kajaria-kashmir-snow", name: "Kashmir Snow", cat: "Carving Tiles", finish: "Carving", extra: "Features a carved surface detail." },

  // STONE SERIES (1)
  { id: "prod-kajaria-traverto-marfil-stone", slug: "kajaria-traverto-marfil-stone", name: "Traverto Marfil Stone", cat: "Stone Series", finish: "Stone", extra: "Finished with a natural stone-effect surface." },

  // DÉCOR SERIES (2)
  { id: "prod-kajaria-linea-marfil", slug: "kajaria-linea-marfil", name: "Linea Marfil", cat: "Décor Series", finish: "Décor Series", extra: "Part of the Décor decorative series." },
  { id: "prod-kajaria-linea-grey", slug: "kajaria-linea-grey", name: "Linea Grey", cat: "Décor Series", finish: "Décor Series", extra: "Part of the Décor decorative series." },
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
  console.log(`Starting Kajaria GVT 600x1200 mm import (${PRODUCTS.length} products)...`);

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

  // Clear any existing Kajaria rows to prevent duplicates
  const { data: oldRows, error: findErr } = await supabase
    .from("products")
    .select("id")
    .or("brand_id.eq.brand-kajaria,company_name.ilike.%kajaria%");
  if (findErr) throw new Error(`Failed querying existing Kajaria rows: ${findErr.message}`);
  if (oldRows && oldRows.length > 0) {
    const oldIds = oldRows.map((r) => r.id);
    const { error: delErr } = await supabase.from("products").delete().in("id", oldIds);
    if (delErr) throw new Error(`Failed deleting old Kajaria rows: ${delErr.message}`);
    console.log(`Cleared ${oldIds.length} existing Kajaria rows from public.products.`);
  }

  // Ensure Brand + Tiles Division + Floor & Wall Tiles Subcategory exist
  const { error: brandErr } = await supabase.from("brands").upsert(
    { id: "brand-kajaria", slug: "kajaria", name: "Kajaria" },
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
      id: "sub-floor-wall-tiles",
      slug: "floor-wall-tiles",
      name: "Floor & Wall Tiles",
      parent_id: "cat-tiles",
      description: "Glazed Vitrified Tiles (GVT) 600x1200 mm for Wall & Floor Applications",
      backdrop_url: "",
      sort_order: 2,
    },
    { onConflict: "id" },
  );
  if (subErr) throw new Error(`Subcategory upsert failed: ${subErr.message}`);
  console.log("Brand, Tiles division, and Floor & Wall Tiles subcategory upserted.");

  const productRows = [];
  for (const p of PRODUCTS) {
    const { filePath, ext, contentType } = resolveLocalImage(p.slug);
    const fileBuffer = fs.readFileSync(filePath);
    const storagePath = `kajaria-gvt/${p.slug}.${ext}`;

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

    const desc =
      `Kajaria glazed vitrified tile (GVT) in the 600×1200 mm format, suitable for wall and floor applications. Offered in ${p.finish.toLowerCase()} finish(es).` +
      (p.extra ? ` ${p.extra}` : "");

    productRows.push({
      id: p.id,
      slug: p.slug,
      sku: `KAJ-600X1200-${p.slug.replace("kajaria-", "").toUpperCase()}`,
      company_name: "Kajaria",
      product_name: p.name,
      colour: p.name,
      division: "Tiles",
      main_category: "tiles",
      subcategory: "floor-wall-tiles",
      product_type: "Floor & Wall Tiles",
      category_id: "cat-tiles",
      subcategory_id: "sub-floor-wall-tiles",
      brand_id: "brand-kajaria",
      department: p.cat,
      finish: p.finish,
      subtitle: "Glazed Vitrified Tile (GVT) — Wall & Floor",
      description: desc,
      badge: p.cat.toUpperCase(),
      badge_tone: p.cat === "Fluted Tiles" || p.cat === "Décor Series" ? "premium" : "default",
      featured_border: false,
      quote_label: "Request Quote",
      search_keywords: `kajaria ${p.name} ${p.cat} ${p.finish} 600x1200 gvt glazed vitrified tile wall floor`.toLowerCase(),
      image_url: publicUrl,
      specs: {
        brand: "Kajaria",
        category: p.cat,
        size: "600×1200 mm",
        finish: p.finish,
        application: "Wall & Floor",
        body_type: "Glazed Vitrified Tile (GVT)",
      },
      visibility: "published",
    });
  }

  const { error: prodErr } = await supabase
    .from("products")
    .upsert(productRows, { onConflict: "id" });
  if (prodErr) throw new Error(`Products upsert failed: ${prodErr.message}`);
  console.log(`Upserted ${productRows.length} Kajaria GVT products into public.products.`);

  const { data: verifyRows, error: verErr } = await supabase
    .from("products")
    .select("id, product_name, image_url, visibility")
    .eq("brand_id", "brand-kajaria");
  if (verErr) throw new Error(`Verification query failed: ${verErr.message}`);

  console.log(`DB verification: found ${verifyRows.length} rows under brand-kajaria.`);
  if (verifyRows.length !== 43) {
    throw new Error(`Expected 43 DB rows, found ${verifyRows.length}`);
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
  console.log("ALL 43 KAJARIA GVT PRODUCTS IMPORTED AND VERIFIED SUCCESSFULLY.");
}

main().catch((err) => {
  console.error("Import failed:", err);
  process.exit(1);
});
