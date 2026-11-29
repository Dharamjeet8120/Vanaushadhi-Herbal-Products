# Vanaushadhi Backend

Spring Boot REST backend for the Vanaushadhi React/Vite website and admin panel.

## Stack
- Java 21+ (JDK 25 also works)
- Spring Boot 3.5.6 (Web, Data JPA, Security, Validation)
- MySQL 8
- JWT (JJWT 0.12.6)

## Run
1. Install JDK, Maven and MySQL 8.
2. (Optional) run `DB_SETUP.sql`; the JDBC URL also creates the DB if the user has permission.
3. Set environment variables (see `.env.example`). Nothing secret is stored in `application.properties`.

   | Variable | Purpose |
   |---|---|
   | `SPRING_DATASOURCE_PASSWORD` | MySQL password (user defaults to `root`, override with `SPRING_DATASOURCE_USERNAME`) |
   | `APP_JWT_SECRET` | **required**, random secret, 32+ characters (app will not start without it) |
   | `APP_ADMIN_USERNAME` | admin username (default `admin`) |
   | `APP_ADMIN_PASSWORD` | admin password. The admin is created, or its password updated, at every startup. If empty, no admin is created |
   | `APP_CORS_ALLOWED_ORIGINS` | comma separated website + admin origins (default `http://localhost:5173,http://127.0.0.1:5173,http://localhost:5174,http://127.0.0.1:5174`) |
   | `APP_SEED_PRODUCTS` | `true` (default) adds the 5 starter powders once, when the products table is empty |
   | `APP_UPLOAD_DIR` | image folder (default `uploads/products`) |
   | `APP_MAIL_ENABLED` | `true` = new enquiry par admin ko email (default `false`) |
   | `SPRING_MAIL_HOST` / `SPRING_MAIL_PORT` / `SPRING_MAIL_USERNAME` / `SPRING_MAIL_PASSWORD` | SMTP (Gmail: `smtp.gmail.com`, `587`, App Password) |
   | `APP_MAIL_FROM` / `APP_MAIL_ADMIN_TO` | from address / admin email(s), comma separated |
   | `APP_MAIL_CUSTOMER_ACK` | `true` = customer ko bhi "thank you" email |
   | `APP_ENQUIRY_MAX_PER_WINDOW` / `APP_ENQUIRY_WINDOW_MINUTES` | spam limit per IP (default 5 per 10 min, `0` = off) |
   | `APP_TRUST_PROXY` | `true` agar Nginx/load balancer ke peeche ho (X-Forwarded-For se IP) |

4. `mvn spring-boot:run` (server on `http://localhost:8080`).

The admin from `APP_ADMIN_USERNAME` / `APP_ADMIN_PASSWORD` is created on startup; if the password changed, it is updated.

## REST API
Admin routes need `Authorization: Bearer <token>`. Missing/invalid token gives `401`.

### Auth
- `POST /api/admin/login` `{ "username", "password" }` returns `{ "token", "username" }` (wrong credentials gives `401`)

### Products
- `GET /api/products[?category=...]` public, active only
- `GET /api/products/{id}` public, active only
- `GET /api/products/admin/all` admin, includes inactive
- `GET /api/products/admin/{id}` admin, any product
- `POST /api/products` admin create (`201`)
- `PUT /api/products/{id}` admin update
- `DELETE /api/products/{id}` admin delete (`204`)
- `POST /api/products/upload-image` admin, multipart field `file` (jpg/jpeg/png/gif/webp), returns `{ "imageUrl", "fileName" }`
- `GET /product-images/{filename}` public image

```json
{
  "name": "Neem Powder",
  "category": "Herbal Powders & Extracts",
  "botanicalName": "Azadirachta indica",
  "shortDescription": "Natural neem leaf powder ...",
  "description": "About Product text",
  "keyBenefits": "Natural botanical ingredient\nSuitable for skincare formulations",
  "applications": "Face masks, herbal soaps, hair packs",
  "plantPartUsed": "Leaves",
  "form": "Fine Powder",
  "appearance": "Green to Olive Green",
  "packaging": "Bulk & Customized Packaging Available",
  "storageInstructions": "Store in a cool, dry place ...",
  "metaTitle": "Neem Powder | Natural Herbal Neem Leaf Powder",
  "metaDescription": "Premium Neem Powder for ...",
  "slug": "neem-powder",
  "imageUrl": "/product-images/example.jpg",
  "active": true
}
```
Only `name` is required. `keyBenefits` is one benefit per line, `applications` is comma separated.
If `slug` is empty it is made from the name, and it is kept unique (`neem-powder-2`, ...).

