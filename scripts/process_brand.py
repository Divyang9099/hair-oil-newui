import os
import sys
import shutil
import numpy as np
import cv2
from PIL import Image, ImageEnhance

def remove_white_bg_simple(input_path, output_path):
    print(f"Removing white background (Simple Threshold) for: {input_path}")
    try:
        img = Image.open(input_path)
        img = img.convert("RGBA")
        datas = img.getdata()
        
        newData = []
        for item in datas:
            # Check if pixel is 'white enough'
            # item is (R, G, B, A)
            if item[0] > 230 and item[1] > 230 and item[2] > 230:
                newData.append((255, 255, 255, 0)) # Make it transparent
            else:
                newData.append(item)
                
        img.putdata(newData)
        img.save(output_path, "PNG")
        print("Simple white background removal complete.")
        return True
    except Exception as e:
        print(f"Error in simple bg removal: {e}")
        return False

def enhance_visibility(input_path, output_path):
    print(f"Enhancing visibility (Contrast/Color): {input_path}")
    try:
        img = Image.open(input_path)
        
        # Increase Contrast
        enhancer = ImageEnhance.Contrast(img)
        img = enhancer.enhance(1.2) # 20% more contrast
        
        # Increase Color Saturation slightly
        enhancer = ImageEnhance.Color(img)
        img = enhancer.enhance(1.1) # 10% more vibrant
        
        img.save(output_path)
        print("Enhancement complete.")
        return True
    except Exception as e:
        print(f"Error enhancing image: {e}")
        return False

def crop_transparency(input_path, output_path):
    print(f"Cropping transparency/whitespace: {input_path}")
    try:
        img = Image.open(input_path)
        img = img.convert("RGBA")
        bbox = img.getbbox()
        if bbox:
            print(f"Original size: {img.size}. Crop box: {bbox}")
            cropped_img = img.crop(bbox)
            cropped_img.save(output_path)
            print(f"Saved cropped image to {output_path}")
            return True
        else:
            print("Image appears empty or fully transparent.")
            return False
    except Exception as e:
        print(f"Error cropping: {e}")
        return False

def main():
    base_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    
    # Source: User uploaded manually to public/logo.png
    public_logo = os.path.join(base_dir, 'public', 'logo.png')
    
    # Target: The asset used by the app
    asset_logo = os.path.join(base_dir, 'src', 'assets', 'shamta-logo.png')
    
    if not os.path.exists(public_logo):
        print(f"Error: Could not find source logo at {public_logo}")
        return

    print(f"Copying {public_logo} -> {asset_logo}")
    shutil.copy2(public_logo, asset_logo)
    
    # Processing Pipeline for 'asset_logo'
    target = asset_logo
    
    # 1. Background Removal
    # Try rembg first (if installed), else use simple white removal
    bg_removed = False
    # try:
    #     print("Attempting to import rembg...")
    #     from rembg import remove
    #     print("Attempting AI background removal (rembg)...")
    #     with open(target, 'rb') as i:
    #         input_data = i.read()
    #         output_data = remove(input_data)
    #         with open(target, 'wb') as o: # Overwrite in place
    #             o.write(output_data)
    #     bg_removed = True
    #     print("Rembg successful.")
    # except (ImportError, Exception) as e:
    #     print(f"Rembg skipped or failed: {e}")
        
    if not bg_removed:
        print("Falling back to simple white removal...")
        # Fallback to simple white removal
        remove_white_bg_simple(target, target)
        
    # 2. Enhance Visibility (Contrast/Saturation)
    enhance_visibility(target, target)
    
    # 3. Crop Whitespace/Transparency (Crucial for "Big Logo")
    crop_transparency(target, target)

if __name__ == "__main__":
    main()
