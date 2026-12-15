# Yumix reference measurements

The supplied Webflow Designer link identifies Yumix. The public [Yumix site](https://yumix.webflow.io/) renders the template without editor chrome. Playwright in desktop Chromium measured the published page at a scale factor of 1. The viewport matrix is 1920×1080, 1440×900, 1280×800, 1024×768, 768×1024, 430×932, 390×844 and 375×812. Widths describe CSS pixels.

## Homepage

At 1440px the fixed translucent header is 112px high with 32px vertical padding, a 148px logo area, a 1×20 divider and 32px navigation gaps. Content starts at x=120 in a 1240px wrapper with 20px gutters. The hero copy begins at y=221, spans 508px and uses Oswald 500 at 64/76.8 with −2.56px tracking. Figtree body text is 16/24. Primary actions are 56px high with an 8px radius. The desktop header CTA is 48px high. Dominant colors are #111418, #171717, #fffce4, #ffe100, #494b4d and white.

| Section | 1440 | 768 | 390 |
|---|---:|---:|---:|
| Hero | 678 | 533 | 844 |
| Categories | 802 | 1214 | 2074 |
| Promotions | 539 | 415 | 602 |
| Menu | 1407 | 1849 | 3172 |
| About | 949 | 1355 | 1526 |
| Features | 341 | 473 | 738 |
| Occasions | 846 | 1379 | 1717 |
| Testimonials | 952 | 849 | 797 |
| Gallery | 916 | 2941 | 1676 |
| FAQ | 898 | 822 | 1212 |
| Blog | 829 | 761 | 1670 |
| Instagram | 885 | 811 | 642 |
| Newsletter | 546 | 773 | 860 |
| Footer | 457 | 689 | 885 |

## Responsive and interaction observations

At 991px navigation collapses, at 767px the container narrows to 480px, and at 479px it narrows to 380px. The hero becomes at least one viewport tall and its background is cropped to the dark side. Header heights at 768 and 390 are 88 and 60px. Section padding changes from 100 to 80 to 60px. The link color fades to yellow over 0.5s. The mobile menu uses a 400ms slide. Primary buttons turn white, secondary buttons turn yellow, and image cards show a center arrow. There are staggered reveals, animated counters, a horizontally moving reel strip, lightboxes, a review carousel and expanding FAQ answers. Hidden elements can reset when Chromium temporarily resizes the viewport for a full-page capture.

## Page families

The main navigation contains Home, Menu, Food Categories, About, Blog and Contact Us. Menu and category listings have pagination. Category, dish and article detail routes are separate. The footer also exposes legal pages, style guide and 404. The menu banner at 1440 is 699px high with a 640×423 food montage. The category banner is 411px high. The About page begins with a 512px banner followed by features, introductory imagery, story, benefits and shared sections. The blog starts with a 468px banner. Contact uses a dark introductory section with an enquiry form. Measurements exclude Webflow platform chrome.
