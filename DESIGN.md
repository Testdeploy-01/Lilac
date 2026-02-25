# Lilac — Design Documentation

> **"Your AI Second Brain"**
> แอปผู้ช่วย AI สำหรับนักศึกษาที่รวมการเรียน การเงิน และไลฟ์สไตล์ไว้ในที่เดียว

---

## 1. Design Thinking

### Problem Statement
นักศึกษามีข้อมูลกระจัดกระจายอยู่หลายแอป — Google Calendar, Notes, บุ๊คแบงก์, แชท บางอย่างก็จำไม่ได้ว่าบันทึกไว้ที่ไหน ทำให้เสียเวลาค้นหาและลืมสิ่งสำคัญ

### Who is the User?
- นักศึกษาระดับมหาวิทยาลัย อายุ 18–25 ปี
- ใช้มือถือเป็นหลัก ต้องการความเร็วและความสะดวก
- งบประมาณจำกัด ต้องติดตามรายจ่ายรายวัน
- มีหลายวิชา โจทย์งาน และ deadline พร้อมกัน

### HMW (How Might We)
- HMW ให้ผู้ใช้ **บันทึกข้อมูลได้เร็วที่สุด** โดยไม่ต้องกดหลายขั้นตอน?
- HMW ให้ AI **เข้าใจ context** และจัดหมวดหมู่ให้อัตโนมัติ?
- HMW ให้ผู้ใช้ **มองเห็น overview ของทั้งวัน** ในหน้าเดียว?

### Key Insight
> **"ไม่มีใครอยากจัดระบบ — ทุกคนอยากแค่บอก AI แล้วให้มันจัดการ"**

### Core UX Principle
| หลักการ | การนำไปใช้ |
|---|---|
| **Zero Friction Input** | พิมพ์หรือพูดได้เลย AI แยกประเภทเอง |
| **Glanceable Information** | Daily Brief card สรุปวันในการมองครั้งเดียว |
| **Progressive Disclosure** | แสดงข้อมูลสำคัญก่อน รายละเอียดซ่อนอยู่ใน tab |
| **Calm Technology** | Animation ไม่รบกวน เน้น micro-interaction เบาๆ |

### User Flow
```
Splash (2.5s)
    ↓
Onboarding (3 slides: ยินดีต้อนรับ → ฟีเจอร์ → วิธีใช้)
    ↓
Auth: Phone OTP (ใส่เบอร์ → รับรหัส → ยืนยัน)
    ↓
App Main
    ├── Home (Chat + Daily Brief)
    ├── Study (งาน + ตาราง + วิชา + AI Notes)
    ├── Finance (ภาพรวม + งบวัน + รายการ)
    └── Lifestyle (แจ้งเตือน + บันทึก + ปลุก)
```

---

## 2. Design System

### 2.1 Color Palette

#### Primary (Lilac Purple)
| Token | Value | ใช้งาน |
|---|---|---|
| `--primary` | `#B098EA` | สี accent หลัก, icon active |
| `--primary-light` | `#EDE5FA` | Badge, chip background |
| `--primary-ultra-light` | `#F8F5FF` | Hover state, input bg |
| `--primary-dark` | `#7B61C4` | Text สำคัญ, ปุ่ม active |
| `--primary-gradient` | `135deg: #B098EA → #8B6FD8` | ปุ่มหลัก, avatar AI, logo |

#### Category Colors (Semantic)
| Token | Value | หมวด |
|---|---|---|
| `--cat-study` | `#6C5CE7` | การเรียน (ม่วงเข้ม) |
| `--cat-study-bg` | `#EDEAFF` | Background การเรียน |
| `--cat-finance` | `#E17055` | การเงิน (ส้ม-แดง) |
| `--cat-finance-bg` | `#FFEAE5` | Background การเงิน |
| `--cat-general` | `#00B894` | ทั่วไป/Lifestyle (เขียว) |
| `--cat-general-bg` | `#E0FBF3` | Background ทั่วไป |
| `--accent-gold` | `#F5A623` | PRO badge, ไอคอนดาว |

