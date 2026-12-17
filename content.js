// ================================================================
// RENAISSANCE PHUKET — SITE CONTENT FILE
// ================================================================
// HOW TO EDIT:
//   1. Open this file in any text editor (TextEdit, Notepad, etc.)
//   2. Change the text between the quote marks " "
//   3. Do NOT change the key names on the LEFT side of the colon
//   4. Save this file
//   5. Re-upload the whole folder to Netlify Drop to publish
//
// BILINGUAL: Every section has _en (English) and _th (Thai) fields
// ================================================================

const CONTENT = {

  // ── OUTLETS (Restaurants & Bars) ────────────────────────────
  // To change order, move the whole { } block up or down

  outlets: [
    {
      id: "yunami",
      image: "images/yn_interior.jpg",
      image_alt: "Yunami",
      tag_en: "Japanese Coastal Izakaya",
      tag_th: "ร้านอาหารญี่ปุ่นสไตล์อิซากายะ",
      name: "Yunami",
      body_en: "Yunami Restaurant is a coastal izakaya hangout spot that creates day-to-night moments through the harmony of fresh ingredients, craftsmanship, and cozy vibes.",
      body_th: "ร้านอาหารญี่ปุ่นสไตล์อิซากายะสุดชิลล์ ที่รังสรรค์ช่วงเวลาดีๆ ตั้งแต่กลางวันจนถึงค่ำคืน ผ่านความกลมกล่อมของวัตถุดิบสดใหม่ ฝีมือการปรุงอันประณีต และบรรยากาศอบอุ่นเป็นกันเอง",
      sig_en: "Signature menu: Kagoshima A5 Wagyu Striploin",
      sig_th: "เมนูแนะนำ: เนื้อสันนอกวากิว A5 จากคาโกชิมะ",
      hours_en: "Everyday · 12:00 PM – 11:00 PM",
      hours_th: "ทุกวัน · 12:00 – 23:00",
      website_url: "https://www.yunamiphuket.com",
      menu_url: "https://marrstar.box.com/s/3n8w4l6nwj3deiu843x7auscwtzhas22",
      book_url: "https://www.sevenrooms.com/explore/yunamihktbr/reservations/create/search?tracking=renphuket-guidebook",
      instagram_url: "https://www.instagram.com/yunamiphuket/",
    },
    {
      id: "takieng",
      image: "images/p08_013.jpg",
      image_alt: "Takieng",
      tag_en: "Signature Thai Cuisine",
      tag_th: "ร้านอาหารไทย",
      name: "Takieng",
      body_en: "Southern Thai restaurant inspired by fishermen's lanterns, featuring rare local ingredients from Mai Khao.",
      body_th: "ร้านอาหารไทยภาคใต้ระดับรางวัล แรงบันดาลใจจากตะเกียงชาวประมง ใช้วัตถุดิบหายากจากไม้ขาว",
      sig_en: "Signature: Fried Tom Yum Mole Crab",
      sig_th: "เมนูแนะนำ: จั๊กจั่นทะเลทอดรสต้มยำ",
      hours_en: "Everyday · 12:00 PM – 11:00 PM",
      hours_th: "ทุกวัน · 12:00 – 23:00",
      website_url: "https://www.takiengphuket.com",
      menu_url: "https://www.takiengphuket.com/our-menus",
      book_url: "https://www.sevenrooms.com/explore/takiengphukethktbr/reservations/create/search?tracking=renphuket-guidebook",
      facebook_url: "https://www.facebook.com/takiengphuket",
      instagram_url: "https://www.instagram.com/takiengphuket/",
    },
    {
      id: "sandbox",
      image: "images/p08_014.jpg",
      image_alt: "Sand Box",
      tag_en: "International Cuisine",
      tag_th: "ร้านอาหารนานาชาติ",
      name: "Sand Box Beachfront Bar &amp; Eatery",
      body_en: "Relaxed beachfront dining with international favorites. Casual by day, BBQ vibes by night.",
      body_th: "ร้านอาหารริมชายหาด บรรยากาศสบาย เสิร์ฟอาหารนานาชาติ กลางวันชิล กลางคืนบาร์บีคิว",
      sig_en: "Signature: Import Wagyu Beef Burger",
      sig_th: "เมนูแนะนำ: เบอร์เกอร์เนื้อวากิวนำเข้า",
      hours_en: "Everyday · 11:00 AM – 11:00 PM",
      hours_th: "ทุกวัน · 11:00 – 23:00",
      hours2_en: "Happy Hour (Buy 1, Get 1 Free) · Everyday 3:00 PM – 4:00 PM",
      hours2_th: "แฮปปี้อาวร์ (ซื้อ 1 แถม 1) · ทุกวัน 15:00 – 16:00",
      menu_url: "https://marrstar.box.com/s/vki7qbtsklhu92usuykkegqzxpr2gjws",
      book_url: "https://www.sevenrooms.com/explore/sandboxbeachfrontbareateryhktbr/reservations/create/search?tracking=renphuket-guidebook",
      facebook_url: "https://www.facebook.com/SandBoxBeachfrontBar",
      instagram_url: "https://www.instagram.com/sand_box_beachfrontbar_eatery/",
    },
    {
      id: "locavore",
      image: "images/p08_015.jpg",
      image_alt: "Loca Vore",
      tag_en: "Buffet Breakfast",
      tag_th: "เสิร์ฟอาหารเช้าสไตล์บุฟเฟ่ต์",
      name: "Loca Vore",
      body_en: "Start your day with a full breakfast menu including international comfort foods, Thai classics and global favorites.",
      body_th: "เริ่มต้นวันใหม่ด้วยเมนูอาหารเช้าแบบเต็มอิ่ม ทั้งอาหารนานาชาติแสนอร่อย เมนูไทยต้นตำรับ และเมนูยอดนิยมจากทั่วโลก",
      sig_en: "Signature: Bigomoi Pancake",
      sig_th: "เมนูแนะนำ: แพนเค้กบิโกมอย",
      hours_en: "Everyday · Breakfast 7:00 AM – 11:00 AM",
      hours_th: "ทุกวัน · อาหารเช้า 07:00 – 11:00",
      hours2_en: "Dinner 6:00 PM – 11:00 PM",
      hours2_th: "อาหารเย็น 18:00 – 23:00",
    },
    {
      id: "lounge",
      image: "images/p08_016.jpg",
      image_alt: "The Lounge",
      tag_en: "Bar",
      tag_th: "บาร์",
      name: "The Lounge",
      body_en: "Laid-back cocktail bar with globally inspired drinks, reimagined for Phuket.",
      body_th: "บาร์ค็อกเทลบรรยากาศสบาย นำสูตรเครื่องดื่มจาก Renaissance ทั่วโลกมาปรับให้เข้ากับภูเก็ต",
      sig_en: "Home of the Punch Bowl Ritual",
      sig_th: "ที่ตั้งของ Punch Bowl Ritual",
      hours_en: "Everyday · 12:00 PM – 11:00 PM",
      hours_th: "ทุกวัน · 12:00 – 23:00",
      hours2_en: "Happy Hour (Buy 1, Get 1 Free) · Everyday 3:00 PM – 4:00 PM & 7:30 PM – 8:30 PM",
      hours2_th: "แฮปปี้อาวร์ (ซื้อ 1 แถม 1) · ทุกวัน 15:00 – 16:00 และ 19:30 – 20:30",
    },
    {
      id: "doppio",
      image: "images/p08_017.jpg",
      image_alt: "Doppio",
      tag_en: "Café",
      tag_th: "คาเฟ่",
      name: "Doppio",
      body_en: "Cozy café for coffee, light bites, and smoothies. Proudly serving Starbucks.",
      body_th: "คาเฟ่บรรยากาศอบอุ่น สำหรับกาแฟ ของว่าง และสมูทตี้ พร้อมเสิร์ฟกาแฟ Starbucks",
      sig_en: "Coffee all day, everyday",
      sig_th: "กาแฟตลอดวัน ทุกวัน",
      hours_en: "Everyday · 8:00 AM – 6:00 PM",
      hours_th: "ทุกวัน · 08:00 – 18:00",
    },
  ],

  // ── FACILITIES ───────────────────────────────────────────────

  facilities: [
    {
      id: "kids-world",
      image: "images/p09_018.jpg",
      image_alt: "Kids World",
      tag_en: "Family",
      tag_th: "ครอบครัว",
      name: "Kids' World",
      body_en: "A fun and safe space for kids with creative activities, games, and hands-on experiences. Next to Dino Pool with slides and splash zones.",
      body_th: "พื้นที่สำหรับเด็ก มีกิจกรรมสร้างสรรค์ เกม และการเรียนรู้แบบลงมือทำ ตั้งอยู่ใกล้ Dino Pool ที่มีสไลเดอร์และโซนเล่นน้ำ",
      hours_en: "Everyday · 9:00 AM – 10:00 PM",
      hours_th: "ทุกวัน · 09:00 – 22:00",
      hours2_en: "Dino Pool · 9:00 AM – 6:00 PM",
      hours2_th: "Dino Pool · 09:00 – 18:00",
      menu_url: "https://marrstar.box.com/s/yzfzflrnml8mu9vc4tt9e1le5xp91zu0",
      menu_label: "View Activities →",
      acts: [
        "Northern Thai umbrella painting · วาดภาพร่มไทยภาคเหนือ",
        "Dino & unicorn pool inflatables · ของเล่นลอยน้ำไดโนเสาร์และยูนิคอร์น",
        "Jungle trail exploration behind the pool · สำรวจเส้นทางป่าหลังสระน้ำ",
      ],
    },
    {
      id: "fitness",
      image: "images/p09_019.jpg",
      image_alt: "Fitness Center",
      tag_en: "Wellness",
      tag_th: "สุขภาพ",
      name: "Fitness Center",
      body_en: "Fully equipped with cardio machines, free weights, and fitness classes. Open 24 hours — team on standby 8 AM to 6 PM.",
      body_th: "ฟิตเนสครบครัน ทั้งเครื่องคาร์ดิโอ เวทเทรนนิ่ง และคลาสออกกำลังกาย เปิด 24 ชม. ทีมงานพร้อมให้บริการ 08:00–18:00",
      hours_en: "Open 24 hours · Staff 8:00 AM – 6:00 PM",
      hours_th: "เปิด 24 ชั่วโมง · เจ้าหน้าที่ 08:00 – 18:00",
      menu_url: "https://marrstar.box.com/s/ndeh94072boucgivz7zjm1g64z8r5hzk",
      menu_label: "View Activities →",
      acts: [
        "Muay Thai introductory class · คลาสมวยไทยเบื้องต้น",
        "Beach & pool yoga sessions · โยคะริมหาดและสระน้ำ",
        "Circuit training & Peg Board challenge · เซอร์กิตเทรนนิ่งและกระดานหมุด",
        "Open 24 hours daily · เปิดบริการตลอด 24 ชั่วโมง",
      ],
    },
    {
      id: "quan-spa",
      image: "images/p09_020.jpg",
      image_alt: "Quan Spa",
      tag_en: "Wellness",
      tag_th: "สุขภาพ",
      name: "Quan Spa",
      body_en: "A tranquil spa blending traditional techniques with modern wellness — massages, facials, and sound healing with Spa Manager Khun Miki.",
      body_th: "สปาบรรยากาศผ่อนคลาย ผสานศาสตร์ดั้งเดิมกับเวลเนสสมัยใหม่ Sound Healing โดยผู้จัดการสปา คุณมิกิ",
      hours_en: "Everyday · 10:00 AM – 10:00 PM",
      hours_th: "ทุกวัน · 10:00 – 22:00",
      menu_url: "https://marrstar.ent.box.com/s/uime33r9n6704e8hi2sd8ceyn1zbobll",
      acts: [
        "Sound healing with Khun Miki · Sound Healing โดยคุณมิกิ",
        "Traditional Thai massage & aromatherapy · นวดแผนไทยและอโรมาเธอราพี",
        "Herbal compress therapy · นวดลูกประคบสมุนไพร",
        "Facial & body treatment menu · เมนูทรีทเมนต์ผิวหน้าและร่างกาย",
      ],
    },
  ],

  // ── FESTIVE 2026 ─────────────────────────────────────────────
  // From "HKTBR - Festive Offer 2026" (4-page A5 flyer, supplied 16 December 2026).
  // Prices are in THB, per adult, plus ++. The early bird offer (book by 30 November 2026)
  // has ended, so only regular prices are shown. The old poster images carried early bird
  // prices and are not linked. To show poster images again, add poster / poster_alt to each group.
  // Each event has a book_url (SevenRooms short link) that draws a "Book Table" button.

  festive: {
    flyer_url: "downloads/HKTBR-Festive-Offer-2026.pdf",
    flyer_label: "Download Flyer",
    flyer_label_th: "ดาวน์โหลดแผ่นพับ",
    landing_url: "https://www.marriott.com/en-us/hotels/hktbr-renaissance-phuket-resort-and-spa/experiences/holidays/",
    landing_label: "View Festive Offers",
    landing_label_th: "ดูข้อเสนอเทศกาล",
    reserve_en: "Reserve your table",
    reserve_th: "จองโต๊ะอาหาร",
    phone: "+66 (0) 76 363 999",
    email: "phuketdining@renaissancehotels.com",
    tax_en: "Prices are subject to 10% service charge and 7% government tax.",
    tax_th: "ราคาอาจมีค่าบริการ 10% และภาษีรัฐบาล 7%",
    groups: [
      {
        id: "christmas",
        title_en: "The Joy of Christmas",
        title_th: "ความสุขแห่งเทศกาลคริสต์มาส",
        events: [
          {
            name_en: "Christmas Eve BBQ Under the Stars",
            name_th: "คริสต์มาสอีฟ บาร์บีคิวใต้แสงดาว",
            book_url: "https://sevn.ly/xBcc2I6e",
            when_en: "December 24, 2026 · 6:00 PM – 10:00 PM · Beach Lawn",
            when_th: "24 ธันวาคม 2569 · 18:00 – 22:00 น. · Beach Lawn",
            rows: [
              { label_en: "International Buffet", label_th: "บุฟเฟต์นานาชาติ", desc_en: "Includes unlimited soft drinks", desc_th: "รวมน้ำอัดลมไม่อั้น", price: "2,999" },
              { label_en: "Beverage Package", label_th: "แพ็กเกจเครื่องดื่ม", desc_en: "Free-flow beers, wines, sparkling wine and selected alcoholic beverages", desc_th: "เบียร์ ไวน์ สปาร์กลิงไวน์ และเครื่องดื่มแอลกอฮอล์ที่เลือกสรร แบบไม่อั้น", price: "999" },
            ],
            kids_en: "Prices per adult · Children (6–11 years): THB 1,499++ · Under 6 years: complimentary",
            kids_th: "ราคาต่อผู้ใหญ่ 1 ท่าน · เด็ก (6–11 ปี): 1,499++ บาท · ต่ำกว่า 6 ปี: ฟรี",
          },
          {
            name_en: "Christmas Beachfront Market",
            name_th: "ตลาดริมชายหาดคริสต์มาส",
            book_url: "https://sevn.ly/xDrWRukJ",
            when_en: "December 25, 2026 · 5:00 PM – 9:00 PM · Beach Lawn",
            when_th: "25 ธันวาคม 2569 · 17:00 – 21:00 น. · Beach Lawn",
            rows: [
              { label_en: "Buffet", label_th: "บุฟเฟต์", desc_en: "Includes unlimited soft drinks", desc_th: "รวมน้ำอัดลมไม่อั้น", price: "2,799" },
              { label_en: "Beverage Package", label_th: "แพ็กเกจเครื่องดื่ม", desc_en: "Free-flow beers, wines, sparkling wine and selected alcoholic beverages", desc_th: "เบียร์ ไวน์ สปาร์กลิงไวน์ และเครื่องดื่มแอลกอฮอล์ที่เลือกสรร แบบไม่อั้น", price: "1,250" },
            ],
            kids_en: "Prices per adult · Children (6–11 years): THB 1,399++ · Under 6 years: complimentary",
            kids_th: "ราคาต่อผู้ใหญ่ 1 ท่าน · เด็ก (6–11 ปี): 1,399++ บาท · ต่ำกว่า 6 ปี: ฟรี",
          },
        ],
      },
      {
        id: "nye",
        title_en: "Gatsby's Sparkling Celebrations · New Year's Eve",
        title_th: "งานฉลองส่งท้ายปี สไตล์ Gatsby",
        events: [
          {
            wide: true,
            name_en: "Golden Gatsby Gala Dinner & Countdown Party",
            name_th: "กาล่าดินเนอร์และเคาท์ดาวน์ปาร์ตี้ Golden Gatsby",
            book_url: "https://sevn.ly/xDqvs3Ns",
            when_en: "December 31, 2026 · From 7:00 PM until late · Beach Lawn",
            when_th: "31 ธันวาคม 2569 · เริ่ม 19:00 น. จนถึงดึก · Beach Lawn",
            rows: [
              { label_en: "Classic", label_th: "Classic", desc_en: "Includes soft drinks", desc_th: "รวมน้ำอัดลม", price: "9,899" },
              { label_en: "Deluxe", label_th: "Deluxe", desc_en: "Includes free-flow beers, wines, spirits and classic cocktails", desc_th: "รวมเบียร์ ไวน์ สุรา และคลาสสิกค็อกเทลแบบไม่อั้น", price: "12,899" },
              { label_en: "Premium", label_th: "Premium", desc_en: "Includes free-flow beers, wines, spirits, classic cocktails and champagne", desc_th: "รวมเบียร์ ไวน์ สุรา คลาสสิกค็อกเทล และแชมเปญแบบไม่อั้น", price: "16,899" },
            ],
            kids_en: "Prices per adult · Children (6–11 years): THB 4,950++ · Under 6 years: complimentary",
            kids_th: "ราคาต่อผู้ใหญ่ 1 ท่าน · เด็ก (6–11 ปี): 4,950++ บาท · ต่ำกว่า 6 ปี: ฟรี",
          },
          {
            name_en: "Four-Region Thai Dinner at Takieng",
            name_th: "ดินเนอร์อาหารไทย 4 ภาค ที่ Takieng",
            book_url: "https://sevn.ly/x45uIZ7e",
            when_en: "December 31, 2026",
            when_th: "31 ธันวาคม 2569",
            rows: [
              { label_en: "First seating · 5:00 PM – 8:00 PM", label_th: "รอบแรก · 17:00 – 20:00 น.", price: "4,999" },
              { label_en: "Second seating · 9:00 PM – midnight", label_th: "รอบสอง · 21:00 – เที่ยงคืน", price: "6,999" },
            ],
            note_en: "4-course set menu, local beers and Thai wines",
            note_th: "เซ็ตเมนู 4 คอร์ส เบียร์ท้องถิ่น และไวน์ไทย",
            kids_en: "Prices per adult · Children can dine with parents or order from the kids menu",
            kids_th: "ราคาต่อผู้ใหญ่ 1 ท่าน · เด็กรับประทานร่วมกับผู้ปกครอง หรือสั่งจากเมนูเด็กได้",
          },
          {
            name_en: "Japanese Tasting Dinner at Yunami",
            name_th: "ดินเนอร์เทสติ้งเมนูญี่ปุ่น ที่ Yunami",
            book_url: "https://sevn.ly/xFE5hD68",
            when_en: "December 31, 2026",
            when_th: "31 ธันวาคม 2569",
            rows: [
              { label_en: "First seating · 5:30 PM – 8:30 PM", label_th: "รอบแรก · 17:30 – 20:30 น.", price: "7,899" },
              { label_en: "Second seating · 9:30 PM – 12:30 AM", label_th: "รอบสอง · 21:30 – 00:30 น.", price: "8,899" },
            ],
            note_en: "6-course set menu including premium seafood funamori with sake pairing",
            note_th: "เซ็ตเมนู 6 คอร์ส รวมซีฟู้ดฟุนาโมริระดับพรีเมียมพร้อมสาเกคู่อาหาร",
            kids_en: "Prices per adult · Children can dine with parents or order from the kids menu",
            kids_th: "ราคาต่อผู้ใหญ่ 1 ท่าน · เด็กรับประทานร่วมกับผู้ปกครอง หรือสั่งจากเมนูเด็กได้",
          },
        ],
      },
    ],
  },

  // ── ENTERTAINMENT ────────────────────────────────────────────
  // Schedule from the December 2026 Entertainment Calendar (HKTBR - Entertainment Calendar December, 18 November 2026).
  // Each time line shows the English text and, underneath, the Thai text.

  entertainment: [
    {
      id: "fairy-dance",
      image: "images/ent-fairy-dance.jpg",
      image_alt: "A fairy dancer in front of spinning fire hoops",
      tag_en: "The Lounge",
      name_en: "Fairy Dance Show",
      name_th: "แฟรี่แดนซ์ โชว์",
      body_en: "Enchanting fairies bring the wonders of nature to life through creativity and beauty.",
      body_th: "เหล่านางฟ้าถ่ายทอดความมหัศจรรย์ของธรรมชาติให้มีชีวิตผ่านความคิดสร้างสรรค์และความงดงาม",
      times: [
        { en: "Wednesday · 6:45 PM – 7:00 PM", th: "วันพุธ · 18:45 – 19:00" },
      ],
    },
    {
      id: "thai-dance",
      image: "images/ent-thai-dance.jpg",
      image_alt: "A dancer in a traditional Thai costume and headdress",
      tag_en: "Sand Box Beachfront Bar & Eatery",
      name_en: "Thai Dance Show",
      name_th: "โชว์ระบำไทย",
      times: [
        { en: "Monday · 7:00 PM – 7:20 PM", th: "วันจันทร์ · 19:00 – 19:20" },
      ],
    },
    {
      id: "dj",
      image: "images/ent-dj.jpg",
      image_alt: "A DJ's hands on a turntable",
      tag_en: "Sand Box Beachfront Bar & Eatery",
      name_en: "DJ",
      name_th: "ดีเจ",
      times: [
        { en: "Tuesday & Thursday · 3:00 PM – 7:00 PM", th: "วันอังคารและวันพฤหัสบดี · 15:00 – 19:00" },
        { en: "Sunday · 6:00 PM – 10:00 PM", th: "วันอาทิตย์ · 18:00 – 22:00" },
      ],
    },
    {
      id: "duo-band",
      image: "images/ent-duo-band.jpg",
      image_alt: "Two musicians playing bass and electric guitars",
      tag_en: "Loca Vore · Sand Box",
      name_en: "Duo Band",
      name_th: "วงดนตรีดูโอ",
      times: [
        { en: "Wednesday & Saturday · 7:15 PM – 10:00 PM · Loca Vore", th: "วันพุธและวันเสาร์ · 19:15 – 22:00 · Loca Vore" },
        { en: "Tuesday, Thursday & Friday · 7:15 PM – 10:00 PM · Sand Box", th: "วันอังคาร วันพฤหัสบดี และวันศุกร์ · 19:15 – 22:00 · Sand Box" },
      ],
    },
  ],

  // ── DID YOU KNOW CARDS ───────────────────────────────────────
  // 8 cards — change text or image filename as needed

  dyk: [
    {
      num: "01",
      image: "images/p10_023.jpg",
      image_alt: "Aerial view of turtle shell roofs",
      en: "Villa, lobby, and The Lounge roofs are inspired by turtle shells — a tribute to Mai Khao Beach where sea turtles lay eggs from January to March.",
      th: "หลังคาวิลล่า ล็อบบี้ และ The Lounge ได้แรงบันดาลใจจากกระดองเต่า สื่อถึงหาดไม้ขาวซึ่งเป็นแหล่งวางไข่ของเต่าทะเล",
    },
    {
      num: "02",
      image: "images/p10_024.jpg",
      image_alt: "Pool white stones",
      en: "The round white stones at the main pool symbolize turtle eggs.",
      th: "หินสีขาวทรงกลมบริเวณสระว่ายน้ำหลัก เป็นสัญลักษณ์ของไข่เต่า",
    },
    {
      num: "03",
      image: "images/p10_025.jpg",
      image_alt: "Wave headboard",
      en: "The Deluxe room headboard is inspired by ocean waves, with gradient tones reflecting wet-to-dry sand.",
      th: "หัวเตียงในห้อง Deluxe ได้แรงบันดาลใจจากคลื่นทะเล ไล่เฉดสีเหมือนทรายที่เปียกและแห้ง",
    },
    {
      num: "04",
      image: "images/ya-nad-prik-glure.jpg",
      image_alt: "A scoop of pineapple ice cream in a glass with a pineapple wedge, beside the Ya-Nad Prik Glure card",
      image_pos: "50% 64%",
      // TIP: You can use <strong>word</strong> to bold a word
      en: "<strong>Hidden Stories from the Local</strong> — “Ya-Nad Prik Glure.” ‘Ya-Nad’ means ‘Pineapple’ in the southern Thailand dialect. The pineapple used for making this ice cream is from our local neighborhood. Topped with tangy and spiciness from the chili, salt, and sugar, creating this ‘moments of new <strong>DISCOVERY</strong>’ for you to explore.",
      th: "<strong>เรื่องราวที่ซ่อนอยู่จากคนท้องถิ่น</strong> — “ย่านัด พริกเกลือ” คำว่า ‘ย่านัด’ ในภาษาถิ่นใต้ หมายถึง ‘สับปะรด’ สับปะรดที่ใช้ทำไอติมนี้มาจากชุมชนใกล้เคียงของเรา โรยหน้าด้วยรสเปรี้ยวและเผ็ดจากพริก เกลือ และน้ำตาล เพื่อสร้าง ‘ช่วงเวลาแห่งการค้นพบใหม่’ ให้คุณได้สำรวจ",
    },
    {
      num: "05",
      image: "images/p10_027.jpg",
      image_alt: "Yoga on the beach",
      en: "Our Recreation team is certified to lead activities such as fitness training, yoga, and Muay Thai.",
      th: "ทีม Recreation มีใบรับรองในการสอนกิจกรรม เช่น ฟิตเนส โยคะ และมวยไทย",
    },
    {
      num: "06",
      image: "images/p10_028.jpg",
      image_alt: "Sound healing session",
      en: "Our Spa Manager, Khun Miki, specializes in sound healing.",
      th: "ผู้จัดการสปา คุณมิกิ มีความเชี่ยวชาญด้าน Sound Healing",
    },
    {
      num: "07",
      image: "images/yn_sushi_roll.jpg",
      image_alt: "Salmon rolls topped with salmon roe on a wooden board",
      image_pos: "50% 62%",
      en: "Yunami, our new Japanese coastal izakaya, highlights fresh seafood, premium Japanese A5 Wagyu, and seasonal produce at the heart of its menu.",
      th: "ห้องอาหารญี่ปุ่นสไตล์อิซากายะ มีความโดดเด่นเน้นชูรสชาติอาหารทะเลสด เนื้อวากิวญี่ปุ่นเกรดเอ 5 ระดับพรีเมียม และผลผลิตตามฤดูกาล ซึ่งเป็นหัวใจหลักของเมนู",
    },
    {
      num: "08",
      image: "images/p10_030.jpg",
      image_alt: "Hydra Collection lobby chairs",
      en: "The lobby's Hydra Collection chairs, by artist EggWong, echo the harmony of man and woman — organic shapes of coral and cuttlebone.",
      th: "เก้าอี้ Hydra Collection ที่ล็อบบี้ ออกแบบโดยศิลปิน EggWong ได้แรงบันดาลใจจากความสมดุลของชายและหญิง รูปทรงสะท้อนปะการังและกระดองปลาหมึก",
    },
    {
      num: "09",
      image: "images/navigator-market-to-table.jpg",
      image_alt: "Good Travel Market to Table experience",
      en: "Follow our Navigator and Chef from the local Talat Ching Pla market to Baan Ar Jor Museum, then into a hands-on Thai cooking class — a half-day journey through Mai Khao's food, culture, and community.",
      th: "ตามเนวิเกเตอร์และเชฟไปยังตลาดชิงปลา และพิพิธภัณฑ์บ้านอาจ๋อ ก่อนปิดท้ายด้วยคลาสทำอาหารไทยแบบลงมือทำจริง ครึ่งวันแห่งการค้นพบอาหาร วัฒนธรรม และชุมชนของไม้ขาว",
      cta_url: "https://marrstar.box.com/s/kmsq8pgo1xdsque84zw6hmircami65vj",
      cta_label: "View Flyer →",
    },
  ],

  // ── FOR MORE INFORMATION BUTTON ──────────────────────────────

  fmi_url:    "https://taptastego.com/hktbr",
  fmi_btn_en: "Discover More Promotions →",
  fmi_btn_th: "เลือกดูโปรโมชั่นทั้งหมด",
  fmi_sub_en: "Explore our activities, promotions, and resort details.",
  fmi_sub_th: "ค้นพบกิจกรรม โปรโมชั่น และข้อมูลเกี่ยวกับรีสอร์ทของเรา",

};

