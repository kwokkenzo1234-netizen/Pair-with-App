# Troubleshooting Animated Background

## ✅ Fixes Applied

1. **Z-index changed from -10 to -1** - May have been too low
2. **Shader brightness increased** - From 1.5x to 2.0x for better visibility
3. **Removed transparent clear color** - Now uses default rendering
4. **Fixed className** - Removed conflicting z-index classes

## 🔍 How to Debug

### Step 1: Check Browser Console
Open your browser's developer tools (F12) and check the Console tab for any errors:
- Look for WebGL errors
- Check for Three.js initialization errors
- Verify the component is mounting

### Step 2: Verify Canvas Element
1. Open DevTools (F12)
2. Go to Elements/Inspector tab
3. Search for `<canvas>` element
4. Check if it exists and has proper styling

### Step 3: Test with Simpler Version
If you still can't see it, try the test component:

```tsx
// In app/page.tsx, temporarily replace:
import AnimatedShaderBackground from "@/components/ui/animated-shader-background";
// with:
import AnimatedShaderBackground from "@/components/ui/animated-shader-background-test";
```

The test version has:
- Brighter, more visible colors
- Console logging for debugging
- Simpler shader for testing

### Step 4: Check Browser Compatibility
- Ensure WebGL is enabled in your browser
- Try a different browser (Chrome, Firefox, Edge)
- Check if hardware acceleration is enabled

### Step 5: Visual Inspection
1. Right-click on the page → Inspect
2. Find the `<main>` element
3. Look for a `<div>` with `ref` containing a `<canvas>`
4. Check if the canvas has dimensions (width/height > 0)

## 🐛 Common Issues

### Issue: Canvas exists but is black/empty
**Solution**: The shader might be too subtle. Try increasing brightness in the shader code.

### Issue: Canvas not visible at all
**Possible causes**:
- Z-index conflict with other elements
- Parent element has `overflow: hidden`
- Canvas is behind background color

**Solution**: Check the main element doesn't have conflicting styles.

### Issue: Performance problems
**Solution**: The shader is computationally intensive. On slower devices, it might not render smoothly.

## 🔧 Quick Fixes

### Make Background More Visible
Edit `components/ui/animated-shader-background.tsx`:

```glsl
// Line ~100, change:
gl_FragColor = o * 2.0; // Increase this number (try 3.0 or 4.0)
```

### Change Z-Index
If content is covering the background:

```tsx
// In app/page.tsx, change all sections from:
className="relative z-10 ..."
// to:
className="relative z-20 ..."
```

### Add Background Opacity
To make it more visible against dark backgrounds:

```tsx
// In the shader, change the alpha:
gl_FragColor = vec4(o.rgb * 2.0, 0.9); // Add alpha channel
```

## 📝 Next Steps

1. **Refresh your browser** (Ctrl+Shift+R or Cmd+Shift+R)
2. **Check the console** for any errors
3. **Try the test component** if the main one doesn't work
4. **Report what you see** in the console

The background should now be more visible with the fixes applied!


