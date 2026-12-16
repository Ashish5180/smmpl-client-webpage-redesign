# Learning Log — SMMIPL Website

## Separate Sanity Studio product divisions via Fixed-ID Singletons + Initial Value Templates — 2026-12-16

**What was used:** Sanity Studio Desk Structure (`S.document().documentId(...).initialValueTemplate(...)`), `schema.templates`, and `document.newDocumentOptions` / `document.actions` guards — all backed by the single existing `product` schema.
**Why this over alternatives:** Editors see 5 separate entries right in the Studio sidebar (`Plastic Moulds`, `Casting Dies`, `Casting Spares`, `Sheet Metal Tool`, `Chrome Plating`) with titles, locked slugs, descriptions, and specs auto-filled on first open, while the website's GROQ queries, SEO metadata, and `/products/[slug]` routes keep querying one clean `_type == "product"` type.
**Alternatives considered:** Creating 5 separate Sanity schema files/document types (`castingDies`, `plasticMoulds`, etc.) — would duplicate identical schema fields 5× and force every GROQ query to union 5 types; or creating a separate `productPhoto` document type per photo — requires publishing each photo one by one instead of managing a whole division gallery in one place.
**Core concept to remember:** In Sanity, *how data is stored* (your schema) and *how editors navigate it* (Studio Desk Structure) are decoupled. Keeping one clean schema and splitting the UI with fixed-ID documents + initial value templates gives editors a dedicated view per category without fragmenting your database or queries.
