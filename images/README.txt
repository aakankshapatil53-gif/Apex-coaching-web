Place your image assets here with these exact filenames:

- logo.png        -> Institute logo (transparent PNG, ~200x200px recommended)
- favicon.png      -> Browser tab icon (32x32px or 64x64px)
- og-banner.jpg     -> Social media share preview image (1200x630px)

Until you add these, the website will automatically show placeholder
images so nothing breaks.

All other images used across the site (hero, courses, gallery, faculty,
toppers, testimonials) are currently loaded from Unsplash via direct URLs
inside index.html. For production, replace these Unsplash URLs with your
own photographs by:
1. Adding your photos to this /images/ folder
2. Updating the corresponding <img src="..."> paths in index.html to
   point to "images/your-photo-name.jpg"