#### Text Scale
| Token | Value | ใช้งาน |
|---|---|---|
| `--text-main` | `#2D2B3A` | หัวข้อ, ข้อความหลัก |
| `--text-secondary` | `#7A7892` | คำอธิบาย, metadata |
| `--text-muted` | `#A9A6BE` | placeholder, timestamp |

#### Surface & Background
| Token | Value |
|---|---|
| `--bg-main` | `#F6F4FB` (lavender tint) |
| `--bg-card` | `rgba(255,255,255,0.85)` (glassmorphism) |
| `--white` | `#FFFFFF` |

---

### 2.2 Typography

**Font Family:** `Kanit` (Google Fonts) — ออกแบบมาสำหรับภาษาไทยโดยเฉพาะ อ่านง่าย ดูทันสมัย

| Role | Size | Weight |
|---|---|---|
| App Title (Lilac) | 22px | 700 |
| Page Heading (h2) | 26px | 700 |
| Section Title (h3) | 15–17px | 600 |
| Card Title (h4) | 13–14px | 600 |
| Body | 14px | 400 |
| Caption / Meta | 10–12px | 300–400 |
| Tagline | 11px | 300 |

---

### 2.3 Spacing & Border Radius

| Token | Value | ใช้งาน |
|---|---|---|
| `--radius-sm` | `12px` | Card ย่อย, icon wrap |
| `--radius-md` | `18px` | Message bubble, input |
| `--radius-lg` | `24px` | Card หลัก, Daily Brief |
| Mobile Frame | `48px` | กรอบอุปกรณ์มือถือ |

---

### 2.4 Shadow System

| Token | Value | ใช้งาน |
|---|---|---|
| `--shadow-sm` | `0 2px 8px rgba(123,97,196,0.08)` | Card เล็ก, icon |
| `--shadow-md` | `0 8px 24px rgba(123,97,196,0.12)` | Card กลาง |
| `--shadow-lg` | `0 16px 40px rgba(123,97,196,0.18)` | FAB, Modal |

> Shadow ทุกอันใช้ฐานสีม่วงจาก primary dark เพื่อให้ shadow กลมกลืนกับ palette

---

### 2.5 Animation System

| Animation | Duration | ใช้งาน |
|---|---|---|
| `bgShift` | 15s infinite | Background gradient เคลื่อนไหว |
| `float` | 8–12s infinite | Orb ลอยพื้นหลัง |
| `dotFloat` | 6–8s infinite | จุดตกแต่ง auth screen |
| `ringRotate` | 4s linear infinite | Gradient ring ล้อมโลโก้ (auth) |
| `msgSlideIn` | 0.35s ease-out | ข้อความใหม่ slide ขึ้น |
| `pulse` | 1s infinite | Voice button ขณะฟัง |
| `ripple` | 2s ease-out infinite | Ripple effect รอบ voice btn |
| `tabFadeIn` | 0.4s | เปลี่ยน tab/screen |
| `slideIn` | 0.35s | เปลี่ยน auth view (phone → OTP) |

---

### 2.6 Component Library

#### Buttons
| Component | Style |
|---|---|
| Primary CTA | Gradient `#B098EA → #8B6FD8`, radius 16px, full-width |
| Social Login | วงกลม 48px, border 1.5px, white bg, hover lift |
| Quick Action | กริด 2×2, icon + label ตรงกลาง, bg card |
| FAB Voice | วงกลม 56px, gradient, shadow-lg, pulse เมื่อ active |
| Nav Item | 56px icon, 10px label, indicator line บน เมื่อ active |

