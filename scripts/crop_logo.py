import os
from PIL import Image
import numpy as np

def crop_transparency(input_path, output_path):
    print(f"Processing: {input_path}")
    try:
        img = Image.open(input_path)
        img = img.convert("RGBA")
        
        # Get the bounding box of the non-transparent content
        # This removes transparent borders
        bbox = img.getbbox()
        
        if bbox:
            print(f"Original size: {img.size}")
            print(f"Content bbox: {bbox}")
            
            # Crop to the bounding box
            cropped_img = img.crop(bbox)
            
            # Now, let's also check for white background if transparency wasn't covering it
            # Sometimes logos have a white box background instead of transparent.
            # Convert to numpy array to check corners
            arr = np.array(cropped_img)
            
            # If top-left pixel is white (255, 255, 255, 255), we might want to remove white background?
            # Or just crop white space?
            # Rembg is better for removing background, but here we just want to TRIM unnecessary space.
            # If the background is white, getbbox() considers it 'content'.
            
            # calculating bounding box for non-white pixels if it is a white background image
            # Check if corners are white
            r, g, b, a = arr[0, 0]
            if r > 240 and g > 240 and b > 240 and a == 255:
                print("Detected white background. Attempting to crop white borders...")
                # Create a mask where pixels are NOT white
                # (White is approx > 240)
                # We want to keep pixels that are NOT white.
                
                # Turn to grayscale for easier thresholding
                gray = cropped_img.convert("L")
                gray_arr = np.array(gray)
                
                # Invert: White(255) becomes 0. Dark content becomes > 0.
                # But we want to trim white borders.
                # Any pixel < 250 is considered 'content'.
                
                rows = np.any(gray_arr < 250, axis=1)
                cols = np.any(gray_arr < 250, axis=0)
                
                if np.any(rows) and np.any(cols):
                    rmin, rmax = np.where(rows)[0][[0, -1]]
                    cmin, cmax = np.where(cols)[0][[0, -1]]
                    
                    # Crop
                    cropped_img = cropped_img.crop((cmin, rmin, cmax + 1, rmax + 1))
                    print(f"Cropped white borders. New size: {cropped_img.size}")
                else:
                    print("Could not find content inside white background.")

            print(f"Saving cropped image to {output_path}")
            cropped_img.save(output_path)
            return True
        else:
            print("Image appears to be fully transparent.")
            return False
            
    except Exception as e:
        print(f"Error cropping image: {e}")
        return False

if __name__ == "__main__":
    base_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    # We want to maximize the logo in `src/assets/shamta-logo.png`
    logo_path = os.path.join(base_dir, 'src', 'assets', 'shamta-logo.png')
    
    if os.path.exists(logo_path):
        crop_transparency(logo_path, logo_path)
    else:
        print(f"File not found: {logo_path}")
