from pathlib import Path

from reportlab.pdfgen import canvas


ROOT = Path("/home/daiseek/Desktop/personal/html_slide-template")
SLIDES = ROOT / "tmp" / "rendered-html"
OUTPUT = ROOT / "output" / "pdf" / "public-document-ocr-pipeline.pdf"
PAGE_W = 960
PAGE_H = 540


def main() -> None:
    images = sorted(SLIDES.glob("slide-*.png"))
    if len(images) != 22:
        raise RuntimeError(f"Expected 22 slide images, found {len(images)}")

    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    pdf = canvas.Canvas(str(OUTPUT), pagesize=(PAGE_W, PAGE_H), pageCompression=1)
    pdf.setTitle("공공 문서 OCR 파이프라인")
    pdf.setAuthor("정원희")
    pdf.setSubject("OCR 모델 소개 및 벤치마크 성능 비교")

    for image in images:
        pdf.drawImage(str(image), 0, 0, PAGE_W, PAGE_H, preserveAspectRatio=False)
        pdf.showPage()

    pdf.save()
    print(OUTPUT)


if __name__ == "__main__":
    main()
