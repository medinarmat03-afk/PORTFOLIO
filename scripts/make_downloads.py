import json, os, zipfile

path = "public/projects/projects.json"
with open(path, encoding="utf-8") as f:
    projects = json.load(f)

projects[0]["download"] = "/projects/downloads/gradetrack.zip"
projects[1]["download"] = (
    "https://github.com/medinarmat03-afk/BEATSTRIKE/archive/refs/heads/claude/web-port.zip"
)

with open(path, "w", encoding="utf-8") as f:
    json.dump(projects, f, indent=2)
    f.write("\n")

os.makedirs("public/projects/downloads", exist_ok=True)
target = "public/projects/downloads/gradetrack.zip"
with zipfile.ZipFile(target, "w", zipfile.ZIP_DEFLATED) as z:
    root = "public/projects/gradetrack"
    for name in sorted(os.listdir(root)):
        full = os.path.join(root, name)
        if os.path.isfile(full):
            z.write(full, f"gradetrack/{name}")

print("zip:", target, os.path.getsize(target), "bytes")
print("downloads:", [p["slug"] + " -> " + p["download"] for p in projects])
