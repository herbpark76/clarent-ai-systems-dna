---
slug: parsing-documents-for-rag
title: Parsing Documents for RAG: Getting Clean Text and Structure out of PDFs
category: Data
description: Retrieval can only be as good as the text you extract, so here is how to parse PDFs with their structure intact.
concepts: [chunking, rag, metadata]
updated: 2026-12-11
---

Most RAG discussions start at chunking or embeddings. There is a step before both: turning a file into text. If that text has columns interleaved, table cells scattered across lines, or the same page footer repeated forty times, no chunking strategy or embedding model will recover what was lost. Retrieval quality is capped by extraction quality.

PDFs are where this goes wrong most often, so this article focuses on them.

## Why PDFs are hard

A useful way to think about it: a PDF is built to make a page look the same everywhere, so treat it as a description of where characters, lines and images sit rather than as a record of headings, table cells and reading order. In practice, a parser often has to infer that structure from the layout.

That causes predictable problems:

- **Multi-column layouts.** A naive extractor reads straight across, so a line from the left column is followed by one from the right.
- **Tables.** Without structure recognition you get a stream of values with no row or column labels.
- **Headers and footers.** Running titles and page numbers repeat on every page and land in the middle of your paragraphs.
- **Scanned pages.** A scan is an image of text. There is nothing to extract until OCR (optical character recognition) turns it into characters.

## What a layout-aware parser does

A layout-aware parser analyses each page before it extracts anything:

1. **Layout analysis.** Detect regions: headings, paragraphs, lists, tables, figures, captions, headers and footers.
2. **Reading order.** Put those regions in the order a human would read them.
3. **Table structure recognition.** Work out rows, columns and header cells so the table can be written as Markdown or HTML.
4. **OCR.** Recognise text in scanned pages and images.

Docling, an open-source project, is a documented example. Its technical report describes it as "powered by state-of-the-art specialized AI models for layout analysis (DocLayNet) and table structure recognition (TableFormer)". As of December 2026, its README lists "Advanced PDF understanding incl. page layout, reading order, table structure, code, formulas, image classification, and more", "Extensive OCR support for scanned PDFs and images", and export formats including Markdown, HTML and lossless JSON.

Per its docs (as of December 2026), its document model, `DoclingDocument`, separates the main body from "headers, footers (furniture)", keeps "Provenance information", and encodes reading order "through the `body` tree". So page furniture is set aside instead of mixed into your text.

## Keep the structure, then chunk along it

Once you have structure, don't flatten it into one string. Keep:

- **Headings**, so each chunk knows its section. "The limit is 30 days" means little without the heading "Returns for opened items".
- **Tables as Markdown or HTML**, so the header row stays attached to the values.
- **Page numbers and section paths as metadata**, so answers can cite their source and you can filter retrieval by section or document.

Then chunk along the parsed document. The trade-offs between strategies are covered in [Chunking Strategies for RAG](/articles/chunking-strategies-for-rag); the point here is that structure-aware chunking only works if the parser kept the structure.

As of December 2026, Docling's chunkers take a `DoclingDocument` and return chunks, "each of which captures some part of the document as a string accompanied by respective metadata". The `HierarchicalChunker` makes "one chunk for each individual detected document element" and attaches "headers and captions". The `HybridChunker` builds on that, splitting oversized chunks and merging undersized neighbours "with same headings & captions", using a tokenizer the docs say should typically be aligned to your embedding model. When a table spans several chunks, `repeat_table_header` (on by default) repeats its header row in each.

The documented flow, plus two lines that pull metadata out for citations:

```python
from docling.document_converter import DocumentConverter
from docling.chunking import HybridChunker

doc = DocumentConverter().convert(source="manual.pdf").document

chunker = HybridChunker()
for chunk in chunker.chunk(dl_doc=doc):
    text_to_embed = chunker.contextualize(chunk=chunk)  # chunk text plus headings
    headings = chunk.meta.headings  # list of heading strings, or None
    pages = {p.page_no for item in chunk.meta.doc_items for p in item.prov}
    # embed text_to_embed; store headings and pages as metadata
```

`contextualize()` returns "the potentially metadata-enriched serialization of the chunk, typically used to feed an embedding model".

One detail: as of December 2026, Docling applies OCR to images in PDFs by default, but the `HybridChunker` skips text found inside pictures unless you pass it a custom serializer with `traverse_pictures=True`. The docs explain that OCR on images "often yields low-quality text" that "can pollute downstream applications such as RAG". If your diagrams hold text you need, opt in deliberately.

## A hypothetical example

Say you index equipment manuals with a two-column layout, a spec table per model and a revision footer on every page. With plain extraction, a question about model B's operating temperature may retrieve a chunk where the spec values have lost their column headers and a footer line sits mid-sentence. With a layout-aware parse, the spec table keeps its header row, the footer is set aside, and the chunk carries its heading and page number so the answer can point to it.

## Sending the PDF straight to a model

For one document in a conversation, you may not need a pipeline. As of December 2026, Anthropic's docs say that when you send a PDF to Claude, the system "converts each page of the document into an image" and "extracts the text from each page and provides it alongside that page's image". That helps with charts and visuals, but a searchable index across many documents still needs parsed text chunks and metadata.

## Testing a parser on your own documents

Test on your files before you commit:

- **Pick a hard sample:** multi-column pages, large tables, scanned pages, heavy headers and footers.
- **Spot-check tables** cell by cell against the original.
- **Read a two-column page** top to bottom. Sentences should flow.
- **Check scanned pages** for real text, not blanks or character noise.
- **Check metadata.** Headings and page numbers on chunks should match the source.
- **Compare retrieval.** Run your test queries against an index built from each parse and see whether the right passage comes back.

## Common mistakes

- **Never reading the extracted text.** You won't know it's scrambled.
- **Dropping metadata at chunk time.** Headings and page numbers the parser found are lost if you store only chunk text.
- **Flattening tables to prose.** Values without their header row are close to useless for retrieval.
- **Including OCR noise.** Garbled characters from a diagram add nothing.

Get the text and structure right first, then tune [chunking](/articles/what-is-chunking) and the rest of your [RAG](/articles/what-is-rag) pipeline on top.