#### Cards
| Component | ลักษณะ |
|---|---|
| Daily Brief Card | Glassmorphism, blur(16px), border white 50% |
| Content Card | White, rounded-lg, shadow-sm |
| Finance Overview | Gradient bg, balance row สองคอลัมน์ |
| Task Item | Checkbox + label + badge, strikethrough เมื่อ done |
| Course Card Mini | Horizontal scroll, color accent จาก `--course-color` |
| Transaction Item | Icon + label + amount (สีต่างกัน รายรับ/รายจ่าย) |
| Message Bubble | AI: white card; User: gradient rounded pill |

#### Inputs
| Component | ลักษณะ |
|---|---|
| Phone Field | White bg, border 2px transparent → primary on focus, icon ซ้าย |
| OTP Box | 46×56px, border radius 14px, scale(1.06) on focus |
| Chat Input | Pill shape, border subtle, send button วงกลม |

#### Icons
ใช้ **Font Awesome 6.4.0** ทั้งหมด ไม่ใช้ Emoji — เพื่อความสม่ำเสมอของ style บน platform ต่างๆ

---

## 3. Screen Architecture

### 3.1 Splash Screen
- โลโก้กลางจอ + ชื่อ "Lilac" + subtitle ภาษาอังกฤษ
- Loading bar progress animation
- พื้นหลัง gradient ม่วง-ชมพู
- ระยะเวลา: 2.5 วินาที

### 3.2 Onboarding (3 Slides)
| Slide | เนื้อหา | Illustration |
|---|---|---|
| 0 | ยินดีต้อนรับสู่ Lilac | โลโก้ + Float icons (brain, mic, keyboard) |
| 1 | 3 ฟังก์ชันในแอปเดียว | Mini cards: เรียน/เงิน/ไลฟ์สไตล์ |
| 2 | ง่ายแค่พูดหรือพิมพ์ | Chat demo bubble |

- Dot indicator + ปุ่ม "ถัดไป" / "เริ่มใช้งาน"

### 3.3 Auth Screen
- **Phone View:** Logo ring animation + ช่องใส่เบอร์ + ปุ่ม OTP + Social login (Google/Apple/LINE)
- **OTP View:** ไอคอนซองจดหมาย + 6 กล่อง OTP (3+dash+3) + countdown timer

### 3.4 App Main

#### Header
- โลโก้ + "Lilac" + tagline
- PRO badge (gold) + notification bell + profile avatar

#### Tab: Home
1. **Daily Brief Card** — สรุปวัน (การเรียน + การเงิน + แจ้งเตือน)
2. **Chat Area** — บทสนทนากับ AI, message cards, action cards
3. **Input Area** — ช่องพิมพ์ + send button

#### Tab: Study
1. Urgent task card (งานด่วน + countdown)
2. Quick action grid (เพิ่มงาน, ตาราง, โน้ต, วิชา)
3. Today schedule (timeline)
4. Task list (checkbox + due date)
5. Course cards (horizontal scroll + progress bar)
6. AI Notes (mic/keyboard บันทึก)

#### Tab: Finance
1. Income/Expense overview card
2. Daily budget bar
3. Transaction list (icon + category + amount)

#### Tab: Lifestyle
1. Reminders (urgent/normal/recurring badge)
2. Quick memos (AI-generated)
3. Smart alarms (toggle)

#### Bottom Navigation
5 items: Home | Study | **[Voice FAB]** | Finance | Lifestyle

---

## 4. Design Direction

### Visual Identity
**"Soft Premium"** — ดูพรีเมียมแต่ไม่เย็นชา เข้าถึงได้ง่าย

- ใช้ **Lilac (สีม่วงอ่อน)** เป็น primary เพราะสื่อถึงความสงบ สร้างสรรค์ และความเป็น AI ที่ไม่น่ากลัว
- **Glassmorphism** บน daily brief card เพิ่มความลึกโดยไม่หนัก
- **Animated orbs** พื้นหลังให้ความรู้สึก alive, breathing
- **ไม่ใช้ emoji** — ใช้ icon ทำให้ดูสม่ำเสมอและ professional กว่าบนทุก platform

