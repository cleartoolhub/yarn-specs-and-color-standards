# Yarn Physical Specifications & D65 CIELAB Color Calibration Reference

Clean-room, zero-GPL-contamination reference data covering **25 benchmark yarn lines across 12 brands** (skein weights, yardage/meterage, CYC weight categories, fiber blends, and hook sizes) plus **250 representative calibrated reference swatches (10 evenly spaced shades per line from our 1757-shade clean-room D65 CIELAB catalog)**.

> **Full 1,757-Shade Interactive Studio:** Need photo-to-yarn CIEDE2000 color matching across all 1,757 shades, blanket skein calculators with +10% dye-lot buffer, or 3D draped blanket previews? Use **[YarnGrid Studio](https://yarn.cleartoolhub.com)** ([Technical Dossier](https://cleartoolhub.com/workbenches/yarngrid/)).

## Calibration Methodology

Digital yarn matching often fails when naive averaging includes dark ply crevices, white backgrounds, or paper label bands. Our clean-room pipeline samples official yarn swatch photography using line-specific Regions of Interest (ROIs), computes the **55th-82nd luminance percentile median** to isolate true ply-top color, and converts calibrated sRGB coordinates into perceptual **D65 2-degree CIELAB (L*, a*, b*)** values.

## Dataset Inventory

| File | Records | Format | Contents |
| --- | :---: | :---: | --- |
| `data/yarn-lines.json` / `.csv` | 25 | JSON + CSV | Brand, line name, CYC weight class & number, skein weight (g), length (m / yd), fiber content, recommended hook (mm), and care instructions |
| `data/calibrated-color-samples.json` / `.csv` | 250 | JSON + CSV | Representative calibrated shade codes, official shade names, sRGB HEX, and D65 CIELAB (L*, a*, b*) coordinates for independent color-science benchmarking |

## Benchmark Preview: Yarn Line Physical Specs

| Brand & Line | Weight (CYC) | Skein (g) | Length (m / yd) | Fiber | Hook (mm) | Catalog Shades |
| --- | --- | --- | --- | --- | --- | --- |
| Stylecraft Special DK | DK (#3) | 100 | 295m / 322yd | Acrylic | 4 | 125 |
| Stylecraft Special Aran | Aran (#4) | 100 | 196m / 214yd | Acrylic | 5 | 51 |
| Stylecraft Special Chunky | Chunky (#5) | 100 | 144m / 157yd | Acrylic | 6 | 51 |
| Paintbox Yarns Simply DK | DK (#3) | 100 | 276m / 302yd | Acrylic | 4 | 85 |
| Paintbox Yarns Cotton DK | DK (#3) | 50 | 125m / 137yd | Cotton | 4 | 81 |
| Paintbox Yarns Simply Aran | Aran (#4) | 100 | 184m / 201yd | Acrylic | 5 | 65 |
| Red Heart Super Saver | Worsted (#4) | 198 | 333m / 364yd | Acrylic | 5.5 | 69 |
| Caron Simply Soft | Worsted (#4) | 170 | 288m / 315yd | Acrylic | 5 | 48 |
| Caron One Pound | Worsted (#4) | 454 | 742m / 812yd | Acrylic | 5 | 46 |
| Bernat Blanket | Super Bulky (#6) | 300 | 201m / 220yd | Chenille | 8 | 38 |
| Lion Brand Heartland | Worsted (#4) | 142 | 230m / 251yd | Acrylic | 6 | 56 |
| Lion Brand Pound of Love | Worsted (#4) | 454 | 932m / 1020yd | Acrylic | 5.5 | 52 |

## Benchmark Preview: Calibrated CIELAB Swatch Samples

| Brand & Line | Code | Shade Name | HEX | CIELAB (L*, a*, b*) | Family |
| --- | --- | --- | --- | --- | --- |
| Stylecraft Special DK | 1001 | White | `#E8E9E7` | 92.222, -0.69, 0.851 | White & Cream |
| Stylecraft Special DK | 1034 | Sherbet | `#B1E5E4` | 87.478, -16.749, -4.959 | Teal & Aqua |
| Stylecraft Special DK | 1084 | Magenta | `#C466AC` | 56.307, 46.588, -20.754 | Pink & Rose |
| Stylecraft Special DK | 1132 | Shrimp | `#FB7064` | 64.18, 52.243, 32.907 | Red |
| Stylecraft Special DK | 1302 | Denim | `#3B5877` | 36.443, -1.389, -20.906 | Blue |
| Stylecraft Special DK | 1723 | Tomato | `#9E2C17` | 36.242, 45.963, 39.356 | Red |
| Stylecraft Special DK | 1828 | Boysenberry | `#86294F` | 32.303, 42.885, -1.025 | Pink & Rose |
| Stylecraft Special DK | 1853 | Clementine | `#FCA646` | 75.086, 23.768, 60.501 | Orange & Terracotta |
| Stylecraft Special DK | 2178 | North Sea | `#5C808C` | 51.389, -9.505, -10.542 | Teal & Aqua |
| Stylecraft Special DK | 2194 | Honey Mix | `#A98447` | 57.457, 6.913, 37.929 | Orange & Terracotta |

## Quick Start

```bash
npm test
```

## Color Accuracy & License Note

Dye lots and monitor gamuts vary physically; always inspect physical yarn balls under daylight before buying bulk blanket quantities. Datasets in this repository are published under **CC BY-NC 4.0** (non-commercial research and personal craft tools welcome with attribution); validation scripts are MIT licensed.

## Report a Discontinued Shade or Spec Change

Notice a manufacturer changed skein yardage or retired a shade code? Open a structured **[Data Correction Issue](https://github.com/cleartoolhub/yarn-specs-and-color-standards/issues/new/choose)**.

---
Maintained by **[ClearToolHub](https://cleartoolhub.com)** | Live Color & Blanket Studio: **[https://yarn.cleartoolhub.com](https://yarn.cleartoolhub.com)**
