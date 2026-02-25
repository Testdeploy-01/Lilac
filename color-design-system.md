# Lilac — Color Design System

ระบบสีอ้างอิงสำหรับโปรเจกต์ Lilac — AI Second Brain

---

## 🟣 Primary — สีหลัก
สีหลักของแบรนด์ Lilac ใช้สื่อถึงความสงบ สร้างสรรค์ และความเป็น AI

| Token | Light Mode | Dark Mode | Usage |
| :--- | :--- | :--- | :--- |
| `--primary-ultra-light` | `#F8F5FF` | `#1A1528` | Hover state, Input bg |
| `--primary-light` | `#EDE5FA` | `#2A2142` | Badge, Chip bg |
| `--primary` | `#B098EA` | `#B39DDB` | Accent หลัก, Icon active |
| `--primary-dark` | `#7B61C4` | `#D1C4E9` | Text สำคัญ, ปุ่ม active |
| `--primary-darker` | `#4A3B8C` | `#EDE7F6` | Deep accent, Auth banner |

## 🪄 Gradients — สีไล่ระดับ
Gradient สองแบบสำหรับปุ่มหลัก, avatar AI, logo และ banner

| Token | Light Mode | Dark Mode | Usage |
| :--- | :--- | :--- | :--- |
| `--primary-gradient` | `135deg, #B098EA → #8B6FD8` | `135deg, #9575CD → #5E35B1` | ปุ่มหลัก, Avatar AI, โลโก้, User chat bubble |
| `--primary-gradient-deep` | `135deg, #7B61C4 → #4A3B8C` | `135deg, #5E35B1 → #311B92` | Hero banner, Auth background, Prominent |

## 🏷️ Category Colors (Semantic) — สีแยกหมวดหมู่
Semantic color สำหรับแต่ละ module

| Category | Token | Light | Dark | Background Token | BG Light | BG Dark |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **📚 Study** | `--cat-study` | `#6C5CE7` | `#9575CD` | `--cat-study-bg` | `#EDEAFF` | `rgba(149, 117, 205, 0.12)` |
| **💰 Finance** | `--cat-finance` | `#E17055` | `#FF8A65` | `--cat-finance-bg` | `#FFEAE5` | `rgba(255, 138, 101, 0.1)` |
| **🌿 General** | `--cat-general` | `#00B894` | `#4DD0E1` | `--cat-general-bg` | `#E0FBF3` | `rgba(77, 208, 225, 0.1)` |

## ⭐ Accent — สีเน้นพิเศษ
ใช้เฉพาะ PRO badge, ดาวเด่น, premium element

| Token | Light Mode | Dark Mode | Usage |
| :--- | :--- | :--- | :--- |
| `--accent-gold` | `#F5A623` | `#FFB74D` | PRO badge, ไอคอนดาว |
| `--accent-gold-bg` | `#FFF3E0` | `rgba(255, 183, 77, 0.15)` | PRO badge background |

*Note: ค่า --accent-gold ใน dark mode อ้างอิงจาก `.premium-tier` ในไฟล์ styles.css*

## 🔤 Text Scale — สีตัวอักษร
ลำดับสีข้อความ 3 ระดับ

| Token | Light Mode | Dark Mode | Usage |
| :--- | :--- | :--- | :--- |
| `--text-main` | `#2D2B3A` | `#ECEAF4` | หัวข้อ, ข้อความหลัก |
| `--text-secondary` | `#7A7892` | `#B0AECA` | คำอธิบาย, metadata |
| `--text-muted` | `#A9A6BE` | `#6E6B86` | Placeholder, timestamp |

## 📱 Surface & Background — สีพื้นหลัง
| Token | Light Mode | Dark Mode | Usage |
| :--- | :--- | :--- | :--- |
| `--bg-main` | `#F6F4FB` | `#0D0B14` | พื้นหลังแอป |
| `--bg-card` | `rgba(255, 255, 255, 0.85)` | `rgba(22, 18, 35, 0.92)` | Glassmorphism card |
| `--white` | `#FFFFFF` | `#161224` | AI bubble, Content card |

## ⚠️ Status Colors — สีสถานะ
| Status | Token | Light | Dark | Usage |
| :--- | :--- | :--- | :--- | :--- |
| **Error** | `--error` | `#E53935` | `#EF5350` | OTP ผิด, Input invalid |
| **Error BG** | `--error-bg` | `#FFEAEA` | `rgba(239, 83, 80, 0.1)` | Error card background |
| **Success** | `--cat-general` | `#00B894` | `#4DD0E1` | Check mark, Login success |
| **Warning** | N/A | `#E17055` | `#FFB74D` | Alert badge, Offline warning |

---
*อ้างอิงจาก `.dark-theme` ในไฟล์ `styles.css` ของโปรเจกต์ Lilac Design*
