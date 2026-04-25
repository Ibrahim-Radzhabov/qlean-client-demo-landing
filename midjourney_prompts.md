# Промпты для Midjourney — Лендинг клининговой компании

> **Версия Midjourney:** v6.1  
> **Стилистика:** тёплые тона, естественное освещение, минимализм, уют и чистота  
> **Цветовая палитра:** офф-вайт `#FAFAF9`, изумруд `#5D7A6B`, тёплое золото `#C9A97E`  
> **Общие параметры:** `--style raw` для фотореализма без стилизации MJ

---

## БЛОК 1 — HERO (До/После)

> Главный визуальный приём — интерактивное «протирание». Нужны две парные фотографии одного ракурса.
>
> **Важно:** для максимального совпадения ракурсов — сгенерируйте «После», затем используйте его как `--cref` + `--cw 100` при генерации «До». Или используйте один seed: `--seed 12345` на обоих промптах.

### 1.1 Hero — «До» (грязный вариант)

```
modern apartment living room, slightly messy and dusty interior, visible dust particles floating in sunlight streaming through large windows, cluttered coffee table with scattered items, unvacuumed carpet, smudged fingerprints on glass surfaces, muted desaturated warm tones, soft haze in the air, Canon EOS R5, 35mm lens, shallow depth of field, editorial interior photography, photorealistic --ar 16:9 --v 6.1 --style raw --no people text watermark logo
```

### 1.2 Hero — «После» (чистый вариант)

```
modern apartment living room, immaculately clean and pristine, sparkling windows with golden sunlight streaming through, minimalist decor perfectly arranged, freshly vacuumed carpet with clean parallel lines, gleaming glass surfaces reflecting warm light, fresh bright inviting atmosphere, golden hour warmth, Canon EOS R5, 35mm lens, shallow depth of field, editorial interior photography, photorealistic --ar 16:9 --v 6.1 --style raw --no people text watermark logo clutter mess dust
```

---

## БЛОК 2 — ПРОБЛЕМА (фото бытового хаоса)

> Асимметричная сетка из 4–5 фото. Стиль — честный, но не отталкивающий, lifestyle-эстетика.

### 2.1 Пыльные полки

```
close-up of wooden bookshelf covered in visible dust layer, soft natural side lighting revealing dust particles, warm amber tones, cozy living room blurred in background, shallow depth of field, lifestyle interior photography, photorealistic detail shot, editorial quality --ar 4:3 --v 6.1 --style raw --no people text watermark
```

### 2.2 Разводы на зеркале

```
bathroom mirror with visible water spots and dried streaks, modern bathroom interior reflected in the glass, soft diffused overhead lighting, focus on smudges and water marks on glass surface, teal and white tones, editorial detail photography, photorealistic --ar 4:3 --v 6.1 --style raw --no people text watermark
```

### 2.3 Хаос на кухне

```
modern kitchen countertop after breakfast, coffee ring stains on white marble, scattered crumbs near toaster, unwashed ceramic mug, utensils left out, warm morning light from kitchen window, overhead bird's-eye angle, relatable mess, lifestyle photography, photorealistic --ar 4:3 --v 6.1 --style raw --no people text watermark
```

### 2.4 Грязная плита

```
close-up of modern induction stovetop with cooking splatters, grease spots, dried food residue on black glass surface, dramatic side lighting emphasizing stain texture, warm kitchen background bokeh, macro detail photography, photorealistic --ar 4:3 --v 6.1 --style raw --no people text watermark
```

### 2.5 Беспорядок в ванной

```
bathroom countertop cluttered with scattered toiletries, toothpaste spots on mirror, water marks on chrome fixtures, damp towels hanging unevenly, soft overhead bathroom lighting, wide angle view, lifestyle interior photography, photorealistic --ar 4:3 --v 6.1 --style raw --no people text watermark
```

---

## БЛОК 3 — УСЛУГИ (Bento-grid карточки)

> Для каждой услуги — пара до/после для hover-эффекта «протирания». Используйте `--seed` для совпадения ракурсов.

### 3.1 Генеральная уборка (главная карточка 2×2)

**До:**
```
wide shot of spacious modern apartment, general household mess, items scattered on hardwood floor, dusty surfaces, cluttered shelves, unmade bed visible through open bedroom door, natural afternoon light, warm muted tones, 24mm wide angle lens, lifestyle interior photography, photorealistic --ar 1:1 --v 6.1 --style raw --no people text watermark
```

**После:**
```
wide shot of spacious modern apartment, perfectly clean and organized, gleaming hardwood floors, tidy shelves with curated decor, neatly made bed with crisp white linens visible through open bedroom door, fresh flowers in ceramic vase, bright airy atmosphere, golden sunlight flooding in, 24mm wide angle lens, magazine-quality interior photography, photorealistic --ar 1:1 --v 6.1 --style raw --no people text watermark clutter mess dust
```

