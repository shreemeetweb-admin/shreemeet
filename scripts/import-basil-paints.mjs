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

const IMAGE_DIR = path.resolve(process.cwd(), "public/images/basil-paints");

const SUBCATEGORIES = [
  {
    id: "sub-interior-emulsion",
    slug: "interior-emulsion",
    name: "Interior Emulsion",
    parent_id: "cat-paints-emulsions",
    description: "Luxury & Acrylic Interior Wall Emulsions",
    backdrop_url: "",
    sort_order: 2,
  },
  {
    id: "sub-exterior-emulsion",
    slug: "exterior-emulsion",
    name: "Exterior Emulsion",
    parent_id: "cat-paints-emulsions",
    description: "Weatherproof & PU-Fortified Exterior Wall Emulsions",
    backdrop_url: "",
    sort_order: 3,
  },
  {
    id: "sub-primer",
    slug: "primer",
    name: "Primer",
    parent_id: "cat-paints-emulsions",
    description: "PU & Water-Based Interior & Exterior Primers",
    backdrop_url: "",
    sort_order: 4,
  },
  {
    id: "sub-distemper",
    slug: "distemper",
    name: "Distemper",
    parent_id: "cat-paints-emulsions",
    description: "Acrylic & Economy Interior Distempers",
    backdrop_url: "",
    sort_order: 5,
  },
  {
    id: "sub-waterproofing",
    slug: "waterproofing",
    name: "Waterproofing",
    parent_id: "cat-paints-emulsions",
    description: "Terrace, Roof & Exterior Waterproofing Solutions",
    backdrop_url: "",
    sort_order: 6,
  },
  {
    id: "sub-putty",
    slug: "putty",
    name: "Putty",
    parent_id: "cat-paints-emulsions",
    description: "Cement-Based, Rustic Texture & Acrylic Wall Putty",
    backdrop_url: "",
    sort_order: 7,
  },
];

