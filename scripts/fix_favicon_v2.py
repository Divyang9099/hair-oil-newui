import os
import numpy as np
from PIL import Image, ImageDraw, ImageEnhance, ImageFilter

def create_optimal_favicon(input_path, output_dir):
    print(f"Optimizing favicon from: {input_path}")
    
    try:
        img = Image.open(input_path).convert("RGBA")
        
        # 1. Trim Transparency / White Space
        # Check alpha first
        bbox = img.getbbox()
        if bbox:
            img = img.crop(bbox)
        
        # Check if contents are smaller than image (padding)
        # Convert to numpy to find non-transparent pixels
        arr = np.array(img)
        # Find alpha > 0
        alphas = arr[:, :, 3]
        rows = np.any(alphas > 10, axis=1)
        cols = np.any(alphas > 10, axis=0)
        
        if np.any(rows) and np.any(cols):
            rmin, rmax = np.where(rows)[0][[0, -1]]
            cmin, cmax = np.where(cols)[0][[0, -1]]
            # Add 2px padding if possible
            rmin = max(0, rmin - 2)
            rmax = min(img.height, rmax + 3)
            cmin = max(0, cmin - 2)
            cmax = min(img.width, cmax + 3)
            img = img.crop((cmin, rmin, cmax, rmax))
            
        # 2. Make Square (Center) with max size
        dim = max(img.width, img.height)
        square_img = Image.new('RGBA', (dim, dim), (0, 0, 0, 0))
        offset = ((dim - img.width) // 2, (dim - img.height) // 2)
        square_img.paste(img, offset)
        img = square_img
        
        # 3. Enhance Visibility for Small Sizes
        # Increase Contrast slightly
        enhancer = ImageEnhance.Contrast(img)
        img = enhancer.enhance(1.25) # 25% boost
        
        # Increase Brightness slightly if dark
        # The logo is dark green/gold. Maybe boost brightness a tiny bit?
        enhancer = ImageEnhance.Brightness(img)
        img = enhancer.enhance(1.1)
        
        # 4. Resize and Save
        # Generate varied sizes
        # 192x192 (Android / High Res)
        icon_192 = img.resize((192, 192), Image.Resampling.LANCZOS)
        icon_192.save(os.path.join(output_dir, 'android-chrome-192x192.png'))
        
        # 32x32 (Desktop Tab - Standard)
        # Sharpen for small size
        icon_32 = img.resize((32, 32), Image.Resampling.LANCZOS)
        icon_32 = icon_32.filter(ImageFilter.SHARPEN)
        icon_32.save(os.path.join(output_dir, 'favicon-32x32.png'))
        
        # 16x16 (Small Tab)
        icon_16 = img.resize((16, 16), Image.Resampling.LANCZOS)
        icon_16 = icon_16.filter(ImageFilter.SHARPEN) # Sharpen again
        icon_16.save(os.path.join(output_dir, 'favicon-16x16.png'))
        
        # apple-touch-icon (180x180)
        icon_180 = img.resize((180, 180), Image.Resampling.LANCZOS)
        # Apple icons shouldn't have transparency usually, but let's keep circular mask logic separate?
        # User wants circle. Transparent corners are standard for circular icons on web.
        icon_180.save(os.path.join(output_dir, 'apple-touch-icon.png'))
        
        # Main generic 'favicon.png' -> use 192 or 32? Standard vite uses svg.
        # User requested 'favicon.png'. Let's give them high quality 192.
        icon_192.save(os.path.join(output_dir, 'favicon.png'))
        
        # ICO (Multi-size)
        img.save(os.path.join(output_dir, 'favicon.ico'), sizes=[(16,16), (32,32), (48,48), (64,64)])
        
        print("Favicon set generated successfully.")
        
    except Exception as e:
        print(f"Error optimizing favicon: {e}")

if __name__ == "__main__":
    base_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    input_file = os.path.join(base_dir, 'public', 'favicon (2).png')
    public_dir = os.path.join(base_dir, 'public')
    
    if os.path.exists(input_file):
        create_optimal_favicon(input_file, public_dir)
    else:
        print(f"Input file not found: {input_file}")
