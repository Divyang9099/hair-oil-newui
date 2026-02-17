import os
import numpy as np
from PIL import Image, ImageEnhance
import cv2

def create_white_text_logo(input_path, output_path):
    print(f"Processing logo for Dark Mode: {input_path}")
    
    # Load image with OpenCV for easier color masking
    img = cv2.imread(input_path, cv2.IMREAD_UNCHANGED)
    if img is None:
        print("Failed to load image")
        return

    # Convert to HSV to separate colors
    # We want to target the DARK GREEN text.
    # We want to PRESERVE the GOLD tree.
    
    # 1. Convert to HSVA (Hue, Saturation, Value, Alpha)
    try:
        # Check if alpha channel exists
        if img.shape[2] == 4:
            b, g, r, a = cv2.split(img)
            img_bgr = cv2.merge((b, g, r))
        else:
            img_bgr = img
            a = None
            
        hsv = cv2.cvtColor(img_bgr, cv2.COLOR_BGR2HSV)
        
        # Define ranges
        # Gold/Yellow: Hue ~20-40
        # Green/Dark Green: Hue ~40-80 or so? 
        # Inspecting standard colors:
        # Green is usually ~60. 
        # But 'Dark Green' might be very low brightness (Value).
        
        # Let's create a "Text Mask" based on Darkness?
        # The text is very dark green. The tree is bright gold/yellow.
        
        # Filter for LOW VALUE (Darkness)
        # Any visible pixel that is DARK should be made WHITE.
        
        h, s, v = cv2.split(hsv)
        
        # Criteria for "Text":
        # 1. It is not transparent (Alpha > 0)
        # 2. It is Dark (Value < 100?) 
        # (Assuming the tree is brighter than the text)
        
        # Create mask for dark pixels
        # Value 0-255. 
        # Try threshold of 100.
        _, dark_mask = cv2.threshold(v, 110, 255, cv2.THRESH_BINARY_INV)
        
        # We also need to ensure we don't accidentally take dark parts of the tree (shadows).
        # But text is usually uniformly dark.
        
        # Let's refine the mask:
        # If it's pure black/dark gray/dark green, make it white.
        
        # 3. Apply the change
        # Create a White layer
        white_layer = np.full_like(img_bgr, 255) # All white BGR
        
        # Where mask is visible (Dark parts), replace original with White
        # But we need to handle Alpha.
        
        # Convert back to BGRA to manipulate
        if a is not None:
             # Make sure we don't affect transparent areas
             # dark_mask includes transparent areas if they were "black" (0,0,0,0) in CV2 usually loads as 0?
             # No, standard transparent loaded as 0. 
             # So we must intersect with Alpha channel.
             
             # Only pixels that have Alpha > 50
             _, alpha_mask = cv2.threshold(a, 50, 255, cv2.THRESH_BINARY)
             
             # Final Mask = Dark AND Visible
             final_mask = cv2.bitwise_and(dark_mask, alpha_mask)
        else:
             final_mask = dark_mask
             
        # Apply White to the Masked Areas
        # We modify the original 'img' array
        
        # Set Blue, Green, Red channels to 255 where mask is white
        img[final_mask == 255, 0] = 255 # B
        img[final_mask == 255, 1] = 255 # G
        img[final_mask == 255, 2] = 255 # R
        
        # Save
        cv2.imwrite(output_path, img) 
        print(f"Saved Dark Mode logo to {output_path}")
        
    except Exception as e:
        print(f"Error processing text color: {e}")

if __name__ == "__main__":
    base_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    input_logo = os.path.join(base_dir, 'src', 'assets', 'shamta-logo.png')
    output_logo = os.path.join(base_dir, 'src', 'assets', 'shamta-logo-white.png')
    
    if os.path.exists(input_logo):
        create_white_text_logo(input_logo, output_logo)
    else:
        print(f"Input not found: {input_logo}")
