# Icons Directory

This directory should contain the following icon files for the Chrome extension:

- `icon16.png` - 16x16 pixels (toolbar icon)
- `icon48.png` - 48x48 pixels (extension management page)
- `icon128.png` - 128x128 pixels (Chrome Web Store, installation)

## Creating Icons

You can create icons using any image editor. The icons should represent the encoding/base64 functionality.

Suggested design ideas:
- Binary/code symbol (e.g., "</>")
- Base64 text
- Encoding/lock symbol

## Tools to Create Icons

- **Online**: Use tools like Canva, Figma, or Photopea
- **Desktop**: GIMP, Photoshop, Sketch, or Inkscape (export to PNG)
- **Command line**: ImageMagick

Example using ImageMagick (if installed):
```bash
convert -size 16x16 xc:#4285f4 -font Arial -pointsize 12 -fill white -gravity center -annotate +0+0 "64" icon16.png
convert -size 48x48 xc:#4285f4 -font Arial -pointsize 32 -fill white -gravity center -annotate +0+0 "64" icon48.png
convert -size 128x128 xc:#4285f4 -font Arial -pointsize 96 -fill white -gravity center -annotate +0+0 "64" icon128.png
```

## Note

The extension will work without custom icons - Chrome will display a default icon placeholder.