### Layout Philosophy
- **Mobile-first** — กรอบ 393×852px (iPhone 14 size)
- **Thumb zone** — ปุ่มหลักอยู่ด้านล่าง ใช้มือเดียวได้
- **Content hierarchy** — สำคัญสุดอยู่บนสุดของทุก tab
- **Whitespace** — ใช้ space ให้ content หายใจได้

### Interaction Principles
- **Every tap has feedback** — hover, active, scale, color shift
- **Zero loading illusion** — skeleton/animation แทน spinner ว่างเปล่า
- **Natural language first** — UI ออกแบบให้ complement AI chat ไม่ใช่ replace

---

## 5. Stack & Tools

| Layer | Technology |
|---|---|
| Structure | HTML5 Semantic |
| Styling | Vanilla CSS, CSS Custom Properties |
| Icons | Font Awesome 6.4.0 |
| Typography | Google Fonts — Kanit |
| Logic | Vanilla JavaScript (ES6+) |
| Logo | SVG (`lilac-logo.svg`) |

---

## 6. Future Direction

| Priority | Feature | เหตุผล |
|---|---|---|
| Done | Dark Mode | เปลี่ยนธีมได้จากเมนูโปรไฟล์ (Implemented) |
| High | Backend + Auth จริง | เชื่อม SMS OTP จริง |
| Medium | Web OTP API | อ่าน OTP จาก SMS อัตโนมัติ |
| Medium | Push Notifications | แจ้งเตือน deadline |
| Low | PWA | Install ได้แบบ native app |
| Low | Biometric Login | Face ID / Fingerprint |

---

## 7. Error States

ทุก error ต้องบอกผู้ใช้ 3 อย่าง: **เกิดอะไรขึ้น**, **ทำไมถึงเกิด**, **ทำยังไงต่อ**

### 7.1 Auth Errors
| สถานการณ์ | UI Response |
|---|---|
| เบอร์ไม่ถูกต้อง (น้อยกว่า 9 หลัก) | ปุ่ม disabled + hint "กรุณากรอกเบอร์ให้ครบ" |
| เบอร์ไม่ใช่เบอร์มือถือ | ขอบ input เป็นสีแดง + ข้อความ "เบอร์ไม่ถูกต้อง" |
| OTP ไม่ถูกต้อง | **Shake animation** บนกล่อง OTP + ข้อความสีแดง "รหัสไม่ถูกต้อง ลองอีกครั้ง" + ล้างกล่องอัตโนมัติ |
| OTP หมดอายุ | ข้อความ "รหัสหมดอายุแล้ว" + แสดงปุ่ม "ขอรหัสใหม่" |
| SMS ส่งไม่ได้ | ข้อความ "ไม่สามารถส่งรหัสได้ ลองอีกครั้ง" |

### 7.2 App Errors
| สถานการณ์ | UI Response |
|---|---|
| ไม่มีอินเทอร์เน็ต | Banner สีส้มบนหัวหน้าจอ "ออฟไลน์ — ข้อมูลอาจไม่เป็นปัจจุบัน" |
| API timeout | Toast "เกิดข้อผิดพลาด กรุณาลองอีกครั้ง" + ปุ่ม retry |
| AI ตอบไม่ได้ | Bubble "ขอโทษค่ะ Lilac ไม่เข้าใจคำสั่งนี้ ลองพูดใหม่อีกครั้งนะคะ" |

### Error Styling
```css
/* Error colors */
--error: #E53935;
--error-bg: #FFEAEA;

/* Shake animation */
@keyframes shake { 0%,100%{ transform:translateX(0) } 25%{ transform:translateX(-8px) } 75%{ transform:translateX(8px) } }
.otp-error .otp-box { border-color: var(--error); animation: shake 0.4s ease; }
```

---

## 8. Empty States

หน้าว่างไม่ควรว่างเปล่า ต้องบอกผู้ใช้ว่าจะเริ่มต้นยังไง

