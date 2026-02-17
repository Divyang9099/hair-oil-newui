import os
import numpy as np
import cv2
from PIL import Image, ImageEnhance, ImageFilter

def process_favicon_v3(input_path, output_dir):
    print(f"Processing favicon V3 (Visibility Booster) from: {input_path}")
    
    # Load with OpenCV for smart processing
    img_cv = cv2.imread(input_path, cv2.IMREAD_UNCHANGED)
    if img_cv is None:
        print("Failed to load image via OpenCV")
        return

    # 1. TIGHT CROP (Remove all transparency)
    # Extract Alpha channel
    if img_cv.shape[2] == 4:
        alpha = img_cv[:, :, 3]
        points = cv2.findNonZero(alpha)
        x, y, w, h = cv2.boundingRect(points)
        # Crop tight
        img_cv = img_cv[y:y+h, x:x+w]
    
    # 2. ENHANCE DETAILS (Thicken the tree lines)
    # The tree is likely lighter than the background (Gold vs Dark Green).
    # We can use 'Unsharp Mask' technique but stronger.
    
    # Convert to PIL for quality resizing and color enhancement
    img_pil = Image.fromarray(cv2.cvtColor(img_cv, cv2.COLOR_BGRA2RGBA))
    
    # 3. Enhance Color/Brightness
    # Make the Green lighter/more vibrant so it's not "Black" at small size.
    # Make the Gold brighter.
    
    enhancer = ImageEnhance.Brightness(img_pil)
    img_pil = enhancer.enhance(1.2) # 20% Brighter
    
    enhancer = ImageEnhance.Contrast(img_pil)
    img_pil = enhancer.enhance(1.4) # 40% More Contrast (High contrast is key for small icons)
    
    enhancer = ImageEnhance.Color(img_pil)
    img_pil = enhancer.enhance(1.5) # 50% More Saturation (Make the Gold POP)
    
    # 4. Generate Sizes
    # For 16x16, we need extreme sharpening.
    
    def save_icon(size, filename):
        # Resize with Lanczos (Best downscaling)
        resized = img_pil.resize((size, size), Image.Resampling.LANCZOS)
        
        # Apply sharpening based on size
        if size <= 32:
             # Strong sharpening for small icons to keep lines visible
             resized = resized.filter(ImageFilter.UnsharpMask(radius=1.5, percent=150, threshold=3))
        
        out_path = os.path.join(output_dir, filename)
        resized.save(out_path)
        print(f"Saved {filename}")
        return resized

    # Generate standard set
    icon_16 = save_icon(16, 'favicon-16x16.png')
    icon_32 = save_icon(32, 'favicon-32x32.png')
    save_icon(192, 'android-chrome-192x192.png')
    save_icon(180, 'apple-touch-icon.png')
    
    # Generic favicon.png (using 32 for compatibility or 192?)
    # Let's use 32 for the generic file to manage file size/cache, or 48.
    icon_32.save(os.path.join(output_dir, 'favicon.png'))
    
    # ICO
    # We combine the sharpened 16 and 32 versions
    icon_48 = save_icon(48, 'favicon-48-temp.png')
    icon_64 = save_icon(64, 'favicon-64-temp.png')
    
    img_pil.save(os.path.join(output_dir, 'favicon.ico'), sizes=[(16,16), (32,32), (48,48), (64,64)])
    
    # Clean up temps
    if os.path.exists(os.path.join(output_dir, 'favicon-48-temp.png')):
        os.remove(os.path.join(output_dir, 'favicon-48-temp.png'))
    if os.path.exists(os.path.join(output_dir, 'favicon-64-temp.png')):
        os.remove(os.path.join(output_dir, 'favicon-64-temp.png'))

if __name__ == "__main__":
    base_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    input_file = os.path.join(base_dir, 'public', 'favicon (2).png')
    public_dir = os.path.join(base_dir, 'public')
    
    if os.path.exists(input_file):
        process_favicon_v3(input_file, public_dir)
    else:
        print(f"Input file not found: {input_file}")
