const U = (id, w=600) => `https://images.unsplash.com/${id}?w=${w}&h=${w}&fit=crop&q=80`;

export const CATEGORIES = [
  { id:'gold', name:'Gold', description:'Timeless 22K & 18K gold pieces', image:U('photo-1611591437281-460bfbe1220a') },
  { id:'diamond', name:'Diamond', description:'Brilliant cut diamonds for every occasion', image:U('photo-1605100804763-247f67b3557e') },
  { id:'earrings', name:'Earrings', description:'Statement earrings & subtle studs', image:U('photo-1535632066927-ab7c9ab60908') },
  { id:'rings', name:'Rings', description:'Elegant rings to celebrate milestones', image:U('photo-1603561591411-07134e71a2a9') },
  { id:'daily-wear', name:'Daily Wear', description:'Lightweight, everyday elegance', image:U('photo-1599643478518-a784e5dc4c8f') },
  { id:'wedding', name:'Wedding', description:'Bridal jewellery crafted for your special day', image:U('photo-1588444837495-c6cfeb53f32d') },
  { id:'gifting', name:'Gifting', description:'Perfect gifts to show you care', image:U('photo-1602751584552-8ba73aad10e1') },
];

export const PRODUCTS = [
  { id:'1', name:'Royal Solitaire Ring', price:245000, category:'rings', material:'Gold & Diamond', description:'A timeless solitaire ring featuring a brilliant-cut diamond set in 18K gold. Perfect for engagements or milestone celebrations.', image:U('photo-1605100804763-247f67b3557e'), featured:true },
  { id:'2', name:'Celestial Band', price:78000, category:'rings', material:'Platinum', description:'A sleek platinum band with micro-pavé diamonds that catch the light from every angle.', image:U('photo-1603561591411-07134e71a2a9'), featured:true },
  { id:'3', name:'Heritage Kundan Ring', price:52000, category:'rings', material:'Gold & Kundan', description:'Traditional Kundan craftsmanship reimagined in a contemporary ring design.', image:U('photo-1611591437281-460bfbe1220a') },
  { id:'ring-4', name:'Rose Gold Promise Ring', price:45000, category:'rings', material:'Rose Gold', description:'An elegant minimalist promise ring.', image:U('photo-1588444837495-c6cfeb53f32d') },
  { id:'ring-5', name:'Sapphire Halo Ring', price:180000, category:'rings', material:'Platinum & Sapphire', description:'A deep blue sapphire surrounded by a halo of brilliant diamonds.', image:U('photo-1543294001-f7cd5d7fb516') },
  { id:'4', name:'Ethereal Drop Necklace', price:185000, category:'diamond', material:'Gold & Diamond', description:'A stunning diamond drop pendant suspended from a delicate gold chain.', image:U('photo-1599643478518-a784e5dc4c8f'), featured:true },
  { id:'10', name:'Diamond Tennis Bracelet', price:320000, category:'diamond', material:'Platinum & Diamond', description:'An iconic tennis bracelet with a continuous line of brilliant diamonds set in platinum.', image:U('photo-1573408301185-9146fe634ad0'), featured:true },
  { id:'diamond-3', name:'Princess Cut Diamond Choker', price:450000, category:'diamond', material:'Platinum & Diamond', description:'Radiant princess cut diamonds meticulously set.', image:U('photo-1605100804763-247f67b3557e',800) },
  { id:'diamond-4', name:'Marquise Diamond Pendant', price:110000, category:'diamond', material:'Gold & Diamond', description:'A unique marquise diamond that stands out in any crowd.', image:U('photo-1535632066927-ab7c9ab60908',800) },
  { id:'5', name:'Pearl Cascade Necklace', price:125000, category:'gold', material:'Gold & Pearl', description:'Layers of lustrous South Sea pearls interspersed with gold accents.', image:U('photo-1611591437281-460bfbe1220a',800) },
  { id:'11', name:'Gold Cuff Bangle', price:68000, category:'gold', material:'Gold', description:'A bold 22K gold cuff bangle with intricate filigree work.', image:U('photo-1611591437281-460bfbe1220a',400), featured:true },
  { id:'gold-3', name:'Temple Jewellery Set', price:550000, category:'gold', material:'22K Gold', description:'Exquisite traditional temple jewellery set for grand occasions.', image:U('photo-1602751584552-8ba73aad10e1') },
  { id:'gold-4', name:'Antique Gold Chain', price:95000, category:'gold', material:'22K Gold', description:'A robust and intricately woven antique gold chain.', image:U('photo-1588444837495-c6cfeb53f32d',800) },
  { id:'7', name:'Diamond Stud Earrings', price:165000, category:'earrings', material:'Platinum & Diamond', description:'Classic diamond studs set in platinum. The epitome of understated luxury.', image:U('photo-1535632066927-ab7c9ab60908'), featured:true },
  { id:'8', name:'Chandelier Earrings', price:98000, category:'earrings', material:'Gold & Ruby', description:'Exquisite chandelier earrings featuring cascading rubies in an ornate gold setting.', image:U('photo-1588444837495-c6cfeb53f32d'), featured:true },
  { id:'9', name:'Jade Hoop Earrings', price:36000, category:'earrings', material:'Gold & Jade', description:'Modern hoops adorned with jade stones for a fresh, vibrant look.', image:U('photo-1630019852942-f89202989a59') },
  { id:'earrings-4', name:'Tear Drop Emeralds', price:145000, category:'earrings', material:'Gold & Emerald', description:'Stunning tear drop emerald earrings enclosed in diamonds.', image:U('photo-1535632066927-ab7c9ab60908',800) },
  { id:'earrings-5', name:'Polki Danglers', price:85000, category:'earrings', material:'Gold & Polki', description:'Traditional polki earrings.', image:U('photo-1603561591411-07134e71a2a9',800) },
  { id:'6', name:'Infinity Chain', price:42000, category:'daily-wear', material:'Silver', description:'A minimalist silver chain with an infinity pendant.', image:U('photo-1611652022419-a9419f74343d') },
  { id:'12', name:'Charm Bracelet', price:45000, category:'daily-wear', material:'Silver & Gold', description:'A delicate chain bracelet with customizable charms.', image:U('photo-1602751584552-8ba73aad10e1',800) },
  { id:'wedding-1', name:'Bridal Polki Set', price:850000, category:'wedding', material:'22K Gold & Polki', description:'A magnificent bridal set featuring intricate uncut diamonds (Polki) and emeralds.', image:U('photo-1599643478518-a784e5dc4c8f',800), featured:true },
  { id:'wedding-2', name:'Kundan Bridal Choker', price:420000, category:'wedding', material:'22K Gold & Kundan', description:'A heavy, traditional kundan choker perfect for the main wedding event.', image:U('photo-1611591437281-460bfbe1220a',800) },
  { id:'gifting-1', name:'Diamond Heart Pendant', price:25000, category:'gifting', material:'18K Rose Gold & Diamond', description:'A delicate heart pendant with pavé diamonds.', image:U('photo-1605100804763-247f67b3557e',800) },
  { id:'gifting-2', name:'Auspicious Gold Coin', price:65000, category:'gifting', material:'24K Pure Gold', description:'A traditionally minted 10g pure gold coin, ideal for festive gifting.', image:U('photo-1588444837495-c6cfeb53f32d',800) },
];