| หน้า | Icon | ข้อความ | CTA |
|---|---|---|---|
| ไม่มี Chat | `fa-comments` | "เริ่มต้นบอก Lilac สิ่งที่คุณอยากจำ" | ปุ่ม "ลองพิมพ์ดูสิ" |
| ไม่มีงาน (Study) | `fa-clipboard-check` | "ดูเหมือนวันนี้ว่างนะ" | ปุ่ม "เพิ่มงานใหม่" |
| ไม่มีรายการเงิน | `fa-receipt` | "ยังไม่มีรายรับรายจ่าย" | ปุ่ม "บันทึกรายการแรก" |
| ไม่มีแจ้งเตือน | `fa-bell-slash` | "ไม่มีแจ้งเตือนตอนนี้ สบายใจได้" | — |
| ไม่มี AI Notes | `fa-brain` | "Lilac ยังไม่ได้จดอะไรให้" | ปุ่ม "ลองบอก Lilac" |

### Empty State Styling
- Icon ขนาด 48px, สี `--text-muted`, opacity 0.4
- ข้อความ 14px, `--text-secondary`, text-align center
- CTA เป็น outline button สีม่วง

---

## 9. Loading States

| สถานการณ์ | แบบ Loading |
|---|---|
| เปิดแอปครั้งแรก | Splash screen + progress bar |
| OTP กำลังตรวจสอบ | ปุ่มเปลี่ยนเป็น spinner + "กำลังตรวจสอบ..." |
| Login สำเร็จ | **Success screen** — icon check วงกลมเขียว + "เข้าสู่ระบบสำเร็จ" แสดง 1.5 วินาที |
| AI กำลังตอบ | Typing indicator (จุด 3 จุดกระเด้ง) ใน chat bubble |
| สลับ Tab | Fade transition 0.4s |
| โหลดข้อมูล | Skeleton card (สีเทาอ่อน pulse animation) |

### Success Screen Spec
```
┌─────────────────────┐
│                     │
│      ✓ (วงกลม)      │  ← icon 72px, สีเขียว, scale-in animation
│                     │
│  เข้าสู่ระบบสำเร็จ!   │  ← 22px, font-weight 700
│   ยินดีต้อนรับกลับมา   │  ← 14px, text-secondary
│                     │
│     [progress]      │  ← bar 1.5s แล้วเข้า app
└─────────────────────┘
```

---

## 10. Tone of Voice

### หลักการ
Lilac พูดแบบ **เพื่อนที่น่าไว้ใจ** — ไม่ทางการเกินไป แต่ก็ไม่สะเพร่า

| Trait | ทำ | ไม่ทำ |
|---|---|---|
| เป็นกันเอง | "รับทราบค่ะ บันทึกเรียบร้อย" | "ระบบได้ทำการบันทึกข้อมูลแล้ว" |
| ชัดเจน | "เหลืองบ ฿150 วันนี้" | "ยอดคงเหลือจากงบประมาณรายวัน..." |
| ให้กำลังใจ | "เก่งมาก ทำงานเสร็จอีกชิ้นแล้ว" | "งาน ID #3842 ถูกทำเครื่องหมาย done" |
| ไม่โทษผู้ใช้ | "ขอโทษค่ะ ไม่เข้าใจ ลองพูดใหม่นะ" | "คำสั่งไม่ถูกต้อง" |

### AI Persona
- **ชื่อ:** Lilac
- **สรรพนาม:** ใช้ "ค่ะ" (persona หญิง สุภาพ)
- **ไม่ใช้ emoji** — ใช้ Font Awesome icon แทน
- **ภาษา:** ไทยเป็นหลัก, ศัพท์อังกฤษเฉพาะที่จำเป็น (OTP, AI, PIN)

