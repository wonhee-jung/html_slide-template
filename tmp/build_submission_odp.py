from pathlib import Path
from zipfile import ZIP_DEFLATED, ZIP_STORED, ZipFile


ROOT = Path("/home/daiseek/Desktop/personal/html_slide-template")
SLIDES_DIR = ROOT / "tmp" / "vector-slides"
OUTPUT = ROOT / "tmp" / "public-document-ocr-pipeline-vector.odp"


def content_xml(images: list[Path]) -> str:
    pages = []
    for index, image in enumerate(images, start=1):
        pages.append(
            f'''<draw:page draw:name="Slide {index}" draw:style-name="dp1" draw:master-page-name="Default">
  <draw:frame draw:style-name="gr1" draw:name="HTML slide {index}" svg:x="0cm" svg:y="0cm" svg:width="33.866667cm" svg:height="19.05cm">
    <draw:image xlink:href="Pictures/{image.name}" xlink:type="simple" xlink:show="embed" xlink:actuate="onLoad"/>
  </draw:frame>
</draw:page>'''
        )
    return f'''<?xml version="1.0" encoding="UTF-8"?>
<office:document-content xmlns:office="urn:oasis:names:tc:opendocument:xmlns:office:1.0" xmlns:style="urn:oasis:names:tc:opendocument:xmlns:style:1.0" xmlns:text="urn:oasis:names:tc:opendocument:xmlns:text:1.0" xmlns:draw="urn:oasis:names:tc:opendocument:xmlns:drawing:1.0" xmlns:presentation="urn:oasis:names:tc:opendocument:xmlns:presentation:1.0" xmlns:svg="urn:oasis:names:tc:opendocument:xmlns:svg-compatible:1.0" xmlns:xlink="http://www.w3.org/1999/xlink" office:version="1.3">
<office:automatic-styles>
  <style:style style:name="dp1" style:family="drawing-page"><style:drawing-page-properties presentation:background-visible="true" presentation:background-objects-visible="true"/></style:style>
  <style:style style:name="gr1" style:family="graphic"><style:graphic-properties style:protect="position size" draw:stroke="none" draw:fill="none" style:mirror="none"/></style:style>
</office:automatic-styles>
<office:body><office:presentation>{''.join(pages)}</office:presentation></office:body>
</office:document-content>'''


def styles_xml() -> str:
    return '''<?xml version="1.0" encoding="UTF-8"?>
<office:document-styles xmlns:office="urn:oasis:names:tc:opendocument:xmlns:office:1.0" xmlns:style="urn:oasis:names:tc:opendocument:xmlns:style:1.0" xmlns:draw="urn:oasis:names:tc:opendocument:xmlns:drawing:1.0" xmlns:presentation="urn:oasis:names:tc:opendocument:xmlns:presentation:1.0" xmlns:svg="urn:oasis:names:tc:opendocument:xmlns:svg-compatible:1.0" office:version="1.3">
<office:styles/>
<office:automatic-styles>
  <style:page-layout style:name="PM1"><style:page-layout-properties fo:margin-top="0cm" fo:margin-bottom="0cm" fo:margin-left="0cm" fo:margin-right="0cm" fo:page-width="33.866667cm" fo:page-height="19.05cm" style:print-orientation="landscape" xmlns:fo="urn:oasis:names:tc:opendocument:xmlns:xsl-fo-compatible:1.0"/></style:page-layout>
  <style:style style:name="Default-bg" style:family="drawing-page"><style:drawing-page-properties draw:fill="solid" draw:fill-color="#ffffff"/></style:style>
</office:automatic-styles>
<office:master-styles><style:master-page style:name="Default" style:page-layout-name="PM1" draw:style-name="Default-bg"/></office:master-styles>
</office:document-styles>'''


def manifest_xml(images: list[Path]) -> str:
    entries = ''.join(
        f'<manifest:file-entry manifest:full-path="Pictures/{image.name}" manifest:media-type="image/svg+xml"/>'
        for image in images
    )
    return f'''<?xml version="1.0" encoding="UTF-8"?>
<manifest:manifest xmlns:manifest="urn:oasis:names:tc:opendocument:xmlns:manifest:1.0" manifest:version="1.3">
<manifest:file-entry manifest:full-path="/" manifest:media-type="application/vnd.oasis.opendocument.presentation"/>
<manifest:file-entry manifest:full-path="content.xml" manifest:media-type="text/xml"/>
<manifest:file-entry manifest:full-path="styles.xml" manifest:media-type="text/xml"/>
{entries}
</manifest:manifest>'''


def main() -> None:
    images = sorted(SLIDES_DIR.glob("slide-*.svg"))
    if len(images) != 22:
        raise RuntimeError(f"Expected 22 slide images, found {len(images)}")

    with ZipFile(OUTPUT, "w") as odp:
        odp.writestr("mimetype", "application/vnd.oasis.opendocument.presentation", compress_type=ZIP_STORED)
        odp.writestr("content.xml", content_xml(images), compress_type=ZIP_DEFLATED)
        odp.writestr("styles.xml", styles_xml(), compress_type=ZIP_DEFLATED)
        odp.writestr("META-INF/manifest.xml", manifest_xml(images), compress_type=ZIP_DEFLATED)
        for image in images:
            odp.write(image, f"Pictures/{image.name}", compress_type=ZIP_DEFLATED)
    print(OUTPUT)


if __name__ == "__main__":
    main()
