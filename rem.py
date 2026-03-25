from rembg import remove
from PIL import Image

input_path = 'DP.png'
output_path = 'DP_transparent.png'

try:
    print("Opening image...")
    input = Image.open(input_path)
    print("Removing background...")
    output = remove(input)
    print("Saving image...")
    output.save(output_path)
    print("Background removed successfully.")
except Exception as e:
    print(f"Error: {e}")