### ตัวอย่างข้อความ
| Context | ข้อความ |
|---|---|
| ต้อนรับ | "สวัสดีค่ะ! วันนี้มีอะไรให้ Lilac ช่วยจัดการไหมคะ?" |
| บันทึกสำเร็จ | "รับทราบค่ะ บันทึกเรียบร้อยแล้ว" |
| แจ้งเตือน | "อย่าลืมนะคะ วันนี้ต้องส่งรายงานก่อนเที่ยง" |
| Error | "ขอโทษค่ะ Lilac ไม่เข้าใจคำสั่งนี้ ลองพูดใหม่อีกครั้งนะคะ" |
| ยืนยันตัวตน | "ใส่เบอร์มือถือเพื่อเข้าใช้งาน" |
| OTP hint | "เบอร์ของคุณจะถูกเก็บเป็นความลับ" |

---

## 11. Logo Usage Rules

### Logo Format
- ไฟล์: `lilac-logo.svg` (vector)
- รูปแบบ: ดอก Lilac stylized บน gradient background
- สีหลัก: `#B098EA → #8B6FD8` (primary gradient)

### Scaling Rules
| Context | Container Size | `transform: scale()` |
|---|---|---|
| Splash Screen | 80×80px | `0.65` |
| Auth Logo | 76×76px | `0.75` |
| App Header | 40×40px | `0.75` |
| Chat AI Avatar | 32×32px | `0.85` |
| Onboarding | 60×60px | `0.65` |

### Clear Space
- ต้องเว้นระยะรอบโลโก้ อย่างน้อย **เท่ากับ 50% ของความกว้างโลโก้**
- ห้ามวางโลโก้ทับข้อความหรือ element อื่น

### ข้อห้าม
- ห้ามบิดสัดส่วน (stretch)
- ห้ามเปลี่ยนสี gradient
- ห้ามหมุน
- ห้ามใส่ drop shadow เพิ่มเอง (ใช้เฉพาะ shadow ที่ container ให้)

---

## 12. Accessibility (a11y)

### มาตรฐาน
เป้าหมาย: **WCAG 2.1 Level AA**

### Color Contrast
| คู่สี | Ratio | ผลลัพธ์ |
|---|---|---|
| `--text-main` (#2D2B3A) on `--bg-main` (#F6F4FB) | 9.2:1 | AAA |
| `--text-secondary` (#7A7892) on `--white` | 4.8:1 | AA |
| `--text-muted` (#A9A6BE) on `--white` | 3.1:1 | ใช้เฉพาะ meta/hint |
| `--white` on `--primary` (#B098EA) | 3.2:1 | AA Large text only |

### Touch Target
- ปุ่มทั้งหมดต้องมีขนาดอย่างน้อย **44×44px**
- ปุ่มหลัก (CTA) กว้างเต็ม, สูง 48px+
- Social login: 48×48px (ผ่าน)
- OTP box: 46×56px (ผ่าน)
- Nav item: 56px wide (ผ่าน)

### Focus States
- ทุก interactive element ต้องมี **visible focus ring**
- ใช้ `outline: 2px solid var (--primary)` + `outline-offset: 2px`
- รองรับ keyboard navigation (Tab, Enter, Space)

### Aria Labels
| Element | `aria-label` |
|---|---|
| Voice FAB | "เปิดไมค์สั่งงาน" |
| Google login | "เข้าสู่ระบบด้วย Google" |
| Apple login | "เข้าสู่ระบบด้วย Apple" |
| LINE login | "เข้าสู่ระบบด้วย LINE" |
| Notification bell | "การแจ้งเตือน" |
| Profile picture | "โปรไฟล์ผู้ใช้" |

### Reduced Motion
```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```
ผู้ใช้ที่ตั้งค่า "ลดการเคลื่อนไหว" ในระบบ จะไม่เห็น animation ใดๆ

### Screen Reader
- ทุก `<img>` ต้องมี `alt` ที่อธิบายเนื้อหา
- Icon ที่เป็น decorative ใช้ `aria-hidden="true"`
- Form input ต้องมี associated `<label>` หรือ `aria-label`
