const image = (id, w = 700, h = 900) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&h=${h}&q=86`

const productsData = [
  { id: 'p1', name: 'Ivory Tailored Blazer', category: 'clothing', subcategory: 'Blazers', audiences: ['Women', 'Men'], tryOnType: 'upper-body', price: 'PKR 248', image: image('photo-1591047139829-d91aecb6caea') },
  { id: 'p2', name: 'Midnight Silk Shirt', category: 'clothing', subcategory: 'Shirts', audiences: ['Men', 'Women'], tryOnType: 'upper-body', price: 'PKR 186', image: image('photo-1603252109303-2751441dd157') },
  { id: 'p3', name: 'Sculpted Wool Coat', category: 'clothing', subcategory: 'Coats', audiences: ['Women', 'Men', 'Teenagers'], tryOnType: 'outerwear', price: 'PKR 420', image: image('photo-1544022613-e87ca75a784a') },
  { id: 'p4', name: 'Sage Knit Sweater', category: 'clothing', subcategory: 'Sweaters', audiences: ['Women', 'Men', 'Senior men', 'Senior women'], tryOnType: 'upper-body', price: 'PKR 164', image: image('photo-1576566588028-4147f3842f27') },
  { id: 'p5', name: 'Monochrome Pleated Dress', category: 'clothing', subcategory: 'Dresses', audiences: ['Women', 'Teenagers'], tryOnType: 'full-body', price: 'PKR 295', image: image('photo-1595777457583-95e059d581b8') },
  { id: 'p6', name: 'Embroidered Kurta', category: 'clothing', subcategory: 'Traditional clothing', audiences: ['Men', 'Women', 'Teenagers'], tryOnType: 'upper-body', price: 'PKR 210', image: image('photo-1741847639057-b51a25d42892') },
  { id: 'p7', name: 'Classic Denim', category: 'clothing', subcategory: 'Jeans', audiences: ['Men', 'Women', 'Teenagers'], tryOnType: 'lower-body', price: 'PKR 138', image: image('photo-1542272604-787c3835535d') },
  { id: 'p8', name: 'Black Tailored Trousers', category: 'clothing', subcategory: 'Trousers', audiences: ['Men', 'Women'], tryOnType: 'lower-body', price: 'PKR 192', image: image('photo-1506629082955-511b1aa562c8') },
  { id: 'p9', name: 'Crimson Evening Gown', category: 'clothing', subcategory: 'Gowns', audiences: ['Women'], tryOnType: 'full-body', price: 'PKR 510', image: image('photo-1566174053879-31528523f8ae') },
  { id: 'p10', name: 'Sports Studio Set', category: 'clothing', subcategory: 'Sportswear', audiences: ['Men', 'Women', 'Teenagers'], tryOnType: 'full-body', price: 'PKR 156', image: image('photo-1506629082955-511b1aa562c8') },
  { id: 'p11', name: 'Soft Ribbed Headband', category: 'headwear', subcategory: 'Headbands', audiences: ['Women', 'Girls', 'Teenagers'], tryOnType: 'head-accessory', price: 'PKR 42', image: image('photo-1529139574466-a303027c1d8b') },
  { id: 'p12', name: 'Stone Wool Beanie', category: 'headwear', subcategory: 'Beanies', audiences: ['Men', 'Women', 'Boys', 'Girls'], tryOnType: 'head-accessory', price: 'PKR 58', image: image('photo-1576871337622-98d48d1cf531') },
  { id: 'p13', name: 'Almond Acetate Sunglasses', category: 'headwear', subcategory: 'Sunglasses', audiences: ['Men', 'Women', 'Teenagers'], tryOnType: 'head-accessory', price: 'PKR 175', image: image('photo-1511499767150-a48a237f0083') },
  { id: 'p14', name: 'Silk Square Scarf', category: 'headwear', subcategory: 'Scarves', audiences: ['Women', 'Men', 'Senior women'], tryOnType: 'head-accessory', price: 'PKR 96', image: image('photo-1584030373081-f37b7bb4fa8e') },
  { id: 'p15', name: 'Sculptural Gold Hoops', category: 'jewelry', subcategory: 'Earrings', audiences: ['Women', 'Men', 'Teenagers'], tryOnType: 'jewelry', price: 'PKR 220', image: image('photo-1535632066927-ab7c9ab60908') },
  { id: 'p16', name: 'Fine Chain Necklace', category: 'jewelry', subcategory: 'Necklaces', audiences: ['Women', 'Men'], tryOnType: 'jewelry', price: 'PKR 180', image: image('photo-1599643478518-a784e5dc4c8f') },
  { id: 'p17', name: 'Signature Timepiece', category: 'jewelry', subcategory: 'Watches', audiences: ['Men', 'Women', 'Senior men', 'Senior women'], tryOnType: 'jewelry', price: 'PKR 340', image: image('photo-1524805444758-089113d48a6d') },
  { id: 'p18', name: 'Leather Cuff Bracelet', category: 'jewelry', subcategory: 'Bracelets', audiences: ['Men', 'Women'], tryOnType: 'jewelry', price: 'PKR 125', image: image('photo-1611591437281-460bfbe1220a') },
  { id: 'p19', name: 'Textured Cashmere Cape', category: 'outerwear', subcategory: 'Capes', audiences: ['Women', 'Men', 'Senior women'], tryOnType: 'outerwear', price: 'PKR 360', image: image('photo-1539533018447-63fcce2678e3') },
  { id: 'p20', name: 'Printed Silk Stole', category: 'outerwear', subcategory: 'Stoles', audiences: ['Women', 'Men', 'Senior women'], tryOnType: 'outerwear', price: 'PKR 145', image: image('photo-1601924994987-69e26d50dc26') },
  { id: 'p21', name: 'Minimal Leather Trainers', category: 'footwear', subcategory: 'Sneakers', audiences: ['Men', 'Women', 'Teenagers'], tryOnType: 'footwear', price: 'PKR 210', image: image('photo-1549298916-b41d501d3772') },
  { id: 'p22', name: 'Polished Oxford', category: 'footwear', subcategory: 'Formal shoes', audiences: ['Men', 'Senior men'], tryOnType: 'footwear', price: 'PKR 280', image: image('photo-1614252369475-531eba835eb1') },
  { id: 'p23', name: 'Structured Day Bag', category: 'bags', subcategory: 'Handbags', audiences: ['Women', 'Men'], tryOnType: 'bag', price: 'PKR 390', image: image('photo-1584917865442-de89df76afd3') },
  { id: 'p24', name: 'Travel Canvas Backpack', category: 'bags', subcategory: 'Backpacks', audiences: ['Men', 'Women', 'Boys', 'Girls', 'Teenagers'], tryOnType: 'bag', price: 'PKR 235', image: image('photo-1553062407-98eeb64c6a62') },
]

export const products = productsData.map((product) => ({
  ...product,
  audiences: [...new Set([...product.audiences, 'Gender-neutral'])],
  targetRegion: {
    'upper-body': 'Upper body',
    'lower-body': 'Lower body',
    'full-body': 'Full body',
    outerwear: 'Full body',
    'head-accessory': 'Head',
    jewelry: 'Neck or wrist',
    footwear: 'Feet',
    bag: 'Hands',
  }[product.tryOnType] || 'Wearable',
  tryOnSupported: product.category === 'clothing',
}))