Product extras (admin):
- `PATCH /api/products/{id}/status` `{ "active": false }` — sirf show/hide
- `POST /api/products/{id}/duplicate` — copy banata hai (inactive), `201`
- `POST /api/products/bulk` `{ "ids": [1,2], "action": "activate" | "deactivate" | "delete" }` → `{ updated, notFound }`
- `GET /api/products/slug/{slug}` public, active only
- Product JSON mein `gallery: ["/product-images/a.jpg", ...]` (max 12 extra photos, table `product_images`)

Herb Guide fields (product JSON): `showInHerbGuide` (boolean), `herbName`, `herbColor`, `herbNote`.
Website ka Herb Guide page sirf `showInHerbGuide = true` wale products dikhata hai
(botanical name, plant part, applications aur photo product se hi aate hain).

### Website content (FAQs, certifications)
- `GET /api/content?type=FAQ` public — active items in order (`type` = `FAQ` | `CERTIFICATION`)
- `GET /api/content/admin/all?type=FAQ` admin — all items
- `POST /api/content` `{ type, title, body, groupName, active }` (`201`)
- `PUT /api/content/{id}`, `DELETE /api/content/{id}`
- `PUT /api/content/reorder` `{ "ids": [..] }`
FAQ: `title` = question, `body` = answer, `groupName` = section. Certification: `title` = name, `body` = description.

First start only: default FAQs are added if there are none, and products whose names match the
starter herb list (Henna Powder, Amla Powder, ...) are switched on in the Herb Guide with colour/description.
After that, everything is managed from the admin panel.

### Categories
- `GET /api/categories` public — active categories in admin order + `activeProductCount`
- `GET /api/categories/admin/all` admin — all + `productCount`
- `POST /api/categories` `{ name, slug?, description?, active }` (`201`, duplicate name → `409`)
- `PUT /api/categories/{id}` — rename karne par products ki category bhi update hoti hai
- `DELETE /api/categories/{id}[?moveTo=Other Name]` — products hon to `moveTo` zaroori, warna `409`
- `PUT /api/categories/reorder` `{ "ids": [3,1,2] }`

On startup the 3 default categories (and any category already used by products) are added if missing.

### Enquiries
- `POST /api/enquiries` public `{ "name", "email", "phone", "subject", "message", "productId?", "productName?", "sourcePage?" }` → `201 { ok, id, message }`
  - hidden field `website` (honeypot) bhara ho to chupchaap ignore; ek IP se limit ke upar `429`
- `GET /api/enquiries` admin (full list, newest first — backward compatible)
- `GET /api/enquiries/admin/search?q=&field=all&status=NEW,QUOTED&subject=&contact=&from=2026-11-01&to=2026-11-30&productId=&sort=newest&page=1&size=25`
  → `{ content, page, size, totalElements, totalPages }` (`page` 1 se, `size` max 200)
  - `field`: all | name | email | phone | subject | message | product
  - `contact`: email | phone | both | no-phone
  - `sort`: newest | oldest | name-asc | name-desc | subject-asc | status
- `GET /api/enquiries/admin/export?...same filters` → list (max 10,000) for CSV
- `GET /api/enquiries/admin/stats` → `{ total, byStatus: { NEW, CONTACTED, QUOTED, CLOSED, SPAM }, today, week, month }`
- `GET /api/enquiries/admin/subjects` → `[{ name, count }]`
- `PATCH /api/enquiries/{id}` `{ "status": "CONTACTED", "adminNotes": "..." }`
- `POST /api/enquiries/admin/bulk` `{ "ids": [..], "action": "status", "value": "CLOSED" }` or `{ "action": "delete" }`
- `GET /api/enquiries/{id}` admin, `DELETE /api/enquiries/{id}` admin (`204`)

Enquiry statuses: `NEW → CONTACTED → QUOTED → CLOSED` (+ `SPAM`). Purani enquiries startup par `NEW` ho jaati hain.

### Error format
`{ "error": "message" }`; validation errors add `"fields": { "name": "must not be blank" }`.

## Notes
- Tables are created/updated by Hibernate (`ddl-auto=update`). Back up before changing this on a live DB.
- Uploaded images are stored in `uploads/products` (back this folder up).
- Product has no price field. `description` is shown as "About Product". New columns are added automatically by Hibernate (`ddl-auto=update`).
- Enquiry fields: `name, email (required), phone, subject, message, productId, productName, sourcePage, status, adminNotes`.
- Upgrade: sirf naya code chalayein — Hibernate naye tables/columns (`categories`, `product_images`, enquiry status/notes) khud bana deta hai. Pehle DB backup le lein.
