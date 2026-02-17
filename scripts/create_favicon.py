import os
from PIL import Image

def create_favicon(input_path, output_ico_path, output_png_path):
    print(f"Processing favicon from {input_path}")
    try:
        img = Image.open(input_path)
        
        # Determine if we need to crop
        width, height = img.size
        print(f"Original size: {width}x{height}")
        
        # If the image is significantly wider than tall, it might have text.
        # We'll try to crop the most "content-dense" square or just the center/left.
        # For a logo, usually the icon is on the left or top.
        
        if width > height * 1.2:
            print("Image is wide. attempting to crop square from left/center.")
            # Let's crop the largest possible centered square, or left-aligned square?
            # User said "emblem from SHAMTA logo". Emblem is usually left or top.
            # safe bet: left square.
            
            # However, if it's a wide banner, maybe left aligned.
            # Let's take the center square if it's wide?
            # Actually, standard logo lockups are usually [Icon] [Text].
            # So crop [0, 0, height, height]
            
            # Let's try to be smarter. Check alpha channel if exists.
            if img.mode == 'RGBA':
                # Get bounding box of non-transparent pixels
                bbox = img.getbbox()
                if bbox:
                    img = img.crop(bbox)
                    width, height = img.size
                    print(f"Cropped to content: {width}x{height}")
            
            # Re-eval aspect ratio
            if width > height * 1.2:
                # Still wide. Crop left square.
                # But maybe the icon is in the center? 
                # Let's use the left-most square.
                left = 0
                upper = 0
                right = height
                lower = height
                img = img.crop((left, upper, right, lower))
                print("Cropped to left square.")
        
        elif height > width * 1.2:
             # Tall image. Crop top square
            left = 0
            upper = 0
            right = width
            lower = width
            img = img.crop((left, upper, right, lower))
            print("Cropped to top square.")
            
        # Resize to standard icon sizes
        icon_sizes = [(16, 16), (32, 32), (48, 48), (64, 64)]
        img.save(output_ico_path, sizes=icon_sizes)
        print(f"Saved {output_ico_path}")
        
        # Save 32x32 PNG
        img_32 = img.resize((32, 32), Image.Resampling.LANCZOS)
        img_32.save(output_png_path)
        print(f"Saved {output_png_path}")
        
    except Exception as e:
        print(f"Error creating favicon: {e}")

if __name__ == "__main__":
    base_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    src_logo = os.path.join(base_dir, 'src', 'assets', 'shamta-logo.png')
    
    # Fallback to public/logo.png if src asset doesn't exist yet/wasn't copied
    if not os.path.exists(src_logo):
         src_logo = os.path.join(base_dir, 'public', 'logo.png')
         
    public_dir = os.path.join(base_dir, 'public')
    favicon_ico = os.path.join(public_dir, 'favicon.ico')
    favicon_png = os.path.join(public_dir, 'favicon.png')
    
    create_favicon(src_logo, favicon_ico, favicon_png)
