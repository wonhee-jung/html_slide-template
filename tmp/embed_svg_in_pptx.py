from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile


ROOT = Path("/home/daiseek/Desktop/personal/html_slide-template")
SOURCE = ROOT / "output" / "pptx" / "public-document-ocr-pipeline-vector.pptx"
OUTPUT = ROOT / "output" / "pptx" / "public-document-ocr-pipeline.pptx"
SVG_DIR = ROOT / "tmp" / "vector-slides"
PNG_DIR = ROOT / "tmp" / "vector-fallback"

SVG_EXT = (
    '<a:extLst><a:ext uri="{96DAC541-7B7A-43D3-8B79-37D633B846F1}">'
    '<asvg:svgBlip xmlns:asvg="http://schemas.microsoft.com/office/drawing/2016/SVG/main" '
    'r:embed="rId3"/></a:ext></a:extLst>'
)


def main() -> None:
    with ZipFile(SOURCE, "r") as source, ZipFile(OUTPUT, "w", ZIP_DEFLATED) as target:
        for info in source.infolist():
            name = info.filename
            data = source.read(name)

            if name == "[Content_Types].xml":
                text = data.decode("utf-8")
                marker = '<Default Extension="png" ContentType="image/png"/>'
                text = text.replace(
                    marker,
                    marker + '<Default Extension="svg" ContentType="image/svg+xml"/>',
                    1,
                )
                data = text.encode("utf-8")

            elif name.startswith("ppt/slides/slide") and name.endswith(".xml"):
                text = data.decode("utf-8")
                old = '<a:blip r:embed="rId1"></a:blip>'
                if old not in text:
                    raise RuntimeError(f"Image blip not found in {name}")
                data = text.replace(old, f'<a:blip r:embed="rId1">{SVG_EXT}</a:blip>', 1).encode("utf-8")

            elif name.startswith("ppt/slides/_rels/slide") and name.endswith(".xml.rels"):
                slide_no = int(name.removeprefix("ppt/slides/_rels/slide").removesuffix(".xml.rels"))
                text = data.decode("utf-8")
                relationship = (
                    f'<Relationship Id="rId3" '
                    'Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" '
                    f'Target="../media/image{slide_no}.svg"/>'
                )
                data = text.replace("</Relationships>", relationship + "</Relationships>", 1).encode("utf-8")

            elif name.startswith("ppt/media/image") and name.endswith(".png"):
                image_no = int(name.removeprefix("ppt/media/image").removesuffix(".png"))
                data = (PNG_DIR / f"slide-{image_no:02d}.png").read_bytes()

            target.writestr(info, data)

        for slide_no in range(1, 23):
            target.write(
                SVG_DIR / f"slide-{slide_no:02d}.svg",
                f"ppt/media/image{slide_no}.svg",
                compress_type=ZIP_DEFLATED,
            )

    print(OUTPUT)


if __name__ == "__main__":
    main()
