/* ============================================================
   content.js — แก้เนื้อหาเว็บทั้งหมดที่ไฟล์นี้ไฟล์เดียว
   EDIT ALL SITE CONTENT HERE. No need to touch the other files.

   - ทุกข้อความมี 2 ภาษา: { th: '...', en: '...' }
   - เพิ่มผลงาน = copy บล็อก { ... } ใน projects แล้วแก้
   - ลบผลงาน   = ลบบล็อกนั้นทิ้ง (หรือใส่ hidden: true เพื่อซ่อนชั่วคราว)
   - รูปภาพ    = ใส่ไฟล์ในโฟลเดอร์ images/ แล้วอ้างชื่อไฟล์
   ============================================================ */

window.SITE = {

  /* ---------- ข้อมูลส่วนตัว / Profile ---------- */
  profile: {
    name: 'Phuree',                                   // ✏️ ชื่อสั้น (หน้า About)
    fullName: 'Phuree Sirikunchukit',                 // ✏️ ชื่อเต็ม (หน้าเปิด)
    role: { th: 'เกมดีไซเนอร์', en: 'Game Designer' },  // ✏️ ตำแหน่ง
    tagline: {
      th: 'ออกแบบเกมที่ผู้เล่นสนุก และเล่าเรื่องที่อยากเล่า',
      en: 'Crafting games players enjoy and stories worth telling.'
    }
    /* ปุ่มเมนูเพิ่ม (เช่น Resume / CV) — ลบ // แล้วใส่ลิงก์ ถ้าไม่ใส่จะไม่แสดง
    , cv: { label: { th: 'เรซูเม่', en: 'CV' }, url: 'https://...' } */
  },

  /* ---------- เกี่ยวกับ / About ---------- */
  about: {
    bio: [                                            // ✏️ แต่ละก้อนคือ 1 ย่อหน้า
      {
        th: 'สวัสดีครับ ผมเป็นนักศึกษาปี 3 สาขา Game Design วิทยาลัยศิลปะ สื่อ และเทคโนโลยี (CAMT) มหาวิทยาลัยเชียงใหม่ ผมอยากจะสร้างเกมที่ผู้เล่นสนุกกับการเล่นและได้เล่าเรื่องที่ผมอยากจะเล่า เพื่อส่งต่อความรู้สึกตื่นตาตื่นใจแบบเดียวกับที่ผมได้รับตอนก้าวเข้าสู่โลกของวิดีโอเกมครั้งแรก',
        en: 'Hi, I’m a third-year Game Design student at CAMT, Chiang Mai University. Driven by a passion to craft games that players truly enjoy and stories I love to tell, I want to recreate that same spark of wonder I felt the very first time I stepped into the world of video games.'
      }
    ],
    /* ✏️ ทักษะ + ผลงานที่ใช้จริง: used = id ของผลงาน (เว้นว่างได้ = แสดงแค่ชื่อทักษะ) */
    skills: [
      { name: { th: 'ออกแบบกลไกเกมและระบบ', en: 'Gameplay Mechanics & Systems Design' },
        used: ['bar-410', 'photo-project', 'somtum-anomaly', 'itim-for-mom', 'no-im-not-a-fox', 'autobahn'] },
      { name: { th: 'ออกแบบเรื่องเล่า (Narrative Design)', en: 'Narrative Design' }, used: ['bar-410'] },
      { name: { th: 'เขียน Game Design Document', en: 'Game Design Document' }, used: ['bar-410'] },
      { name: { th: 'จัดทำเอกสารและวางแผนงาน', en: 'Documentation & Planning' }, used: ['bar-410'] },
      { name: { th: 'เขียนโปรแกรมเกมเพลย์', en: 'Gameplay Programming' }, used: ['photo-project'] },
      { name: { th: 'ออกแบบเสียง', en: 'Sound Design' },
        used: ['photo-project', 'somtum-anomaly', 'itim-for-mom', 'no-im-not-a-fox', 'autobahn'] },
      { name: { th: 'บาลานซ์เกมและระบบเศรษฐกิจ', en: 'Game Balancing & Economy' }, used: ['bar-410', 'somtum-anomaly'] }
    ],
    tools: [                                          // ✏️ เครื่องมือ แบ่งเป็นกลุ่ม
      { title: { th: 'เอนจินและบทสนทนา', en: 'Engine & dialogue' }, items: ['Unity', 'Yarn Spinner'] },
      { title: { th: 'ออกแบบและเอกสาร', en: 'Design & docs' }, items: ['Figma', 'Canva', 'Docs'] },
      { title: { th: 'ภาพและวิดีโอ', en: 'Art & video' }, items: ['Adobe Photoshop', 'Adobe Illustrator', 'Adobe Premiere Pro', 'Adobe Lightroom'] }
    ]
  },

  /* ---------- ผลงาน / Projects ----------
     tier  : 'featured' = ชิ้นเด่นบนสุด | 'main' = การ์ดใหญ่ | 'jam' = กลุ่ม Game jams
     card  : รูปบนการ์ดหน้า Work (ไม่ใส่ = ใช้ cover)
     cover : รูปในดาวเคราะห์หน้าเปิด, focus = จุดที่ให้อยู่กลางดาว (ซ้าย-ขวา บน-ล่าง)
     genre : คำโปรยสั้นๆ 1-2 ประโยค (การ์ด + หัวหน้าผลงาน)
     หน้าเปิดแสดง 6 ชิ้นแรก (มือถือ 3 ชิ้นแรก)
     links : ใส่ primary: true = ปุ่มใหญ่ข้างปุ่มเล่นเกม ที่เหลืออยู่ในบรรทัด "ไฟล์อื่นๆ"

     รูป: ใส่ไฟล์ในโฟลเดอร์ images/ ให้ชื่อตรงกับ cover (ยังไม่มีไฟล์ = ขึ้นกรอบว่าง)
     media: { type:'image', src:'images/x.jpg' } | { type:'youtube', id:'VIDEO_ID' } | { type:'video', src:'images/clip.mp4' }
       ชิ้นแรกเป็นภาพใหญ่ ที่เหลือเป็นภาพเล็ก (ไม่ใส่ media = ใช้ cover เป็นภาพใหญ่)                 */
  projects: [
    {
      id: 'bar-410',                                  // ใช้ในลิงก์ เช่น  .../#p-bar-410
      title: { th: 'Bar 410', en: 'Bar 410' },
      role: { th: 'เกมดีไซเนอร์ / นักเขียน', en: 'Game Designer / Writer' },
      status: { th: 'พักการพัฒนา', en: 'On hold' },
      period: { th: 'เริ่มปี 2025', en: 'Started 2025' },
      cover: 'images/bar-410-cover.webp',
      tier: 'featured',
      card: 'images/bar-410-1.webp',
      focus: '50% 25%',
      genre: {
        th: 'เกมเล่าเรื่องแบบ point-and-click บรรยากาศสบายๆ คุณคือบาร์เทนเดอร์มือใหม่ที่มาเปิดร้านในเมืองชนบทเงียบสงบ',
        en: 'A cozy point-and-click narrative sim about a new bartender opening shop in a quiet rural town.'
      },
      team: { th: '5 คน', en: '5 people' },          // ✏️ (ว่าง = ไม่แสดง)
      engine: 'Unity',                                // ✏️  (ว่าง = ไม่แสดง)
      decisions: [                                    // ✏️ เหตุผลการออกแบบ: เติม text แล้วหัวข้อนั้นจะขึ้นบนเว็บเอง (ว่าง = ไม่แสดง)
        { image: 'images/bar-410-2.webp', title: { th: 'บทสนทนา', en: 'Dialogue' },
          text: {
            th: 'บาร์เทนเดอร์ไม่มีภูมิหลังหรือบุคลิกตายตัว ผู้เล่นสร้างเองผ่านโทนตอบ 4 แบบ คือ Emotional, Logical, Casual และ Professional คำตอบเปลี่ยนบทสนทนาตรงนั้น แต่ไม่เปลี่ยนโครงเรื่อง ผู้เล่นจึงตอบตามนิสัยตัวเองได้โดยไม่ต้องกลัวเลือกผิด',
            en: 'The bartender has no fixed past or personality. Players shape one through four reply tones: Emotional, Logical, Casual and Professional. Replies change the conversation in the moment, not the main story, so players can answer as themselves without fear of a wrong choice.'
          } },
        { image: 'images/bar-410-3.webp', title: { th: 'การผสมเครื่องดื่ม', en: 'Mixing drinks' },
          text: {
            th: 'ลูกค้าบางคนสั่งตรงๆ บางคนบอกแค่ความรู้สึก ผู้เล่นต้องฟังแล้วเลือกว่าจะชงอะไร ผลของแก้วนั้นย้อนกลับไปกำหนดบทสนทนาและความสัมพันธ์ การชงจึงเป็นส่วนหนึ่งของการเล่าเรื่อง ไม่ใช่มินิเกมที่แยกออกมา',
            en: 'Some customers name a drink; others only describe a feeling. Players listen, then decide what to make, and the result shapes the conversation and the relationship. Mixing becomes part of the storytelling, not a separate minigame.'
          } },
        { image: 'images/bar-410-4.webp', title: { th: 'การตัดสินแก้ว', en: 'Judging a drink' },
          text: {
            th: 'แต่ละแก้วได้ผล Perfect, Acceptable หรือ Fail ใส่ส่วนผสมผิดไม่เกิน 2 ส่วนยังผ่าน ส่วนแก้วและของตกแต่งไม่มีผลต่อคะแนน เพื่อให้เกมยังผ่อนคลาย และผู้เล่นแต่งแก้วได้ตามใจ',
            en: 'Each drink is rated Perfect, Acceptable or Fail. Up to two wrong parts still pass, and glass and garnish never affect the score, which keeps the game relaxed and leaves decoration up to the player.'
          } }
      ],
      media: [
        { type: 'image', src: 'images/bar-410-1.webp' },
        { type: 'image', src: 'images/bar-410-2.webp' },
        { type: 'image', src: 'images/bar-410-3.webp' },
        { type: 'image', src: 'images/bar-410-4.webp' }
      ],
      description: [
        {
          th: 'Bar 410 เป็นเกมจำลองชีวิตแนวเล่าเรื่องแบบ point-and-click บรรยากาศสบายๆ ที่ผู้เล่นได้เป็นบาร์เทนเดอร์มือใหม่ที่มาเปิดร้านในเมืองชนบทเงียบสงบ ไม่มีอะไรต้องรีบ มีแค่เสียงแก้วกระทบกันเบาๆ เครื่องดื่มที่ผสมอย่างตั้งใจ และคนแปลกหน้าที่ค่อยๆ กลายเป็นหน้าคุ้นเคย เบื้องหลังค็อกเทลทุกแก้วคือบทสนทนาที่รออยู่ และเบื้องหลังทุกบทสนทนาคือเรื่องราวชิ้นเล็กๆ ของใครสักคน',
          en: 'Bar 410 is a cozy point-and-click narrative simulation where you step into the life of a new bartender opening shop in a quiet rural town. There’s no rush here — just the soft clink of glasses, the pour of a well-made drink, and the strangers who slowly become familiar faces. Behind every cocktail is a conversation waiting to happen, and behind every conversation, a small piece of someone’s story.'
        }
      ],
      did: [
        { th: 'ออกแบบระบบหลักของเกม', en: 'Core Systems Design' },
        { th: 'ออกแบบเรื่องเล่า', en: 'Narrative Design' },
        { th: 'บริหารโปรเจกต์และพิตช์งาน', en: 'Project Management & Pitching' }
      ],
      gameLink: { url: 'https://phuree11.itch.io/project-bar-410', label: { th: 'ดาวน์โหลดบน itch.io', en: 'Download on itch.io' } },
      links: [
        { label: { th: 'อ่าน GDD', en: 'Read the GDD' }, primary: true, url: 'https://app.notion.com/p/Bar-410-Game-Design-Document-3ebbecb3f0648012bf61e84d90ccebc9?source=copy_link' },
        { label: 'Sheet',          url: 'https://docs.google.com/spreadsheets/d/1CCscgwxqSdEsZWyBZFZdHA0tSppedTwJfxKvU2vkthU/edit?usp=sharing' },
        { label: 'Figma Board',    url: 'https://www.figma.com/board/Y1cde8wBC0Sa3JujJFsggZ/Project-Cocktails?node-id=0-1&p=f&t=oTZvQ8UMeoYZ8Sku-0' },
        { label: 'Figma Design',   url: 'https://www.figma.com/design/w3rLXX1m0Vauw6uJx1GATK/Cocktails-is-a-game?node-id=0-1&p=f&t=YdphXCMmvWRWUG2K-0' }
      ]
    },

    {
      id: 'photo-project',
      title: { th: 'Vista: A Forest Wanderer', en: 'Vista: A Forest Wanderer' },
      role: { th: 'เกมดีไซเนอร์ / โปรแกรมเมอร์', en: 'Game Designer / Programmer' },
      status: { th: 'กำลังพัฒนา', en: 'Ongoing' },
      period: { th: '2026–ปัจจุบัน', en: '2026–Now' },
      team: { th: '4 คน', en: '4 people' },
      engine: 'Unity',
      cover: 'images/photo-project-cover.webp',
      tier: 'main',
      card: 'images/photo-project-1.webp',
      focus: '50% 50%',
      genre: {
        th: 'เกมสำรวจและถ่ายภาพสัตว์มุมมองบุคคลที่สาม ค่อยๆ ลอบเข้าใกล้โดยไม่ให้มันตกใจ',
        en: 'Third-person creature photography. Sneak close without startling the wildlife.'
      },
      media: [
        { type: 'image', src: 'images/photo-project-1.webp' },
        { type: 'image', src: 'images/photo-project-2.webp' },
        { type: 'image', src: 'images/photo-project-3.webp' },
        { type: 'image', src: 'images/photo-project-4.webp' },
        { type: 'image', src: 'images/photo-project-5.webp' }
      ],
      description: [
        {
          th: 'เกมสำรวจและถ่ายภาพมุมมองบุคคลที่สาม ผู้เล่นเดินสำรวจสภาพแวดล้อมเพื่อเฝ้าสังเกตและบันทึกสิ่งมีชีวิตต่างๆ ใช้กลไกการลอบเข้าใกล้สัตว์โดยไม่ให้มันตกใจ แล้วถ่ายภาพเพื่อปลดล็อกและเติมข้อมูลในสมุดบันทึก วงจรการเล่นหลักผสมการสำรวจแบบผ่อนคลาย การสังเกตสิ่งมีชีวิตอย่างมีกลยุทธ์ และความภูมิใจที่ได้สร้างคู่มือภาคสนามให้สมบูรณ์',
          en: 'A third-person exploration and photography game where players navigate the environment to observe and document various creatures. By utilizing stealth mechanics to safely approach wildlife without startling them, players capture photographs to unlock and complete detailed entries in their Journal. The core gameplay loop blends relaxed exploration, strategic creature observation, and the rewarding progression of building a comprehensive field guide.'
        }
      ],
      did: [
        { th: 'ออกแบบระบบหลักของเกม', en: 'Core System Design' },
        { th: 'เขียนโปรแกรมเกมเพลย์', en: 'Gameplay Programming' },
        { th: 'ออกแบบเสียง', en: 'Sound Design' }
      ],
      gameLink: { url: '', label: { th: 'กำลังพัฒนา', en: 'In development' } },
      links: [
        { label: 'Figma Board', url: 'https://www.figma.com/board/5tI37eupG6tLNKPkrgchQR/Project-The-Photo?node-id=733-808&t=QfjcBPKKRD8LsBni-0' }
      ]
    },

    {
      id: 'somtum-anomaly',
      title: { th: 'Somtum Anomaly', en: 'Somtum Anomaly' },
      role: { th: 'เกมดีไซเนอร์ / ซาวด์ดีไซเนอร์', en: 'Game Designer / Sound Designer' },
      status: { th: 'เสร็จแล้ว', en: 'Done' },
      period: { th: '2026', en: '2026' },
      team: { th: '5 คน', en: '5 people' },
      cover: 'images/somtum-anomaly-cover.webp',
      tier: 'main',
      card: 'images/somtum-anomaly-cover.webp',
      focus: '50% 50%',
      genre: {
        th: 'เกมสยองขวัญแนวจับผิดสิ่งผิดปกติ ในร้านส้มตำริมทาง',
        en: 'Observation horror set in a Thai street food stall.'
      },
      media: [
        { type: 'image', src: 'images/somtum-anomaly-1.webp' },
        { type: 'image', src: 'images/somtum-anomaly-2.webp' },
        { type: 'image', src: 'images/somtum-anomaly-3.webp' },
        { type: 'image', src: 'images/somtum-anomaly-4.webp' },
        { type: 'image', src: 'images/somtum-anomaly-5.webp' },
        { type: 'image', src: 'images/somtum-anomaly-6.webp' }
      ],
      description: [
        {
          th: 'Somtum Anomaly เป็นเกมสยองขวัญแนวสังเกตความผิดปกติ ในบรรยากาศชวนขนลุกของร้านส้มตำริมทางแบบไทย ผู้เล่นต้องคอยจับตาสิ่งรอบตัวเพื่อหาความผิดปกติแปลกประหลาดที่ซ่อนอยู่ในร้านที่ดูธรรมดา ถ้ามีอะไรผิดธรรมชาติเกิดขึ้น ต้องรายงานหรือรับมือทันทีเพื่อเอาชีวิตรอดจนจบกะ',
          en: 'Somtum Anomaly is a psychological observation horror game set in the unsettling atmosphere of a local Thai street food stall. Players must carefully monitor their surroundings for bizarre, terrifying anomalies hidden within the seemingly mundane environment of a Somtum shop. If anything unnatural occurs, you must report or react to it immediately to survive your shift.'
        }
      ],
      did: [
        { th: 'ออกแบบเกมเพลย์', en: 'Gameplay Design' },
        { th: 'ออกแบบเสียง', en: 'Sound Design' }
      ],
      gameLink: { url: 'https://www.roblox.com/games/79399613552695/Somtum-Anomaly', label: { th: 'เล่นบน Roblox', en: 'Play on Roblox' } },
      links: [
        { label: 'Figma Board', url: 'https://www.figma.com/board/z4plj1JuLbWpSvYOPvvGUI/Somtum-Anomaly?node-id=364-347&t=5nVpHw542Y2koI3R-0' }
      ]
    },

    {
      id: 'itim-for-mom',
      title: { th: 'ITIM FOR MOM', en: 'ITIM FOR MOM' },
      role: { th: 'เกมดีไซเนอร์ / ซาวด์ดีไซเนอร์', en: 'Game Designer / Sound Designer' },
      status: { th: 'เสร็จแล้ว', en: 'Done' },
      period: { th: '2026 · Thailand Summer Jam 2026', en: '2026 · Thailand Summer Jam 2026' },
      cover: 'images/itim-for-mom-cover.webp',
      engine: 'Unity',
      tier: 'jam',
      card: 'images/itim-for-mom-5.webp',
      focus: '85% 50%',
      genre: {
        th: 'เกมแพลตฟอร์ม 2D สายฮา รีบเอาไอศกรีมไปให้แม่ก่อนละลาย',
        en: 'Comedic 2D platformer. Get the ice cream to Mom before it melts.'
      },
      media: [
        { type: 'image', src: 'images/itim-for-mom-1.webp' },
        { type: 'image', src: 'images/itim-for-mom-2.webp' },
        { type: 'image', src: 'images/itim-for-mom-3.webp' },
        { type: 'image', src: 'images/itim-for-mom-4.webp' },
        { type: 'image', src: 'images/itim-for-mom-5.webp' }
      ],
      description: [
        {
          th: 'ITIM FOR MOM เป็นเกมแพลตฟอร์ม 2D แนวอาร์เคดสายฮา สร้างในงาน Thailand Summer Jam 2026 ผู้เล่นต้องฝ่าแดดร้อนเปรี้ยงไปซื้อไอศกรีมกลับมาให้แม่ ต้องรีบก่อนไอศกรีมละลาย และห้ามทำให้แม่โกรธเด็ดขาด',
          en: 'ITIM FOR MOM is a comedic 2D arcade platformer created for the Thailand Summer Jam 2026. Players must brave the scorching sun on a critical mission to buy and deliver ice cream to Mom. You must hurry before it melts and avoid making Mom angry at all costs.'
        }
      ],
      did: [
        { th: 'ออกแบบเกมเพลย์', en: 'Gameplay Design' },
        { th: 'ออกแบบด่าน', en: 'Map Design' },
        { th: 'ออกแบบเสียง', en: 'Sound Design' }
      ],
      gameLink: { url: 'https://dxrksom.itch.io/itim-for-mom', label: { th: 'เล่นบน itch.io', en: 'Play on itch.io' } },
      links: [
        { label: 'Figma Design', url: 'https://www.figma.com/design/Kvo2zC1PJi1VDp4gXmeOYb/SUMMER-GAMEJAM-2026?node-id=0-1&t=Dv0RltRFuV9nRZqT-1' }
      ]
    },

    {
      id: 'no-im-not-a-fox',
      title: { th: 'No, I’m Not A Fox', en: 'No, I’m Not A Fox' },
      role: { th: 'เกมดีไซเนอร์ / ซาวด์ดีไซเนอร์', en: 'Game Designer / Sound Designer' },
      status: { th: 'เสร็จแล้ว', en: 'Done' },
      period: { th: '2026 · Global Game Jam 2026 Chiang Mai', en: '2026 · Global Game Jam 2026 Chiang Mai' },
      cover: 'images/no-im-not-a-fox-cover.webp',
      engine: 'Unity',
      tier: 'jam',
      card: 'images/no-im-not-a-fox-3.webp',
      focus: '40% 50%',
      genre: {
        th: 'เกมสยองขวัญแบบ point-and-click จับให้ได้ว่าลูกค้าคนไหนคือจิ้งจอกแปลงกาย',
        en: 'Point-and-click horror. Spot which customers are foxes in disguise.'
      },
      media: [
        { type: 'image', src: 'images/no-im-not-a-fox-1.webp' },
        { type: 'image', src: 'images/no-im-not-a-fox-2.webp' },
        { type: 'image', src: 'images/no-im-not-a-fox-3.webp' },
        { type: 'image', src: 'images/no-im-not-a-fox-4.webp' }
      ],
      description: [
        {
          th: 'No, I’m Not A Fox เป็นต้นแบบเกมสยองขวัญจิตวิทยาและ role-playing แบบ point-and-click สร้างในงาน Global Game Jam 2026: Chiang Mai ผู้เล่นรับบทคนย่างและเสิร์ฟอาหารในขบวนแห่จิ้งจอก Oji ช่วงเวลาที่วิญญาณโบราณออกมาเดินท่อง ต้องสังเกตลูกค้าให้ดีเพื่อหาจิ้งจอกที่แฝงตัวมา เสิร์ฟผิดออร์เดอร์ให้วิญญาณอาจถึงตาย',
          en: 'No, I’m Not A Fox is a point-and-click psychological horror and role-playing prototype created for the Global Game Jam 2026: Chiang Mai. You play as someone grilling and serving food during the Oji Fox Parade, a time when ancient spirits roam. You must carefully observe your customers to identify disguised foxes hidden among them. Serving the wrong order to a spirit could result in a fatal outcome.'
        }
      ],
      did: [
        { th: 'ออกแบบเกมเพลย์', en: 'Gameplay Design' },
        { th: 'ออกแบบเสียง', en: 'Sound Design' }
      ],
      gameLink: { url: 'https://dxrksom.itch.io/no-im-not-a-fox', label: { th: 'เล่นบน itch.io', en: 'Play on itch.io' } },
      links: [
        { label: 'Canva Design', url: 'https://canva.link/bdllzc62o443m9v' }
      ]
    },

    {
      id: 'autobahn',
      title: { th: 'Autobahn', en: 'Autobahn' },
      role: { th: 'เกมดีไซเนอร์ / ซาวด์ดีไซเนอร์', en: 'Game Designer / Sound Designer' },
      status: { th: 'เสร็จแล้ว', en: 'Done' },
      period: { th: '2025 · Thailand Summer Jam 2025', en: '2025 · Thailand Summer Jam 2025' },
      cover: 'images/autobahn-cover.webp',
      engine: 'Unity',
      tier: 'jam',
      card: 'images/autobahn-4.webp',
      focus: '55% 60%',
      genre: {
        th: 'เกมพัซเซิล 2D สายฮา เป็นช่างที่ต้องคอยซ่อมรถตลอดทริป',
        en: 'Comedic 2D puzzle sim. You are the mechanic on a road trip.'
      },
      media: [
        { type: 'image', src: 'images/autobahn-1.webp' },
        { type: 'image', src: 'images/autobahn-2.webp' },
        { type: 'image', src: 'images/autobahn-3.webp' },
        { type: 'image', src: 'images/autobahn-4.webp' }
      ],
      description: [
        {
          th: 'Autobahn เป็นเกมพัซเซิล-จำลองสถานการณ์ 2D สายฮา สร้างในงาน Thailand Summer Jam 2025 ผู้เล่นเป็นช่างซ่อมรถที่ต้องติดสอยห้อยตามไปทริปขับรถเที่ยว เพื่อคอยซ่อมรถตลอดทาง',
          en: 'Autobahn is a comedic 2D puzzle-simulation game created for the Thailand Summer Jam 2025. You play from the perspective of a car mechanic who must go along on a road trip specifically to fix cars along the way.'
        }
      ],
      did: [
        { th: 'ออกแบบเกมเพลย์', en: 'Gameplay Design' },
        { th: 'ออกแบบเสียง', en: 'Sound Design' }
      ],
      gameLink: { url: 'https://dxrksom.itch.io/autobahn', label: { th: 'เล่นบน itch.io', en: 'Play on itch.io' } },
      links: []
    }
  ],

  /* ---------- ช่องทางติดต่อ / Contact ----------
     แต่ละกลุ่ม = หัวข้อ + แถว (ไม่มีแถว = ไม่แสดงกลุ่ม)
     แถว: { label: 'ชื่อช่องทาง', value: 'ข้อความที่โชว์', url: 'ลิงก์' }  — ไม่ใส่ url = แถวธรรมดา กดไม่ได้ */
  contact: {
    lead: { th: 'เรื่องงาน ติดต่อทางอีเมลสะดวกที่สุด', en: 'Email is the best way to reach me about work.' },   // ✏️
    groups: [                                         // อีเมลในกลุ่มแรกจะเป็นแถวใหญ่บนสุด
      {
        title: { th: 'ติดต่องาน', en: 'For Work' },
        items: [
          { label: 'Email',    value: 'Phuree11@gmail.com',   url: 'mailto:Phuree11@gmail.com' },
          { label: 'Phone',    value: '+66 97 996 8141',      url: 'tel:+66979968141' },
          { label: 'LinkedIn', value: 'Phuree Sirikunchukit', url: 'https://www.linkedin.com/in/%E0%B8%A0%E0%B8%B9%E0%B8%A3%E0%B8%B5-%E0%B8%A8%E0%B8%B4%E0%B8%A3%E0%B8%B4%E0%B8%81%E0%B8%B8%E0%B8%A5%E0%B8%8A%E0%B8%B9%E0%B8%81%E0%B8%B4%E0%B8%88-205749341/' },
          { label: 'Itch.io',  value: 'phuree11.itch.io',     url: 'https://phuree11.itch.io/' }
        ]
      },
      {
        title: { th: 'ส่วนตัว', en: 'Personal' },
        items: [
          { label: 'Facebook', value: 'ภูรี ศิริกุลชูกิจ' },          // ✏️ ใส่ url ถ้าอยากให้กดได้
          { label: 'IG',       value: 'Phuree11',  url: 'https://www.instagram.com/phuree11/' },
          { label: 'Discord',  value: 'phuree' }
        ]
      }
    ]
  },

  /* ---------- ข้อความเมนู/ปุ่ม (ปกติไม่ต้องแก้) ---------- */
  ui: {
    nav:    { about: { th: 'เกี่ยวกับ', en: 'About' }, work: { th: 'ผลงาน', en: 'Work' }, contact: { th: 'ติดต่อ', en: 'Contact' } },
    hero:   { viewWork: { th: 'ดูผลงาน', en: 'View work' }, contactMe: { th: 'ติดต่อ', en: 'Get in touch' } },
    work:   { title: { th: 'ผลงาน', en: 'Work' }, empty: { th: 'ยังไม่มีผลงาน', en: 'No projects yet' }, jams: { th: 'เกมแจม', en: 'Game jams' }, view: { th: 'ดูผลงานนี้', en: 'View project' } },
    about:  { skills: { th: 'ทักษะ และผลงานที่ได้ใช้', en: 'Skills, and where I used them' }, tools: { th: 'เครื่องมือ', en: 'Tools' } },
    contact:{ title: { th: 'ติดต่อ', en: 'Get in touch' }, send: { th: 'ส่งอีเมล', en: 'Send email' } },
    detail: {
      role:      { th: 'บทบาท', en: 'Role' },
      status:    { th: 'สถานะ', en: 'Status' },
      period:    { th: 'ช่วงเวลา', en: 'Period' },
      team:      { th: 'ทีม', en: 'Team' },
      engine:    { th: 'เอนจิน', en: 'Engine' },
      did:       { th: 'สิ่งที่ผมทำ', en: 'What I did' },
      about:     { th: 'เกี่ยวกับเกม', en: 'About the game' },
      decisions: { th: 'เหตุผลการออกแบบ', en: 'Design decisions' },
      files:     { th: 'ไฟล์อื่นๆ', en: 'More files' },
      next:      { th: 'ผลงานถัดไป', en: 'Next project' },
      linkGame:  { th: 'เล่นเกม', en: 'Play the game' },
      image:     { th: 'รูป', en: 'Image' },
      video:     { th: 'วิดีโอ', en: 'Video' }
    }
  }
};