### 3.2 Поддерживающая уборка (карточка 1×2)

**После:**
```
modern Scandinavian apartment interior, casually clean and well-maintained, soft afternoon light through sheer curtains, folded knit blanket on linen sofa, organized bookshelf, clean light wood floors, warm off-white and sage green tones, comfortable lived-in feel, medium shot, lifestyle photography, photorealistic --ar 1:2 --v 6.1 --style raw --no people text watermark clutter
```

### 3.3 После ремонта (карточка 1×1)

**После:**
```
freshly renovated empty apartment interior, pristine white walls, new light hardwood floors gleaming with reflected window light, zero construction dust, bright clean architectural space ready for move-in, large windows flooding room with natural light, wide angle shot, architectural interior photography, photorealistic --ar 1:1 --v 6.1 --style raw --no people text watermark furniture clutter
```

### 3.4 Уборка офиса (карточка 1×1)

**После:**
```
modern open-plan office space, perfectly clean and organized, spotless glass partitions, aligned ergonomic chairs at tidy desks, polished concrete floor, large floor-to-ceiling windows with city view, professional minimalist atmosphere, natural daylight, corporate interior photography, photorealistic --ar 1:1 --v 6.1 --style raw --no people text watermark clutter
```

---

## БЛОК 4 — ДОВЕРИЕ (клинеры и клиенты)

> Портреты для карточек «команда» и аватарки отзывов. Должны выглядеть как реальные люди — дружелюбно, профессионально, без стоковой неестественности.

### 4.1 Портреты клинеров

**Клинер 1 — Анна (28–32):**
```
waist-up portrait of a friendly Slavic woman age 30, wearing a clean muted sage green polo shirt uniform, warm genuine smile, hair tied back in neat ponytail, soft studio lighting with warm tones, neutral light beige background, natural look with minimal makeup, professional headshot style, photorealistic --ar 3:4 --v 6.1 --style raw --no heavy makeup jewelry accessories text watermark
```

**Клинер 2 — Мария (35–40):**
```
waist-up portrait of a kind Slavic woman age 37, wearing a clean muted sage green polo shirt uniform, confident approachable expression, hair in practical low bun, soft studio lighting with warm golden tones, neutral light beige background, professional headshot style, photorealistic --ar 3:4 --v 6.1 --style raw --no heavy makeup jewelry accessories text watermark
```

**Клинер 3 — Елена (25–28):**
```
waist-up portrait of a cheerful Slavic woman age 26, wearing a clean muted sage green polo shirt uniform, bright natural smile, short practical bob haircut, soft studio lighting with warm tones, neutral light beige background, professional headshot style, photorealistic --ar 3:4 --v 6.1 --style raw --no heavy makeup jewelry accessories text watermark
```

### 4.2 Аватары клиентов для отзывов

**Клиент 1 — Алексей, 34 (IT-специалист):**
```
casual shoulders-up portrait of a Slavic man age 34, wearing casual knit sweater, relaxed genuine expression with slight smile, modern apartment background with soft bokeh, natural window lighting, shallow depth of field, candid lifestyle photography, photorealistic --ar 1:1 --v 6.1 --style raw --no heavy styling formal clothes text watermark
```

**Клиент 2 — Ольга, 38 (мама двоих детей):**
```
casual shoulders-up portrait of a Slavic woman age 38, warm sincere smile, comfortable casual clothing, bright kitchen or living room background with soft bokeh, natural daylight, cozy home atmosphere, candid lifestyle photography, photorealistic --ar 1:1 --v 6.1 --style raw --no heavy makeup formal clothes text watermark
```

**Клиент 3 — Дмитрий, 42 (бизнесмен):**
```
casual shoulders-up portrait of a well-groomed Slavic man age 42, wearing quality casual button-up shirt, confident approachable expression, neutral modern interior background with soft bokeh, soft professional lighting, editorial portrait style, photorealistic --ar 1:1 --v 6.1 --style raw --no formal suit tie text watermark
```

---

## БЛОК 5 — КОНСТРУКТОР ЦЕНЫ

### 5.1 Фоновая иллюстрация (flat-lay)

```
overhead flat-lay of premium cleaning supplies on white marble surface, sage green microfiber cloth folded neatly, elegant eco-friendly glass spray bottle with green label, yellow rubber gloves, small succulent plant in ceramic pot, soft natural shadows, pastel and muted green accent colors, clean premium product photography, photorealistic --ar 16:9 --v 6.1 --style raw --no people text watermark brand logos
```