// ================================================================
// ⚠️  DO NOT EDIT BELOW THIS LINE
// ================================================================

function buildOutletCard(o) {
  const acts = o.acts && o.acts.length
    ? `<div class="outlet-acts">${o.acts.map(a => `<div class="outlet-act">${a}</div>`).join('')}</div>`
    : '';
  return `<div class="outlet reveal">
    <div class="ph"><img src="${o.image}" alt="${o.image_alt}"></div>
    <div class="body">
      <div class="tag">${o.tag_en} · <span style="font-family:'Sukhumvit Set','Leelawadee UI',Tahoma,serif">${o.tag_th}</span></div>
      <h3 class="display">${o.name}</h3>
      <p>${o.body_en}<span class="th">${o.body_th}</span></p>
      ${o.sig_en ? `<div class="sig">${o.sig_en}<span class="th">${o.sig_th}</span></div>` : ''}
      ${acts}
      ${o.hours_en ? `<div class="hours"><span>${o.hours_en}<span class="th">${o.hours_th}</span></span></div>` : ''}
      ${o.hours2_en ? `<div class="hours"><span>${o.hours2_en}<span class="th">${o.hours2_th}</span></span></div>` : ''}
      ${(o.website_url || o.menu_url || o.book_url) ? `<div class="outlet-btn-row">
        ${o.website_url ? `<a class="outlet-menu-btn" href="${o.website_url}" target="_blank" rel="noopener">Website →</a>` : ''}
        ${o.menu_url ? `<a class="outlet-menu-btn" href="${o.menu_url}" target="_blank" rel="noopener">Menu →</a>` : ''}
        ${o.book_url ? `<a class="outlet-menu-btn" href="${o.book_url}" target="_blank" rel="noopener">Book Table →</a>` : ''}
      </div>` : ''}
      ${(o.facebook_url || o.instagram_url) ? `<div class="outlet-soc-row">
        ${o.facebook_url ? `<a class="outlet-soc-btn" href="${o.facebook_url}" target="_blank" rel="noopener">Facebook</a>` : ''}
        ${o.instagram_url ? `<a class="outlet-soc-btn" href="${o.instagram_url}" target="_blank" rel="noopener">Instagram</a>` : ''}
      </div>` : ''}
    </div>
  </div>`;
}

