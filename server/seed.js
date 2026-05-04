/**
 * Warrantify – Database Seed Script  (Clothing Brand)
 * Run with:  node seed.js   (from inside the /server directory)
 *
 * Creates:
 *  • 1 demo seller   →  seller@warrantify.com  /  Seller@1234
 *  • 16 clothing products: shoes, hoodies, bagpacks, tshirts
 *    (matching exactly the categories shown on the website home page)
 */

import mongoose from "mongoose";
import bcrypt from "bcrypt";
import dotenv from "dotenv";

dotenv.config();

// ─── inline model schemas ──────────────────────────────────────────────────────
const { Schema } = mongoose;

const sellerSchema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    image: { type: Buffer, default: "" },
    products: [{ type: mongoose.Schema.Types.ObjectId, ref: "Product" }],
    tokens: [{ token: { type: String, required: true } }],
  },
  { timestamps: true }
);

const productSchema = new Schema(
  {
    title: { type: String, required: true },
    price: { type: Number, required: true },
    brand: { type: String },
    category: { type: String, required: true },
    description: { type: String },
    image: { type: Buffer },
    hasWarranty: { type: Boolean, default: false },
    warrantyDurationInSeconds: { type: Number },
    sold: { type: Boolean, default: false },
    isReadyForSale: { type: Boolean, default: false },
    tokenId: { type: Number },
    orderedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "Seller" },
  },
  { timestamps: true }
);

const Seller = mongoose.model("Seller", sellerSchema);
const Product = mongoose.model("Product", productSchema);

// ─── seller credentials ────────────────────────────────────────────────────────
const SELLER = {
  name: "Warrantify Official Store",
  email: "seller@warrantify.com",
  password: "Seller@1234",
};

// ─── product catalogue ─────────────────────────────────────────────────────────
//  Categories used by the website: shoes | hoodies | bagpacks | tshirts
const PRODUCTS = [

  // ── SHOES (4) ─────────────────────────────────────────────────────────────
  {
    title: "Nike Air Max 270 React – Triple White",
    price: 12995,
    brand: "Nike",
    category: "shoes",
    hasWarranty: true,
    warrantyDurationInSeconds: 15552000, // 6 months
    description:
      "A fusion of Air Max 270 and React foam technology for all-day comfort. The large Air unit in the heel delivers a super-soft, bouncy cushioning experience. Lightweight mesh upper keeps your feet fresh on long wear days.",
  },
  {
    title: "Adidas Ultraboost 23 Running Shoes",
    price: 14999,
    brand: "Adidas",
    category: "shoes",
    hasWarranty: true,
    warrantyDurationInSeconds: 15552000,
    description:
      "Primeknit+ upper wraps your foot in adaptive comfort. Responsive Boost midsole returns energy with every stride. Linear Energy Push system guides your foot for a smooth, propulsive run.",
  },
  {
    title: "Puma Suede Classic XXI Sneakers – Navy Blue",
    price: 5999,
    brand: "Puma",
    category: "shoes",
    hasWarranty: false,
    description:
      "An icon since 1968 — the Puma Suede is a street-style staple. Suede upper with perforated Formstrip branding. Rubber outsole for durable grip on everyday urban terrain.",
  },
  {
    title: "Skechers D'Lites Sport Shoes – Grey",
    price: 3999,
    brand: "Skechers",
    category: "shoes",
    hasWarranty: false,
    description:
      "Chunky dad-sneaker silhouette with Memory Foam insole for cloud-like comfort. Breathable mesh and synthetic upper. Lace-up closure with pull tab for easy on/off.",
  },

  // ── HOODIES (4) ────────────────────────────────────────────────────────────
  {
    title: "The North Face Oversized Logo Fleece Hoodie – Black",
    price: 5499,
    brand: "The North Face",
    category: "hoodies",
    hasWarranty: false,
    description:
      "Premium 280 GSM fleece blend for warmth without bulk. Oversized kangaroo pocket, drawcord-adjustable hood, and ribbed cuffs. Signature embroidered box logo on chest.",
  },
  {
    title: "H&M Relaxed-Fit Pullover Hoodie – Olive Green",
    price: 1799,
    brand: "H&M",
    category: "hoodies",
    hasWarranty: false,
    description:
      "Soft cotton-blend pullover hoodie with a relaxed, dropped-shoulder fit. Jersey-lined hood, front kangaroo pocket, and ribbed hems. A wardrobe essential for casual days.",
  },
  {
    title: "Zara Essential Zip-Up Hoodie – Stone Grey",
    price: 3290,
    brand: "Zara",
    category: "hoodies",
    hasWarranty: false,
    description:
      "Minimalist zip-up hoodie in a medium-weight cotton blend. Two side pockets, metal zipper with logo puller, and a slim fit that pairs perfectly with jeans or joggers.",
  },
  {
    title: "Bewakoof Men's Graphic Print Hoodie – Off White",
    price: 1299,
    brand: "Bewakoof",
    category: "hoodies",
    hasWarranty: false,
    description:
      "Super-soft French terry fabric with a bold graphic print on the back. Adjustable drawstrings, ribbed waistband, and cuffs. Perfect for college or weekend hangs.",
  },

  // ── BAGPACKS (4) ───────────────────────────────────────────────────────────
  {
    title: "Wildcraft Granite 30 L Laptop Backpack – Blue",
    price: 2499,
    brand: "Wildcraft",
    category: "bagpacks",
    hasWarranty: true,
    warrantyDurationInSeconds: 31536000, // 1 year
    description:
      "30-litre capacity with a dedicated 15.6-inch laptop compartment. Multiple organiser pockets, padded back panel, and ergonomic shoulder straps. Water-resistant nylon fabric.",
  },
  {
    title: "American Tourister Fizz Backpack 46 cm – Charcoal",
    price: 2295,
    brand: "American Tourister",
    category: "bagpacks",
    hasWarranty: true,
    warrantyDurationInSeconds: 63072000, // 2 years
    description:
      "Polyester construction with a main compartment, front zip pocket, and side mesh water-bottle pocket. Padded adjustable straps and a trolley strap on the back for easy travel stacking.",
  },
  {
    title: "Nike Elemental Premium Backpack – Black/White",
    price: 3795,
    brand: "Nike",
    category: "bagpacks",
    hasWarranty: false,
    description:
      "Nike's clean, minimal everyday carry. Double zip main compartment, padded laptop sleeve, and the iconic Swoosh embossed on the front pocket. Comfortable mesh-padded back panel.",
  },
  {
    title: "Skybags Brat 19 L School Backpack – Red",
    price: 1199,
    brand: "Skybags",
    category: "bagpacks",
    hasWarranty: false,
    description:
      "Lightweight 19-litre bag with bright, durable fabric. Main compartment, front zip pocket, and two mesh side pockets. Padded adjustable shoulder straps for all-day comfort.",
  },

  // ── T-SHIRTS (4) ────────────────────────────────────────────────────────────
  {
    title: "Levis Classic Round-Neck T-Shirt – Pure White",
    price: 999,
    brand: "Levis",
    category: "tshirts",
    hasWarranty: false,
    description:
      "100% ring-spun cotton for a premium soft feel. Regular fit crew neck with Levis tab on the left hem. A timeless essential that pairs with absolutely everything.",
  },
  {
    title: "Roadster Men Oversized Drop-Shoulder Tee – Washed Black",
    price: 799,
    brand: "Roadster",
    category: "tshirts",
    hasWarranty: false,
    description:
      "Trendy acid-washed finish with a relaxed drop-shoulder silhouette. 220 GSM bio-washed cotton for a lived-in texture and fade-resistant colour. Great for streetwear layering.",
  },
  {
    title: "Tommy Hilfiger Slim Fit Polo T-Shirt – Navy",
    price: 2299,
    brand: "Tommy Hilfiger",
    category: "tshirts",
    hasWarranty: false,
    description:
      "Classic piqué polo with the iconic Tommy flag embroidery on the chest. Slim-fit silhouette, ribbed collar and cuffs, and a two-button placket. Smart-casual perfection.",
  },
  {
    title: "Bewakoof Future Neck Round T-Shirt – Graphic Print",
    price: 549,
    brand: "Bewakoof",
    category: "tshirts",
    hasWarranty: false,
    description:
      "Trendy oversized graphic-print tee in 100% bio-washed cotton. Dropped shoulders and a relaxed boxy fit for effortless cool. Available in multiple fun prints.",
  },
];

