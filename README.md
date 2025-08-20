# CustomI18nApp

This is a **total i18n (internationalization) system** written with the help of the included **Angular 17+ library** and without using any storage. 
The application supports three languages: **uz, ru, en**. The system is fast, UX-friendly and works in TypeScript strict mode.

---

##  Goal

- Develop your own i18n engine (ngx-translate, i18next, etc. are not used). 
- Guarantee the same key-value tree in all languages via **type-check**. 
- UI can immediately start the language and be reactive. 
- Pluralization (plural) and parameterized translations. 
- Language detection (navigator.language) and store in localStorage. 
- Load language packs via lazy loading. 

---

##  File structure
src/i18n/
en.ts
ru.ts
uz.ts
index.ts
i18n.service.ts
translate.pipe.ts
locale-token.ts

---

##  Functionality

- **Translation pipe/function:** 
```html
<h1>{{ 'header.logo' | t }}</h1>
<p>{{ 'hero.title' | t : { name: 'Devs' } }}</p>

 ## Launch
 ng serve

 ## Build
 ng build

## For help
 ng generate --help

  