function buildFacCard(o) {
  const acts = o.acts && o.acts.length
    ? `<div class="acts">${o.acts.map(a => `<div class="act-item">${a}</div>`).join('')}</div>`
    : '';
  return `<div class="fac-card reveal">
    <div class="ph"><img src="${o.image}" alt="${o.image_alt}" loading="lazy"></div>
    <div class="body">
      <div class="tag">${o.tag_en} · <span style="font-family:'Sukhumvit Set','Leelawadee UI',Tahoma,serif">${o.tag_th}</span></div>
      <div class="name">${o.name}</div>
      <p>${o.body_en}<span class="th">${o.body_th}</span></p>
      ${o.hours_en ? `<div class="hours">⏱ ${o.hours_en}<span class="th"> · ${o.hours_th}</span></div>` : ''}
      ${o.hours2_en ? `<div class="hours">⏱ ${o.hours2_en}<span class="th"> · ${o.hours2_th}</span></div>` : ''}
      ${acts}
      ${o.menu_url ? `<a class="outlet-menu-btn" href="${o.menu_url}" target="_blank" rel="noopener">${o.menu_label || 'View Menu →'}</a>` : ''}
    </div>
  </div>`;
}

function buildFestive(f) {
  const row = r => `<div class="fest-row">
      <div><div class="fest-label">${r.label_en}${r.label_th && r.label_th !== r.label_en ? `<span class="th">${r.label_th}</span>` : ''}</div>
        ${r.desc_en ? `<p class="fest-desc">${r.desc_en}<span class="th">${r.desc_th}</span></p>` : ''}</div>
      <div class="fest-price">THB ${r.price}++${r.regular ? `<span class="fest-regular">Regular THB ${r.regular}++</span>` : ''}</div>
    </div>`;
  const event = e => `<div class="fest-card${e.wide ? ' wide tiers' : ''}">
      <div class="when">${e.when_en}<span class="th">${e.when_th}</span></div>
      <h4 class="name">${e.name_en}<span class="th">${e.name_th}</span></h4>
      <div class="fest-rows">${e.rows.map(row).join('')}</div>
      ${e.note_en ? `<p class="fest-note">${e.note_en}<span class="th">${e.note_th}</span></p>` : ''}
      <p class="fest-kids">${e.kids_en}<span class="th">${e.kids_th}</span></p>
      ${e.book_url ? `<a class="fest-book" href="${e.book_url}" target="_blank" rel="noopener">Book Table →<span class="th" style="display:inline;opacity:.75;margin-top:0;margin-left:8px">จองโต๊ะ</span></a>` : ''}
    </div>`;
  const group = g => `<div class="fest-group reveal${g.poster ? '' : ' no-poster'}">
      <h3 class="fest-group-title">${g.title_en}<span class="th">${g.title_th}</span></h3>
      ${g.poster ? `<div class="fest-poster"><img src="${g.poster}" alt="${g.poster_alt}" loading="lazy"></div>` : ''}
      <div class="fest-events">${g.events.map(event).join('')}</div>
    </div>`;
  return `${f.early_en ? `<div class="fest-early reveal">${f.early_en}<span class="th">${f.early_th}</span></div>` : ''}
    ${f.groups.map(group).join('')}
    <div class="fest-reserve reveal"><strong>${f.reserve_en} · ${f.reserve_th}</strong>
      <span><a href="tel:${f.phone.replace('(0)', '').replace(/[^+\d]/g, '')}">${f.phone}</a> · <a href="mailto:${f.email}">${f.email}</a></span>
      <span class="fest-tax">${f.tax_en}<span class="th">${f.tax_th}</span></span>
    </div>
    <div class="fest-cta reveal">
      <a class="rooms-cta-btn" href="${f.landing_url}" target="_blank" rel="noopener">${f.landing_label} →<span class="th" style="display:inline;opacity:.75;margin-top:0;margin-left:8px">${f.landing_label_th}</span></a>
      ${f.flyer_url ? `<a class="fest-dl" href="${f.flyer_url}" download>${f.flyer_label} ↓<span class="th" style="display:inline;opacity:.75;margin-top:0;margin-left:8px">${f.flyer_label_th}</span></a>` : ''}
    </div>`;
}

