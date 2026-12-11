# Project workflow
This repository, pkarandish/website-design, is the source of truth for Bushehr Shop. Do not push future changes to kitchen-shop.
The user authorizes committing and pushing completed changes here. Run npm run build before pushing. Keep existing hero artwork, overlaid header, Persian RTL layout, current catalog, and WhatsApp link.
Profile data is local to the browser; real authentication and checkout require backend services.
Do not track node_modules, dist, or secrets. Cloudflare Pages: branch main, build npm run build, output dist.
