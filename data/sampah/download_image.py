import os
import json
import requests

# Folder untuk simpan gambar
os.makedirs("content", exist_ok=True)

def download_and_rename(image_url, platform, username):
    # Bersihkan username dari @ (YouTube)
    username = username.lstrip("@")

    # Ambil ekstensi dari URL
    ext = os.path.splitext(image_url.split("?")[0])[1]
    if not ext:
        ext = ".jpg"

    # Tentukan prefix sesuai platform
    if platform == "instagram":
        filename = f"ig-{username}{ext}"
    elif platform == "tiktok":
        filename = f"tt-{username}{ext}"
    elif platform == "youtube":
        filename = f"yt-{username}{ext}"
    else:
        filename = f"{username}{ext}"

    filepath = os.path.join("content", filename)

    # Download file (skip jika sudah ada)
    if not os.path.exists(filepath):
        try:
            r = requests.get(image_url, timeout=15)
            r.raise_for_status()
            with open(filepath, "wb") as f:
                f.write(r.content)
        except Exception as e:
            print(f"Gagal download {image_url}: {e}")

    return filepath

def process_json(input_file, output_file, platform):
    with open(input_file, "r", encoding="utf-8") as f:
        data = json.load(f)

    for item in data:
        image_url = item.get("image")
        username = item.get("name")
        if image_url and username:
            new_path = download_and_rename(image_url, platform, username)
            item["image_src"] = new_path.replace("\\", "/")

    with open(output_file, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)

# Proses semua file
process_json("100-instagram-indonesia.json", "100-instagram-indonesia_out.json", "instagram")
process_json("100-tiktok-indonesia.json", "100-tiktok-indonesia_out.json", "tiktok")
process_json("100-youtube-indonesia.json", "100-youtube-indonesia_out.json", "youtube")
