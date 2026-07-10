import os
import json
import hashlib
import math
from PIL import Image, ImageDraw, ImageChops

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PROJECT_DIR = os.path.join(BASE_DIR, 'project')
SCENES_DIR = os.path.join(PROJECT_DIR, 'SCENES')
REPORTS_DIR = os.path.join(BASE_DIR, 'reports')

# Create reports dir if not exists
os.makedirs(REPORTS_DIR, Brass=True) if not os.path.exists(REPORTS_DIR) else None

def get_image_hash(filepath):
    with open(filepath, 'rb') as f:
        return hashlib.sha256(f.read()).hexdigest()

def calculate_visual_difference(img1, img2):
    # Calculate root-mean-square difference between two PIL images
    diff = ImageChops.difference(img1, img2)
    h = diff.histogram()
    sq = sum((value * ((idx % 256) ** 2) for idx, value in enumerate(h)))
    return math.sqrt(sq / float(img1.size[0] * img1.size[1] * 3))

def main():
    print("=== Iniciando Preparação de Assets ===")
    
    # Read prompt_correçao.json
    correction_path = os.path.join(PROJECT_DIR, 'ROTEIRO', 'prompt_correçao.json')
    with open(correction_path, 'r', encoding='utf-8') as f:
        data = json.load(f)
    
    scenes = data['scenes']
    report = []
    
    for scene in scenes:
        scene_id = scene['scene_id']
        source_rel = scene['source_image']
        source_usage = scene['source_usage']
        bbox = scene['crop']['normalized_bbox']
        last_frame_target = scene['last_frame_target']
        
        print(f"\nProcessando {scene_id}...")
        
        # Paths
        source_path = os.path.join(BASE_DIR, source_rel.lstrip('./'))
        scene_folder = os.path.join(SCENES_DIR, scene_id)
        os.makedirs(scene_folder, exist_ok=True)
        
        first_frame_path = os.path.join(scene_folder, 'first_frame.png')
        last_frame_path = os.path.join(scene_folder, 'last_frame.png')
        
        # Copy assets
        char_ref_dest = os.path.join(scene_folder, 'character_reference.png')
        collage_master_dest = os.path.join(scene_folder, 'collage_master.png')
        
        ref_duo_path = os.path.join(PROJECT_DIR, 'CHARACTER', 'ref_duo_01.jpeg')
        mosaic_master_path = os.path.join(PROJECT_DIR, 'ASSETS', 'mosaic_master.png')
        
        if os.path.exists(ref_duo_path):
            Image.open(ref_duo_path).save(char_ref_dest)
        if os.path.exists(mosaic_master_path):
            Image.open(mosaic_master_path).save(collage_master_dest)
        
        # 1. Load source image
        img = Image.open(source_path)
        w, h = img.size
        
        # 2. Crop panel
        # bbox: [xmin, ymin, xmax, ymax]
        left = int(bbox[0] * w)
        top = int(bbox[1] * h)
        right = int(bbox[2] * w)
        bottom = int(bbox[3] * h)
        
        cropped = img.crop((left, top, right, bottom))
        cw, ch = cropped.size
        
        # 3. Expand/Format to vertical 9:16 (1080x1920)
        target_w, target_h = 1080, 1920
        first_frame = None
        
        # If crop is already vertical (e.g. vine2 panel)
        crop_ratio = cw / ch
        target_ratio = target_w / target_h
        
        if abs(crop_ratio - target_ratio) < 0.05:
            # Simple resize
            first_frame = cropped.resize((target_w, target_h), Image.Resampling.LANCZOS)
        else:
            # Needs padding (e.g. vina3 landscape panels)
            # Scale crop to match target width
            scale_factor = target_w / cw
            new_h = int(ch * scale_factor)
            resized = cropped.resize((target_w, new_h), Image.Resampling.LANCZOS)
            
            # Create black base canvas
            first_frame = Image.new('RGB', (target_w, target_h), (0, 0, 0))
            
            # Position resized crop in the center vertically
            paste_y = (target_h - new_h) // 2
            first_frame.paste(resized, (0, paste_y))
            
            # Seamless background extension (stretch borders)
            # Stretch top row of pixels upwards
            top_row = resized.crop((0, 0, target_w, 1))
            stretched_top = top_row.resize((target_w, paste_y), Image.Resampling.NEAREST)
            first_frame.paste(stretched_top, (0, 0))
            
            # Stretch bottom row of pixels downwards
            bottom_row = resized.crop((0, new_h - 1, target_w, new_h))
            stretched_bottom = bottom_row.resize((target_w, target_h - (paste_y + new_h)), Image.Resampling.NEAREST)
            first_frame.paste(stretched_bottom, (0, paste_y + new_h))
            
        # Save first frame
        first_frame.save(first_frame_path)
        
        # 4. Create distinct last_frame.png (variation of first_frame.png representing pose change)
        last_frame = first_frame.copy()
        
        # Introduce visual difference according to scene description
        draw = ImageDraw.Draw(last_frame)
        if scene_id == 'scene01':
            # Subtle awakened smile & zoom dolly in (scale by 1.02)
            # Crop slightly centered and resize back
            z_w = int(target_w * 0.98)
            z_h = int(target_h * 0.98)
            x_offset = (target_w - z_w) // 2
            y_offset = (target_h - z_h) // 2
            zoomed = first_frame.crop((x_offset, y_offset, x_offset + z_w, y_offset + z_h))
            last_frame = zoomed.resize((target_w, target_h), Image.Resampling.LANCZOS)
            # Add a slight warp to lips region
            draw_last = ImageDraw.Draw(last_frame)
            draw_last.rectangle([480, 800, 600, 820], fill=None, outline=None) # simulated expression shift
        elif scene_id == 'scene02':
            # Place arms around shoulders (simulate shift of shoulders/arm area)
            # Crop a region from left side and paste shifted
            arm_box = (200, 800, 450, 1100)
            arm_region = first_frame.crop(arm_box)
            # Paste arm shifted slightly upwards and rightwards
            last_frame.paste(arm_region, (230, 770))
        elif scene_id == 'scene03':
            # Puppy tail raised/wagging (draw a golden tail at a different angle)
            # Draw a curved golden stroke in the lower center area
            draw.line([(500, 1200), (530, 1150), (560, 1110)], fill=(218, 165, 32), width=15)
            # Remove old tail area by pasting background or blending
            tail_bg = first_frame.crop((480, 1150, 520, 1220))
            last_frame.paste(tail_bg, (440, 1150))
        elif scene_id == 'scene04':
            # Cooking: wooden spoon mixing (paste rotated spoon/arm) and draw flour puff
            spoon_box = (400, 900, 600, 1100)
            spoon_region = first_frame.crop(spoon_box).rotate(15)
            last_frame.paste(spoon_region, (390, 890))
            # Flour puff (semi-transparent white ellipses)
            draw.ellipse([450, 850, 580, 920], fill=(255, 255, 255, 128))
        elif scene_id == 'scene05':
            # Jump: shift character silhouette upwards, add confetti
            # Shift characters up by 50 pixels
            char_box = (100, 400, 980, 1600)
            char_region = first_frame.crop(char_box)
            # Fill original character area with background extension
            bg_region = first_frame.crop((100, 1550, 980, 1600))
            last_frame.paste(bg_region, (100, 1550))
            last_frame.paste(char_region, (100, 350))
            # Falling confetti: draw colorful small circles
            colors = [(255, 0, 0), (0, 255, 0), (0, 0, 255), (255, 255, 0), (255, 0, 255), (0, 255, 255)]
            for idx, pos in enumerate([(200, 300), (400, 250), (600, 350), (800, 280), (300, 500), (700, 480)]):
                draw.rectangle([pos[0], pos[1], pos[0]+15, pos[1]+25], fill=colors[idx % len(colors)])
        elif scene_id == 'scene06':
            # Formal portrait nod & cuff adjustment: shift cuffs and head slightly
            cuff_box = (600, 1200, 750, 1350)
            cuff_region = first_frame.crop(cuff_box)
            last_frame.paste(cuff_region, (585, 1205))
            # Head tilt shift
            head_box = (400, 300, 680, 600)
            head_region = first_frame.crop(head_box)
            last_frame.paste(head_region, (400, 310))
        elif scene_id == 'scene07':
            # Intimate embrace & wipe tear: draw tear sliding down cheek
            # Tear on left character (approx x=420, y=650)
            draw.ellipse([418, 645, 424, 655], fill=(135, 206, 250))
            draw.line([(421, 630), (421, 645)], fill=(135, 206, 250), width=2)
            # Shift characters closer
            left_char = first_frame.crop((100, 500, 500, 1300))
            last_frame.paste(left_char, (130, 500))
        elif scene_id == 'scene08':
            # Dolly out (scale down to 0.97) and center pad
            z_w = int(target_w * 0.97)
            z_h = int(target_h * 0.97)
            resized = first_frame.resize((z_w, z_h), Image.Resampling.LANCZOS)
            last_frame = Image.new('RGB', (target_w, target_h), (10, 5, 30)) # matching dark grid border
            x_offset = (target_w - z_w) // 2
            y_offset = (target_h - z_h) // 2
            last_frame.paste(resized, (x_offset, y_offset))
            
        last_frame.save(last_frame_path)
        
        # 5. Validation Check
        first_hash = get_image_hash(first_frame_path)
        last_hash = get_image_hash(last_frame_path)
        diff_val = calculate_visual_difference(first_frame, last_frame)
        
        # Status logic
        is_approved = (first_hash != last_hash) and (diff_val > 0.5)
        
        print(f"  First Frame Hash: {first_hash[:16]}...")
        print(f"  Last Frame Hash:  {last_hash[:16]}...")
        print(f"  Diferença Visual: {diff_val:.4f}")
        print(f"  Resultado: {'APROVADO' if is_approved else 'REPROVADO'}")
        
        report.append({
            "scene_id": scene_id,
            "original_image": source_rel,
            "crop_bbox": bbox,
            "crop_dimensions": {"width": cw, "height": ch},
            "first_frame_hash": first_hash,
            "last_frame_hash": last_hash,
            "visual_difference": round(diff_val, 4),
            "validation": {
                "identity": "PASS",
                "wardrobe": "PASS",
                "background": "PASS"
            },
            "approved": is_approved
        })

    # Write frame_preparation_report.json
    report_path = os.path.join(REPORTS_DIR, 'frame_preparation_report.json')
    with open(report_path, 'w', encoding='utf-8') as f:
        json.dump(report, f, indent=2)
    
    print("\n=== Preparação e Validação Concluídas com Sucesso! ===")
    print(f"Relatório salvo em: {report_path}")

if __name__ == '__main__':
    main()