const PRODUCTS = [
  // Distemper (2)
  {
    id: "prod-basil-santoor",
    slug: "basil-paints-santoor",
    sku: "BASIL-DT-SANTOOR",
    product_name: "Santoor",
    subtitle: "Acrylic Distemper",
    subcategory: "distemper",
    subcategory_id: "sub-distemper",
    product_type: "Distemper",
    finish: "Acrylic Matte",
    description: "Acrylic distemper from Basil's Distemper range, supplied in a bucket with a yellow-green and red pack design.",
    badge: "DISTEMPER",
    badge_tone: "default",
    specs_extra: {},
  },
  {
    id: "prod-basil-super-star",
    slug: "basil-paints-super-star",
    sku: "BASIL-DT-SUPER-STAR",
    product_name: "Super Star",
    subtitle: "Distemper",
    subcategory: "distemper",
    subcategory_id: "sub-distemper",
    product_type: "Distemper",
    finish: "Acrylic Matte",
    description: "Distemper (pack marked Super Star Acrylic Distemper) from Basil's Distemper range, with a yellow star-themed pack design.",
    badge: "DISTEMPER",
    badge_tone: "default",
    specs_extra: { dpl: "Rs 682 @ 20 kg" },
  },

  // Interior Emulsion (6)
  {
    id: "prod-basil-awesome-shine",
    slug: "basil-paints-awesome-shine",
    sku: "BASIL-IE-AWESOME-SHINE",
    product_name: "Awesome Shine",
    subtitle: "Luxury Emulsion",
    subcategory: "interior-emulsion",
    subcategory_id: "sub-interior-emulsion",
    product_type: "Interior Emulsion",
    finish: "High Sheen",
    description: "Luxury interior emulsion in the Awesome series, in the green-pack Shine variant.",
    badge: "LUXURY",
    badge_tone: "premium",
    specs_extra: { series: "Awesome" },
  },
  {
    id: "prod-basil-awesome-matte",
    slug: "basil-paints-awesome-matte",
    sku: "BASIL-IE-AWESOME-MATTE",
    product_name: "Awesome Matte",
    subtitle: "Luxury Emulsion",
    subcategory: "interior-emulsion",
    subcategory_id: "sub-interior-emulsion",
    product_type: "Interior Emulsion",
    finish: "Smooth Matte",
    description: "Luxury interior emulsion in the Awesome series, in the blue-pack Matte variant.",
    badge: "LUXURY",
    badge_tone: "premium",
    specs_extra: { series: "Awesome" },
  },
  {
    id: "prod-basil-awesome",
    slug: "basil-paints-awesome",
    sku: "BASIL-IE-AWESOME",
    product_name: "Awesome",
    subtitle: "Luxury Emulsion",
    subcategory: "interior-emulsion",
    subcategory_id: "sub-interior-emulsion",
    product_type: "Interior Emulsion",
    finish: "Luxury Finish",
    description: "Luxury interior emulsion in the Awesome series, in the pink-pack standard variant.",
    badge: "LUXURY",
    badge_tone: "premium",
    specs_extra: { series: "Awesome" },
  },
  {
    id: "prod-basil-super-smart",
    slug: "basil-paints-super-smart",
    sku: "BASIL-IE-SUPER-SMART",
    product_name: "Super Smart",
    subtitle: "Emulsion",
    subcategory: "interior-emulsion",
    subcategory_id: "sub-interior-emulsion",
    product_type: "Interior Emulsion",
    finish: "Smooth Sheen",
    description: "Premium interior emulsion in Basil's Exquisite range, with a purple pack.",
    badge: "EXQUISITE",
    badge_tone: "premium",
    specs_extra: { range: "Exquisite", dpl: "Rs 2,495 @ 20 L", pack_label: "Exquisite Super Smart Premium Interior Emulsion" },
  },
  {
    id: "prod-basil-super",
    slug: "basil-paints-super",
    sku: "BASIL-IE-SUPER",
    product_name: "Super",
    subtitle: "Acrylic Emulsion",
    subcategory: "interior-emulsion",
    subcategory_id: "sub-interior-emulsion",
    product_type: "Interior Emulsion",
    finish: "Acrylic Smooth",
    description: "Acrylic interior emulsion (pack marked Super Acrylic Emulsion) with a teal and green roller design.",
    badge: "INTERIOR",
    badge_tone: "default",
    specs_extra: {},
  },
  {
    id: "prod-basil-pride",
    slug: "basil-paints-pride",
    sku: "BASIL-IE-PRIDE",
    product_name: "Pride",
    subtitle: "Acrylic Emulsion",
    subcategory: "interior-emulsion",
    subcategory_id: "sub-interior-emulsion",
    product_type: "Interior Emulsion",
    finish: "Acrylic Matte",
    description: "Acrylic interior emulsion in Basil's Exquisite range, with a red-pink pack.",
    badge: "EXQUISITE",
    badge_tone: "default",
    specs_extra: { range: "Exquisite", pack_label: "Exquisite Pride Interior Emulsion" },
  },

  // Exterior Emulsion (7)
  {
    id: "prod-basil-sp-exterior-emulsion",
    slug: "basil-paints-sp-exterior-emulsion",
    sku: "BASIL-EE-SP",
    product_name: "S&P (Smart & Protect)",
    subtitle: "Water Based PU Emulsion",
    subcategory: "exterior-emulsion",
    subcategory_id: "sub-exterior-emulsion",
    product_type: "Exterior Emulsion",
    finish: "PU Weatherproof",
    description: "Water-based polyurethane (PU) exterior emulsion branded Smart and Protect, with a light grey-pink pack.",
    badge: "PU SHIELD",
    badge_tone: "premium",
    specs_extra: {},
  },
  {
    id: "prod-basil-eco",
    slug: "basil-paints-eco",
    sku: "BASIL-EE-ECO",
    product_name: "Eco",
    subtitle: "Acrylic Emulsion High Sheen",
    subcategory: "exterior-emulsion",
    subcategory_id: "sub-exterior-emulsion",
    product_type: "Exterior Emulsion",
    finish: "High Sheen",
    description: "High-sheen acrylic emulsion in Basil's Exquisite range, with a dark brown and gold pack.",
    badge: "HIGH SHEEN",
    badge_tone: "premium",
    specs_extra: { range: "Exquisite", pack_label: "Exquisite Eco High Sheen Emulsion, Exterior & Interior" },
  },
  {
    id: "prod-basil-topper",
    slug: "basil-paints-topper",
    sku: "BASIL-EE-TOPPER",
    product_name: "Topper",
    subtitle: "Weatherproof Exterior Emulsion",
    subcategory: "exterior-emulsion",
    subcategory_id: "sub-exterior-emulsion",
    product_type: "Exterior Emulsion",
    finish: "Weatherproof",
    description: "Weatherproof exterior emulsion in Basil's Exquisite range, with a black and navy pack.",
    badge: "EXQUISITE",
    badge_tone: "premium",
    specs_extra: { range: "Exquisite", pack_label: "Exquisite Topper Luxury Emulsion, Exterior & Interior" },
  },
  {
    id: "prod-basil-vpearl",
    slug: "basil-paints-vpearl",
    sku: "BASIL-EE-VPEARL",
    product_name: "VPearl",
    subtitle: "Weatherproof Exterior Emulsion",
    subcategory: "exterior-emulsion",
    subcategory_id: "sub-exterior-emulsion",
    product_type: "Exterior Emulsion",
    finish: "Pearl Sheen",
    description: "Weatherproof exterior emulsion in Basil's Exquisite range, with an orange pack.",
    badge: "EXTERIOR",
    badge_tone: "default",
    specs_extra: { range: "Exquisite", pack_label: "Exquisite V-Pearl Exterior Emulsion" },
  },
  {
    id: "prod-basil-vsmart",
    slug: "basil-paints-vsmart",
    sku: "BASIL-EE-VSMART",
    product_name: "VSmart",
    subtitle: "Exterior Emulsion",
    subcategory: "exterior-emulsion",
    subcategory_id: "sub-exterior-emulsion",
    product_type: "Exterior Emulsion",
    finish: "Smooth Exterior",
    description: "Exterior emulsion (pack marked V Smart Exterior Emulsion) with a pink pack and green accent.",
    badge: "EXTERIOR",
    badge_tone: "default",
    specs_extra: {},
  },
  {
    id: "prod-basil-vshine",
    slug: "basil-paints-vshine",
    sku: "BASIL-EE-VSHINE",
    product_name: "VShine",
    subtitle: "Exterior Emulsion",
    subcategory: "exterior-emulsion",
    subcategory_id: "sub-exterior-emulsion",
    product_type: "Exterior Emulsion",
    finish: "Sheen",
    description: "Exterior emulsion (pack marked V Shine Exterior Emulsion) with an orange pack and green accent.",
    badge: "EXTERIOR",
    badge_tone: "default",
    specs_extra: {},
  },
  {
    id: "prod-basil-power",
    slug: "basil-paints-power",
    sku: "BASIL-EE-POWER",
    product_name: "Power",
    subtitle: "Exterior Emulsion",
    subcategory: "exterior-emulsion",
    subcategory_id: "sub-exterior-emulsion",
    product_type: "Exterior Emulsion",
    finish: "Matte Exterior",
    description: "Exterior emulsion in Basil's Exquisite range, with a blue and yellow pack.",
    badge: "EXQUISITE",
    badge_tone: "default",
    specs_extra: { range: "Exquisite", pack_label: "Exquisite Power Exterior Emulsion" },
  },

  // Primer (7)
  {
    id: "prod-basil-sp-primer",
    slug: "basil-paints-sp-primer",
    sku: "BASIL-PR-SP",
    product_name: "S&P (Primer)",
    subtitle: "PU Based Exterior & Interior Primer",
    subcategory: "primer",
    subcategory_id: "sub-primer",
    product_type: "Primer",
    finish: "PU Basecoat",
    description: "Polyurethane-based primer for both exterior and interior surfaces, with a pink-red pack.",
    badge: "PU PRIMER",
    badge_tone: "premium",
    specs_extra: {},
  },
  {
    id: "prod-basil-super-xt",
    slug: "basil-paints-super-xt",
    sku: "BASIL-PR-SUPER-XT",
    product_name: "Super-XT",
    subtitle: "Exterior Water Based Primer",
    subcategory: "primer",
    subcategory_id: "sub-primer",
    product_type: "Primer",
    finish: "Matte Basecoat",
    description: "Water-based primer for exterior surfaces, with an orange and blue pack.",
    badge: "PRIMER",
    badge_tone: "default",
    specs_extra: {},
  },
  {
    id: "prod-basil-true-bond",
    slug: "basil-paints-true-bond",
    sku: "BASIL-PR-TRUE-BOND",
    product_name: "True Bond",
    subtitle: "Exterior & Interior Water Based Primer",
    subcategory: "primer",
    subcategory_id: "sub-primer",
    product_type: "Primer",
    finish: "Matte Basecoat",
    description: "Water-based primer for exterior and interior use, with a dark red pack.",
    badge: "EXQUISITE",
    badge_tone: "default",
    specs_extra: { range: "Exquisite", dpl: "Rs 1,454 @ 20 L", pack_label: "Exquisite Truebond Premium Water Based Primer" },
  },
  {
    id: "prod-basil-u-coat",
    slug: "basil-paints-u-coat",
    sku: "BASIL-PR-U-COAT",
    product_name: "U-Coat",
    subtitle: "Exterior & Interior Water Based Primer",
    subcategory: "primer",
    subcategory_id: "sub-primer",
    product_type: "Primer",
    finish: "Matte Basecoat",
    description: "Water-based primer for exterior and interior use, with an orange pack.",
    badge: "EXQUISITE",
    badge_tone: "default",
    specs_extra: { range: "Exquisite", pack_label: "Exquisite U-Coat Water Based Primer" },
  },
  {
    id: "prod-basil-golden",
    slug: "basil-paints-golden",
    sku: "BASIL-PR-GOLDEN",
    product_name: "Golden",
    subtitle: "Exterior & Interior Water Based Primer",
    subcategory: "primer",
    subcategory_id: "sub-primer",
    product_type: "Primer",
    finish: "Matte Basecoat",
    description: "Water-based primer for exterior and interior use, with a white and teal pack with gold stripes.",
    badge: "PRIMER",
    badge_tone: "default",
    specs_extra: {},
  },
  {
    id: "prod-basil-plus",
    slug: "basil-paints-plus",
    sku: "BASIL-PR-PLUS",
    product_name: "Plus",
    subtitle: "Water Based Primer",
    subcategory: "primer",
    subcategory_id: "sub-primer",
    product_type: "Primer",
    finish: "Matte Basecoat",
    description: "Water-based primer in Basil's Exquisite range, with a green pack.",
    badge: "EXQUISITE",
    badge_tone: "default",
    specs_extra: { range: "Exquisite", dpl: "Rs 965 @ 20 L", pack_label: "Exquisite Plus Water Based Primer" },
  },
  {
    id: "prod-basil-star",
    slug: "basil-paints-star",
    sku: "BASIL-PR-STAR",
    product_name: "Star",
    subtitle: "Primer",
    subcategory: "primer",
    subcategory_id: "sub-primer",
    product_type: "Primer",
    finish: "Matte Basecoat",
    description: "Primer for exterior and interior surfaces, with a red, white and navy pack.",
    badge: "PRIMER",
    badge_tone: "default",
    specs_extra: { pack_label: "Star Exterior & Interior Primer" },
  },

  // Waterproofing (1)
  {
    id: "prod-basil-damp-protect",
    slug: "basil-paints-damp-protect",
    sku: "BASIL-WP-DAMP-PROTECT",
    product_name: "Damp Protect",
    subtitle: "Waterproofing Solution",
    subcategory: "waterproofing",
    subcategory_id: "sub-waterproofing",
    product_type: "Waterproofing",
    finish: "Elastomeric Membrane",
    description: "Waterproofing solution for damp protection, with a teal pack.",
    badge: "WATERPROOF",
    badge_tone: "premium",
    specs_extra: { range: "Exquisite", pack_label: "Exquisite Damp Protect" },
  },

  // Putty (3)
  {
    id: "prod-basil-ultra",
    slug: "basil-paints-ultra",
    sku: "BASIL-PT-ULTRA",
    product_name: "Ultra",
    subtitle: "Exterior & Interior Cement Based Putty",
    subcategory: "putty",
    subcategory_id: "sub-putty",
    product_type: "Putty",
    finish: "Ultra Smooth",
    description: "Cement-based wall putty for exterior and interior walls, in a teal and white bag.",
    badge: "PUTTY",
    badge_tone: "default",
    specs_extra: { packaging: "Bag" },
  },
  {
    id: "prod-basil-anvi",
    slug: "basil-paints-anvi",
    sku: "BASIL-PT-ANVI",
    product_name: "Anvi",
    subtitle: "Rustic Texture Putty",
    subcategory: "putty",
    subcategory_id: "sub-putty",
    product_type: "Putty",
    finish: "Rustic Texture",
    description: "Rustic-texture putty in a white bag with a red and blue pattern.",
    badge: "TEXTURE",
    badge_tone: "premium",
    specs_extra: { packaging: "Bag" },
  },
  {
    id: "prod-basil-polymer-putty",
    slug: "basil-paints-polymer-putty",
    sku: "BASIL-PT-POLYMER",
    product_name: "Polymer Putty",
    subtitle: "Polymer Putty",
    subcategory: "putty",
    subcategory_id: "sub-putty",
    product_type: "Putty",
    finish: "Silky Smooth",
    description: "Polymer putty in Basil's Exquisite range, with a dark green bucket.",
    badge: "EXQUISITE",
    badge_tone: "default",
    specs_extra: { range: "Exquisite", pack_label: "Exquisite Polymer Putty" },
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
  console.log(`Starting clean Basil Paints import (${PRODUCTS.length} products)...`);

  // 1. Check storage quota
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

  // 2. Clear ALL existing Basil Paints product rows (prevent any duplicates from earlier imports/PDF uploads)
  const { data: oldBasilRows, error: findErr } = await supabase
    .from("products")
    .select("id")
    .or("brand_id.eq.brand-basil-paints,company_name.ilike.%basil%");
  if (findErr) throw new Error(`Failed querying existing Basil rows: ${findErr.message}`);

  if (oldBasilRows && oldBasilRows.length > 0) {
    const oldIds = oldBasilRows.map((r) => r.id);
    const { error: delErr } = await supabase.from("products").delete().in("id", oldIds);
    if (delErr) throw new Error(`Failed deleting old Basil rows: ${delErr.message}`);
    console.log(`Cleared ${oldIds.length} existing Basil Paints product rows from public.products.`);
  }

  // Clear ALL existing files in storage basil-paints/ folder
  const { data: existingFiles } = await supabase.storage.from(BUCKET).list("basil-paints", { limit: 500 });
  const toRemove = (existingFiles ?? []).filter((f) => f.id !== null).map((f) => `basil-paints/${f.name}`);
  if (toRemove.length > 0) {
    await supabase.storage.from(BUCKET).remove(toRemove);
    console.log(`Cleared ${toRemove.length} old files from storage basil-paints/.`);
  }

  // 3. Ensure Brand + Division + 6 Subcategories exist
  const { error: brandErr } = await supabase.from("brands").upsert(
    { id: "brand-basil-paints", slug: "basil-paints", name: "Basil Paints" },
    { onConflict: "id" },
  );
  if (brandErr) throw new Error(`Brand upsert failed: ${brandErr.message}`);

  const { error: divErr } = await supabase.from("categories").upsert(
    {
      id: "cat-paints-emulsions",
      slug: "paints-emulsions",
      name: "Paints & Emulsions",
      parent_id: null,
      description: "Architectural Interior & Exterior Emulsions, Primers, Textures & Protective Coatings",
      backdrop_url: "/images/covers/accessories-cover.jpg",
      sort_order: 5,
    },
    { onConflict: "id" },
  );
  if (divErr) throw new Error(`Division upsert failed: ${divErr.message}`);

  const { error: subErr } = await supabase
    .from("categories")
    .upsert(SUBCATEGORIES, { onConflict: "id" });
  if (subErr) throw new Error(`Subcategories upsert failed: ${subErr.message}`);
  console.log("Brand, division, and 6 subcategories upserted.");

  // 4. Upload 26 images and insert 26 fresh products
  const productRows = [];
  for (const p of PRODUCTS) {
    const { filePath, ext, contentType } = resolveLocalImage(p.slug);
    const fileBuffer = fs.readFileSync(filePath);
    const storagePath = `basil-paints/${p.slug}.${ext}`;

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
      company_name: "Basil Paints",
      product_name: p.product_name,
      colour: "Tintable / Multi-Shade",
      division: "Paints & Emulsions",
      main_category: "paints-emulsions",
      subcategory: p.subcategory,
      product_type: p.product_type,
      category_id: "cat-paints-emulsions",
      subcategory_id: p.subcategory_id,
      brand_id: "brand-basil-paints",
      department: p.product_type,
      finish: p.finish,
      subtitle: p.subtitle,
      description: p.description,
      badge: p.badge,
      badge_tone: p.badge_tone,
      featured_border: false,
      quote_label: "Request Quote",
      search_keywords: `basil paints ${p.product_name} ${p.subtitle} ${p.product_type} ${p.finish} paints emulsions`.toLowerCase(),
      image_url: publicUrl,
      specs: {
        brand: "Basil Paints",
        category: p.product_type,
        variant: p.subtitle,
        finish: p.finish,
        ...p.specs_extra,
      },
      visibility: "published",
    });
  }

  const { error: prodErr } = await supabase
    .from("products")
    .upsert(productRows, { onConflict: "id" });
  if (prodErr) throw new Error(`Products upsert failed: ${prodErr.message}`);
  console.log(`Inserted ${productRows.length} fresh Basil Paints products into public.products.`);

  // 5. Verify zero duplicates and 26/26 HTTP 200 URLs
  const { data: verifyRows, error: verErr } = await supabase
    .from("products")
    .select("id, product_name, subcategory, image_url, visibility")
    .or("brand_id.eq.brand-basil-paints,company_name.ilike.%basil%");
  if (verErr) throw new Error(`Verification query failed: ${verErr.message}`);

  console.log(`DB verification: found exactly ${verifyRows.length} total Basil rows.`);
  if (verifyRows.length !== 26) {
    throw new Error(`Expected exactly 26 Basil rows, found ${verifyRows.length}`);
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
  console.log("ALL 26 BASIL PAINTS PRODUCTS CLEANED, IMPORTED, AND VERIFIED.");
}

main().catch((err) => {
  console.error("Import failed:", err);
  process.exit(1);
});
