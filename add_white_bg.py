from PIL import Image
import os

input_path = r"public\images\logos\ultratech.png"
output_path = r"public\images\logos\ultratech_white.png"

try:
    print(f"Processing {input_path}...")
    if not os.path.exists(input_path):
        print(f"Error: Input file not found at {os.path.abspath(input_path)}")
        exit(1)

    img = Image.open(input_path)
    img = img.convert("RGBA")
    
    # Create a white background image
    new_img = Image.new("RGBA", img.size, "WHITE")
    new_img.paste(img, (0, 0), img)
    
    new_img.save(output_path)
    print(f"Successfully created {output_path}")
except Exception as e:
    print(f"Error: {e}")