// ─── main ────────────────────────────────────────────────────────────────────

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      useUnifiedTopology: true,
      useNewUrlParser: true,
    });
    console.log("✅  MongoDB connected:", mongoose.connection.host);

    // ── 1. Remove ALL old products and the old seller (clean slate) ───────────
    console.log("\n🗑️   Clearing old seed data...");
    const oldSeller = await Seller.findOne({ email: SELLER.email });
    if (oldSeller) {
      await Product.deleteMany({ createdBy: oldSeller._id });
      await Seller.deleteOne({ _id: oldSeller._id });
      console.log("   Old seller + electronics products removed.");
    }

    // ── 2. Create fresh seller ────────────────────────────────────────────────
    const hashedPassword = await bcrypt.hash(SELLER.password, 9);
    const seller = new Seller({
      name: SELLER.name,
      email: SELLER.email,
      password: hashedPassword,
      tokens: [],
    });
    await seller.save({ validateBeforeSave: false });
    console.log(`\n🧑‍💼  Seller created: ${SELLER.email}  /  ${SELLER.password}`);

    // ── 3. Insert clothing products ───────────────────────────────────────────
    console.log("\n📦  Inserting products...");
    for (const p of PRODUCTS) {
      const product = new Product({
        ...p,
        sold: false,
        isReadyForSale: false,
        createdBy: seller._id,
      });
      const saved = await product.save();
      seller.products.push(saved._id);
      console.log(
        `   ✅  [${p.category.toUpperCase()}]  ${p.title} — ₹${p.price.toLocaleString("en-IN")}`
      );
    }

    await seller.save({ validateBeforeSave: false });

    console.log(`\n🎉  Seeding complete!`);
    console.log(`   Products inserted : ${PRODUCTS.length}`);
    console.log(`\n   Seller login credentials:`);
    console.log(`   Email    : ${SELLER.email}`);
    console.log(`   Password : ${SELLER.password}`);
  } catch (err) {
    console.error("❌  Seed failed:", err);
  } finally {
    await mongoose.disconnect();
    console.log("\n🔌  Disconnected from MongoDB.");
  }
}

seed();