function buildEntCard(o) {
  const times = o.times.map(t => `<div class="ent-time">${t.en}<span class="th">${t.th}</span></div>`).join('');
  return `<div class="ent-card reveal">
    <div class="ph"><img src="${o.image}" alt="${o.image_alt}" loading="lazy"></div>
    <div class="body">
      <div class="tag">${o.tag_en}</div>
      <div class="name">${o.name_en}<span class="th">${o.name_th}</span></div>
      ${o.body_en ? `<p>${o.body_en}<span class="th">${o.body_th}</span></p>` : ''}
      <div class="ent-times">${times}</div>
    </div>
  </div>`;
}

function buildDykCard(d) {
  return `<div class="dyk-card reveal">
    <div class="ph"><img src="${d.image}" alt="${d.image_alt}"${d.image_pos ? ` style="object-position:${d.image_pos}"` : ''}></div>
    <div class="body"><span class="n">${d.num}</span><p>${d.en}<span class="th">${d.th}</span></p>
      ${d.cta_url ? `<a class="dyk-cta-btn" href="${d.cta_url}" target="_blank" rel="noopener">${d.cta_label || 'View Flyer →'}</a>` : ''}
    </div>
  </div>`;
}

document.addEventListener('DOMContentLoaded', function () {
  // Render outlets
  const outletGrid = document.getElementById('outlet-grid');
  if (outletGrid) outletGrid.innerHTML = CONTENT.outlets.map(o => buildOutletCard(o)).join('');

  // Render facilities
  const facGrid = document.getElementById('facility-grid');
  if (facGrid) facGrid.innerHTML = CONTENT.facilities.map(o => buildFacCard(o)).join('');

  // Render festive
  const festEl = document.getElementById('festive');
  if (festEl && CONTENT.festive) festEl.innerHTML = buildFestive(CONTENT.festive);

  // Render entertainment
  const entGrid = document.getElementById('entertainment-grid');
  if (entGrid) entGrid.innerHTML = CONTENT.entertainment.map(o => buildEntCard(o)).join('');

  // Render DYK cards
  const dykGrid = document.getElementById('dyk-grid');
  if (dykGrid) dykGrid.innerHTML = CONTENT.dyk.map(d => buildDykCard(d)).join('');

  // FMI section
  const fmiBtn = document.getElementById('fmi-btn');
  if (fmiBtn) {
    fmiBtn.href = CONTENT.fmi_url;
    fmiBtn.innerHTML = `${CONTENT.fmi_btn_en}<span class="th">${CONTENT.fmi_btn_th}</span>`;
  }
  const fmiSub = document.getElementById('fmi-sub');
  if (fmiSub) fmiSub.innerHTML = `${CONTENT.fmi_sub_en}<span class="th">${CONTENT.fmi_sub_th}</span>`;

  // Re-run IntersectionObserver for dynamically added .reveal elements
  const io = new IntersectionObserver(es => {
    es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
});