---

## БЛОК 6 — ФИНАЛ (эмоциональный якорь)

### 6.1 Hero-фон финального блока

```
serene modern living room at golden hour, woman relaxing on comfortable linen sofa reading a book with feet up, perfectly clean minimalist interior, warm golden sunlight flooding through floor-to-ceiling windows, soft throw blankets, clean hardwood floor, slight lens flare, dreamlike atmospheric quality, wide angle, lifestyle editorial photography, photorealistic --ar 16:9 --v 6.1 --style raw --no mess clutter dust text watermark
```

---

## ВИДЕО — Рекомендации

> Midjourney не генерирует видео. Ниже — промпты адаптированы для **Runway Gen-3** / **Kling** / **Sora**, сохраняя стилистику проекта.

### V1 — Фоновое видео для hero (зацикленное, 5–10 сек)

**Для Runway Gen-3 / Sora:**
```
Slow motion, golden hour sunlight slowly moving across a clean modern apartment interior, dust-free gleaming surfaces, sheer white curtains gently billowing from an open window, camera slowly panning right, warm golden tones, cinematic shallow depth of field, 4K, no people, silent ambient scene
```

### V2 — Процесс уборки (10–15 сек)

**Для Runway Gen-3 / Kling:**
```
Cinematic montage of professional cleaning: close-up of gloved hands wiping a glass surface in smooth circular motions, mop gliding across light hardwood floor, satisfying spray mist from bottle onto white marble countertop, slow motion detail shots, warm natural lighting, ASMR visual aesthetic, 4K
```

### V3 — Видео-отзыв (15–30 сек)

> Рекомендуется снять реальное видео или использовать **Kling** (лучше всех для реалистичного движения лица):
```
Slavic woman in her 30s sitting on a clean linen sofa in bright modern apartment, talking directly to camera with genuine warm smile, natural daylight from large windows, authentic relaxed testimonial feel, slightly handheld camera movement, vertical format 9:16, cinematic depth of field
```

---

## ИКОНКИ

> Midjourney не оптимален для иконок (лучше использовать готовые наборы: Lucide / Phosphor / Heroicons). Но если нужна кастомная графика:

```
minimalist line icon set on white background, thin 1.5px stroke, rounded corners, muted sage green color, icons for cleaning service: spray bottle, broom, sparkle shine symbol, clock, shield guarantee, star rating, house, office building, washing machine, window, consistent geometric style, flat vector, 24x24 grid --ar 1:1 --v 6.1 --no gradient shadow 3d realistic texture background
```

---

## Ключевые отличия от исходных промптов

| Что изменено | Почему |
|---|---|
| Прозаические описания → дескрипторы через запятую | Midjourney парсит дескрипторы, не предложения. Запятые = чёткое разделение концептов |
| Добавлены `--ar`, `--v 6.1`, `--style raw` | Обязательные параметры MJ для контроля формата и фотореализма |
| «No people» и прочее → `--no` параметр | Нативный негативный промпт Midjourney вместо текстового описания |
| «Shot on Canon EOS R5» → внутри дескрипторов | MJ понимает камеру и линзу как стилевые маркеры |
| «Russian woman» → «Slavic woman» | MJ лучше интерпретирует этническую группу, чем национальность |
| Убрана избыточная проза | Каждый токен в MJ должен быть нагружен визуальной информацией |
| Добавлены советы по `--seed` и `--cref` | Для до/после пар критично совпадение ракурса и композиции |
| Видео-промпты вынесены в Runway/Kling/Sora | MJ не генерирует видео — указаны правильные инструменты |

---

## Чеклист готового контента

| # | Элемент | Кол-во | Формат MJ (`--ar`) | Приоритет |
|---|---------|--------|-------------------|-----------|
| 1 | Hero до/после (пара) | 1 пара | `--ar 16:9` | 🔴 |
| 2 | Фото проблем | 5 шт | `--ar 4:3` | 🟡 |
| 3 | Bento-grid услуги (до/после) | 4 пары | `--ar 1:1` / `--ar 1:2` | 🔴 |
| 4 | Портреты клинеров | 3 шт | `--ar 3:4` | 🟡 |
| 5 | Аватары клиентов | 3 шт | `--ar 1:1` | 🟡 |
| 6 | Flat-lay конструктора | 1 шт | `--ar 16:9` | 🟢 |
| 7 | Hero финального блока | 1 шт | `--ar 16:9` | 🟡 |
| 8 | Иконки (если кастом) | 1 сет | `--ar 1:1` | 🟢 |

> 🔴 = нужно до старта · 🟡 = нужно к первому показу · 🟢 = можно добавить позже
