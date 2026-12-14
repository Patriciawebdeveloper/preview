# Hearthwell — Home Safety Shopify Store Concept

A responsive front-end concept created for a Shopify design/development proposal. The fictional concept brand is **Hearthwell**; it is not the client's actual brand.

## Included
- Premium, calm retail art direction with accessible typography and responsive layouts.
- Homepage, product discovery by room/need, sample product grid, editorial guides, services/support, and footer.
- Working demo product filtering, search, cart drawer, quantity updates, and multi-step home-safety discovery questionnaire.
- Inquiry and newsletter form demonstration states.
- Clear notices that product data, prices, forms, and product recommendations are illustrative only.

## Run locally
Open `index.html` in a browser. No build tooling is required.

## Shopify Online Store 2.0 implementation map
- Header, announcement bar, footer, hero, category tiles, editorial feature, product grid, newsletter: reusable Liquid sections.
- Homepage: `templates/index.json` composed from the above sections.
- Product details: `templates/product.json` with media gallery, product form, variant selectors, specifications, delivery/returns information, reviews and related products.
- Collections: `templates/collection.json` with Shopify collection data, filtering and sorting via Search & Discovery-compatible facets.
- Guides: Shopify blog templates and article sections with table of contents and shoppable product references.
- Assessment: custom section/app embed with agreed question set and recommendation rules; store no sensitive personal or health information.
- Services/support: Shopify pages and contact form routed to the client's approved support inbox/CRM.
- Cart/checkout: replace demo cart behavior with Shopify Ajax Cart API and native Shopify checkout; configure payment, shipping, tax and order notifications in the merchant admin.
- Analytics/SEO: configure approved GA4, pixels, metadata, structured data, redirects and accessibility QA as scoped.

## Client inputs required before production
Actual brand identity, supplied page mockups, approved products/SKUs/images/prices/specifications, shipping/returns policies, legal copy, support contact details, assessment logic, preferred apps/integrations, domain and Shopify collaborator access.

## Important
This is a design and interaction concept, not a production Shopify theme or connected commerce system. No payment processing, real email capture, live inventory, real reviews, safety certification, medical claims or professional assessment are represented.