export const TESTIMONIALS = [
  { name:'Priya Sharma', text:'Ornate Jewellers made my engagement ring absolutely perfect. The craftsmanship is extraordinary and the team was so attentive to every detail.', location:'Kota' },
  { name:'Anita Desai', text:"I've been a loyal customer for years. Every piece I've purchased has become a cherished heirloom. Their quality is simply unmatched.", location:'Jaipur' },
  { name:'Rahul Mehta', text:"Found the perfect anniversary gift here. The consultation process was wonderful—they truly understand what timeless elegance means.", location:'Udaipur' },
  { name:'Sunita Kapoor', text:'The Pearl Cascade Necklace took my breath away. Ornate Jewellers is my go-to for every special occasion.', location:'Kota' },
];

export const NAV_ITEMS = [
  { name:'All Jewellery', path:'/collections' },
  { name:'Gold', path:'/collections?category=gold' },
  { name:'Diamond', path:'/collections?category=diamond' },
  { name:'Earrings', path:'/collections?category=earrings' },
  { name:'Rings', path:'/collections?category=rings' },
  { name:'Daily Wear', path:'/collections?category=daily-wear' },
  { name:'Collections', path:'/collections' },
  { name:'Wedding', path:'/collections?category=wedding' },
  { name:'Gifting', path:'/collections?category=gifting' },
  { name:'More', path:'/about' },
];

export const formatPrice = (v) => new Intl.NumberFormat('en-IN', { style:'currency', currency:'INR', maximumFractionDigits:0 }).format(v);

export const HERO_IMAGES = [
  U('photo-1611591437281-460bfbe1220a',2070),
  U('photo-1588444837495-c6cfeb53f32d',2070),
  U('photo-1605100804763-247f67b3557e',2070),
];
