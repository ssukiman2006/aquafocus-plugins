# Дизайн-система «АкваФокус» (dark-blue edition)

**Продукт:** Pomodoro-таймер с аквариумом. За сфокусированные минуты пользователь получает рыбок и заселяет аквариум.
**Версия:** 1.1.0 · **Статус:** перестроена под существующий Figma-файл (тёмно-серый фон + синий акцент).

> Этот файл и `tokens/tokens.json` — единственный источник истины. Значения из файла Figma сверены по превью: `#000000`, `#444444`, `#464446`, `#545759`, `#3A8EBA`, `#001A91`. Подробности — `FIGMA_AUDIT.md`.
> Доступ к слоям пока только `view`; после получения edit-доступа типографика и размеры будут уточнены.

---

## 0. Как пользоваться

1. `tokens/tokens.json` — все цвета, отступы, радиусы, тени, движение, алиасы.
2. `tokens/figma-variables.csv` — импорт переменных в Figma.
3. `DESIGN_SYSTEM.md` — правила, компоненты, экраны, master-prompt.
4. `assets/` — векторные рыбки/декор/фоны в неоновой тёмной палитре.
5. design-skill передавать этот файл + токены + `README.md`.

---

## 1. Принципы

| Принцип | Реализация |
|---|---|
| **Тёмный фокус** | Рабочий экран — почти чёрный. Ничего не мигает, ring — единственный динамичный элемент. |
| **Свет награды** | Рыбки и завершение сессии — самые светлые и цветные объекты во всём интерфейсе. |
| **Синий как система** | `#3A8EBA` — основной сигнал, `#001A91` — редкий «сильный» акцент (оплаченный тариф, легендарная рыбка). |
| **Глубина вместо шума** | Слои различаются не обводками, а graduation между `#000`, `#242425`, `#444444`, `#545759`. |
| **Игра, но сдержанно** | Игровые элементы (рыбки, стрики) живут в аквариуме и карточках, не в таймере. |
| **Доступность** | Неон — декорация; смысл передаётся текстом и иконкой, не только цветом. |

---

## 2. Продуктовая модель

- Сессия 25/5/15 мин; после 4 сессий — длинный перерыв.
- Валюта: рыбки + фокус-минуты; стрик — дни подряд.
- Редкости: common → uncommon → rare → epic → legendary.
- Аквариум: слоты 8–12, уровни 1–5, декор и фон меняются с уровнем.
- События: `session_start`, `session_complete`, `fish_received`, `tank_full`, `streak_milestone`.

---

## 3. Фундамент

### 3.1 Цвета

#### Примитивы

| Группа | Значения |
|---|---|
| **Abyss** (основной синий) | 50 `#EAF6FC` · 100 `#C9E6F5` · 200 `#93CDEA` · 300 `#5AAED6` · **400 `#3A8EBA`** · 500 `#2E7399` · 600 `#245B7B` · 700 `#1C4561` · 800 `#143348` · 900 `#0D2231` · 950 `#07131C` |
| **Signal** (сильный акцент) | 300 `#2A55D9` · **400 `#001A91`** · 500 `#001478` · 600 `#00105C` |
| **Slate** (нейтральный) | 0 `#FFFFFF` · 50 `#F5F6F7` · 100 `#E6E8EA` · 200 `#C4C9CD` · 300 `#9AA3A9` · 400 `#6E7C84` · 500 `#545759` · 600 `#4A4A4A` · 650 `#464446` · 700 `#444444` · 800 `#2A2B2D` · 900 `#141517` · 950 `#000000` |
| **Mint** (неон) | 300 `#5FD3C4` · 400 `#2FB8A6` · 500 `#1F8E80` |
| **Violet** (неон) | 300 `#C9A9FF` · 400 `#A77BFF` · 500 `#8554E8` |
| **Gold** (неон) | 300 `#FFD97A` · 400 `#FFC857` · 500 `#E5A82E` |
| **Coral** (ошибка/энергия) | 300 `#FF9E8A` · 400 `#F26E54` · 500 `#D6513B` |

**Правило:** 70% surface `#000–#444`, 20% abyss, 10% неон/сигнал. `#001A91` — не чаще одного элемента на экран.

#### Семантика (режим Dark — основной)

| Роль | Dark | Light (альтернатива «день») |
|---|---|---|
| `bg.base` | `#000000` | `#F5F6F7` |
| `bg.surface` | `#141517` | `#FFFFFF` |
| `bg.surface2` | `#444444` | `#E6E8EA` |
| `bg.surface3` | `#464446` | `#C4C9CD` |
| `bg.surface4` | `#545759` | `#9AA3A9` |
| `bg.overlay` | `rgba(0,0,0,.68)` | `rgba(0,0,0,.45)` |
| `text.primary` | `#F2F6F8` | `#07131C` |
| `text.secondary` | `#A9B4BC` | `#245B7B` |
| `text.muted` | `#74828A` | `#545759` |
| `text.linkOnSurface` | `#C9E6F5` | `#1C4561` |
| `text.inverse` | `#07131C` | `#FFFFFF` |
| `border.subtle` | `#2A2B2D` | `#C4C9CD` |
| `border.strong` | `#545759` | `#9AA3A9` |
| `brand.primary` | `#3A8EBA` | `#2E7399` |
| `brand.primaryHover` | `#5AAED6` | `#3A8EBA` |
| `brand.primaryPressed` | `#2E7399` | `#245B7B` |
| `brand.signal` | `#001A91` | `#001A91` |
| `brand.onPrimary` | `#FFFFFF` | `#FFFFFF` |
| `focus.ring` | `rgba(58,142,186,.50)` | `rgba(46,115,153,.35)` |
| `success` | `#2FB8A6` | `#1F8E80` |
| `warning` | `#FFC857` | `#E5A82E` |
| `error` | `#F26E54` | `#D6513B` |
| `info` | `#3A8EBA` | `#2E7399` |
| `glass.fill` | `rgba(255,255,255,.06)` | `rgba(255,255,255,.70)` |
| `glass.border` | `rgba(255,255,255,.10)` | `rgba(255,255,255,.80)` |

#### Редкости (неон на тёмном)

| Редкость | Цвет | Иконка |
|---|---|---|
| common | `#9AA3A9` | точка |
| uncommon | `#5FD3C4` | лист |
| rare | `#5AAED6` | капля |
| epic | `#A77BFF` | звезда |
| legendary | `#FFD97A` | корона |

**Градиенты и эффекты**
- Аквариум: `linear-gradient(180deg,#07131C 0%,#0D2231 55%,#143348 100%)` + radial `#3A8EBA` 28% сверху.
- Карточка рыбки: `glass.fill` + blur 12px + `glass.border`.
- Неоновое свечение рыбки: `0 0 28px rgba(58,142,186,.35)`.
- Прозрачности: 4, 8, 12, 24, 48, 64, 80%.

#### 3.1.1 Проверенный контраст (WCAG 2.1)

Значения посчитаны по формуле WCAG, а не «на глаз». Порог для обычного текста — **4.5:1**, для крупного и элементов интерфейса — 3:1.

| Пара | Контраст | Вердикт |
|---|---|---|
| `#F2F6F8` на `#000000` | 19.31:1 | отлично |
| `#F2F6F8` на `#141517` | 16.80:1 | отлично |
| `#F2F6F8` на `#444444` | 8.96:1 | отлично |
| `#A9B4BC` на `#141517` | 8.65:1 | отлично |
| `#74828A` на `#141517` | 4.61:1 | проходит (muted) |
| `#3A8EBA` на `#000000` | 5.76:1 | проходит |
| `#3A8EBA` на `#444444` | 2.67:1 | **не использовать как текст** |
| `#C9E6F5` на `#444444` | 7.48:1 | ссылки на серых поверхностях |
| `#FFFFFF` на `#3A8EBA` | 3.65:1 | **только крупный текст/иконки** |
| `#FFFFFF` на `#2E7399` | 5.21:1 | основной filled-кнопочный цвет |
| `#FFFFFF` на `#245B7B` | 7.35:1 | hover |
| `#F2F6F8` на `#001A91` | 12.41:1 | signal-кнопки |

**Вывод, зашитый в токены:** filled-кнопка = фон `#2E7399` (abyss.500), hover `#245B7B`, pressed `#1C4561`, текст `#FFFFFF`. Яркий `#3A8EBA` остаётся для ring, ссылок, иконок и выделений на чёрном фоне. Muted-текст — `#74828A` в Dark и `#545759` в Light.

### 3.2 Типографика

**Шрифты:** `Inter` — интерфейс; `Space Grotesk` — цифры таймера и статистики (tabular). Fallback `system-ui, -apple-system, "Segoe UI", sans-serif`. *После получения edit-доступа сверю с фактическими стилями файла.*

| Роль | Размер / line-height | Weight | Letter-spacing |
|---|---|---|---|
| Display | 40 / 48 | 800 | -1.2px |
| H1 | 32 / 40 | 700 | -0.8px |
| H2 | 24 / 32 | 700 | -0.48px |
| H3 | 20 / 28 | 600 | 0 |
| Body L | 16 / 24 | 400 | 0 |
| Body | 14 / 22 | 400 | 0 |
| Caption | 12 / 18 | 500 | 0.12px |
| Overline | 11 / 16 | 700 | 0.88px, UPPERCASE |
| Timer XL | 64 / 72 | 700 | -1.92px, tabular |
| Timer M | 28 / 34 | 700 | -0.02em, tabular |
| Number | 18 / 24 | 700 | tabular |

Бренд-подпись на экране таймера: **«Focus on what matters»** (в текущем файле опечатка `mafters` — исправить).

### 3.3 Отступы, сетка

База 4px: `2, 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96`. Карточка 16/20, модалка 24, экран 20/24/32.
Mobile 4 колонки (gutter 16, margin 20), tablet 8 (20/24), desktop 12 (24/32, max 1200). Брейкпоинты 360/414/768/1024/1440. Safe area 44/34.

### 3.4 Радиусы, границы, тени

Радиусы: `8 / 12 / 16 / 24 / 32 / 999`. Кнопки — пилюли, карточки 16, модалки 24, аватар рыбки full.
Границы: 1px `border.subtle`, 2px `brand.primary` у выбранного, 1px dashed `border.strong` у пустых слотов.

| Токен | Значение |
|---|---|
| `shadow.sm` | `0 2px 8px rgba(0,0,0,.40)` |
| `shadow.md` | `0 8px 24px rgba(0,0,0,.55)` |
| `shadow.lg` | `0 16px 40px rgba(0,0,0,.65)` |
| `shadow.glow` | `0 0 0 4px rgba(58,142,186,.30)` |
| `shadow.neon` | `0 0 28px rgba(58,142,186,.35)` |
| `shadow.innerTank` | `inset 0 -12px 32px rgba(0,0,0,.45)` |

### 3.5 Движение

`fast 150ms` · `base 250ms` · `slow 400ms` · `celebrate 700ms` · пузыри 4000ms · плавание рыбки 12000ms.
Easing: `out cubic-bezier(.22,1,.36,1)`, `inOut cubic-bezier(.65,0,.35,1)`, `spring cubic-bezier(.34,1.56,.64,1)`.
Паттерны: пузыри поднимаются linear loop; рыбка плавает ease-in-out; награда scale 0.6→1.06→1; ring — stroke-dashoffset linear. Reduced motion: убрать циклы и scale, оставить opacity 150ms.

### 3.6 Иконки

Outline, сетка 24, stroke 2, round caps, `currentColor`, размеры 16/20/24/32. Набор: `play`, `pause`, `reset`, `skip`, `fish`, `timer`, `tank`, `stats`, `settings`, `streak`, `plus`, `close`, `chevron`, `lock`, `check`, `sound-on/off`, `sparkle`, `crown`, `leaf`, `drop`, `star`, `bubbles`, `hourglass`, `edit`, `share`, `warning`.

### 3.7 Изображения

В `assets/` — векторные SVG в неоновой тёмной палитре (AI-PNG-генерация пока недоступна, `Invalid credential`).

| Файл | Назначение | Формат | Alt-текст |
|---|---|---|---|
| `fish-coral.svg` | Стальная рыбка common | 1:1 | «Стальная рыбка, редкость common» |
| `fish-blue.svg` | Неоновая синяя rare | 1:1 | «Неоновая голубая рыбка, rare» |
| `fish-pink.svg` | Неоновая фиолетовая epic | 1:1 | «Фиолетовая рыбка с короной, epic» |
| `aquarium-bg.svg` | Фон аквариума 16:9 | 16:9 | декоративный, `aria-hidden` |
| `decor-set.svg` | Водоросли, кораллы, ракушка, камешки, пузыри | набор | «Водоросли и кораллы» |
| `empty-state.svg` | Пустой аквариум | 4:3 | «Пустой аквариум со спящей рыбкой» |

Именование: `fish-{color}-{rarity}.svg` · `decor-{name}.svg` · `bg-{scene}.svg` · `ill-{state}.svg`. Рыбок не растягивать; в аквариуме давать `shadow.neon`; при Light-теме рыбок не инвертировать, лишь затемнить фон на 10%.

### 3.8 Невизуальные состояния

Haptics: старт — light, завершение — success, получение рыбки — double tap. Звук «пузырь» по завершении — по умолчанию выключен.

---

## 4. Токены

Слои: `primitive` → `semantic` → `component`. Компонентные токены ссылаются на семантику, не на hex.
Именование: `--color-brand-primary-hover`, `--space-4`, `--radius-md`, `--duration-base`, `--shadow-neon`.
Figma-коллекции: `Primitives` (Default), `Semantic` (**Dark по умолчанию**, Light), `Component` (Dark / Light). Файлы: `tokens/tokens.json`, `tokens/figma-variables.csv`.

---

## 5. Компоненты

### 5.1 Атомы

| Компонент | Варианты | Состояния |
|---|---|---|
| Button | primary / signal / secondary / ghost / icon | default, hover, focus, pressed, disabled, loading |
| IconButton | набор иконок | как Button, 44×44 |
| Input | text, number, search | default, focus, error, disabled, filled |
| Slider | длительность 5–60, шаг 5 | default, dragging, disabled |
| Switch / Checkbox / Radio | on/off, checked | focus, disabled |
| Chip / Tag | редкость, фильтр, стрик | selected, disabled |
| Badge | count, dot | — |
| Avatar (fish) | 5 редкостей, 3 размера | locked |
| Divider / Tooltip / Skeleton | — | shimmer 1.4s |
| Progress | linear, ring | determinate / indeterminate |
| Toast | success, info, error | auto-dismiss 3s |

### 5.2 Молекулы и organisms

| Компонент | Варианты / состояния |
|---|---|
| **TimerRing** | focus `#3A8EBA`, shortBreak `#2FB8A6`, longBreak `#FFC857`; running / paused / completed |
| **SessionCard** | upcoming / active / completed |
| **FishCard** | rarity × status(locked / owned / new / selected) |
| **AquariumTank** | level 1–5 × empty / populated / full |
| **RewardModal** | reveal → claimed, анимация 700ms |
| **StreakBadge** | active / broken / milestone |
| **PointsPill** | рыбки / минуты, animate-on-change |
| **StatsChart** | weekly / monthly / empty |
| **TaskRow** | active / done / overdue |
| **SegmentedControl / TabBar** | selected / inactive |
| **EmptyState / OnboardingSlide / SettingsRow / Modal / BottomSheet** | по контексту |

### 5.3 Матрица состояний

`default · hover · focus-visible · pressed · disabled · loading · error · success · selected · locked`. Focus = `shadow.glow` + 2px border. Disabled = opacity .4 без свечения. Каждое состояние обязано существовать в Figma как variant.

### 5.4 Variant properties

`Button: Type=Primary/Signal/Secondary/Ghost/Icon, Size=S/M/L, State=...`
`FishCard: Rarity=Common/Uncommon/Rare/Epic/Legendary, Status=...`
`TimerRing: Mode=Focus/ShortBreak/LongBreak, State=Running/Paused/Completed`
`AquariumTank: Level=1..5, State=Empty/Populated/Full`

---

## 6. Экраны и паттерны

1. **Timer** — ring + `25:00` + подпись «Focus on what matters» + daily goal. Во время сессии только таймер и пауза.
2. **Session complete** — RewardModal с неоновой рыбкой, +минуты, стрик.
3. **Aquarium** — тёмный фон, слоты, tap → FishCard, кнопка «Новая рыбка».
4. **Collection** — сетка FishCard, фильтры-чипы по редкости, locked карточки.
5. **Stats** — стрик, минуты, рыбки, bars, достижения.
6. **Settings** — длительности, звук, haptics, тема (Dark / Light / System), уведомления.
7. **Onboarding** — 3 слайда + разрешение на уведомления.
8. **Premium** — редкие рыбки, темы аквариума, без агрессивного давления.

---

## 7. Контент и тон

Дружелюбно, спокойно, без давления. Примеры:

| Место | Текст |
|---|---|
| Tagline | Focus on what matters |
| Старт | «Начинаем 25 минут фокуса» |
| Завершение | «Отлично! +1 рыбка и +25 минут» |
| Перерыв | «Передохни 5 минут — рыбки подождут» |
| Пусто | «Пока пусто. Одна сессия — и появится первая рыбка» |
| Ошибка | «Не получилось сохранить. Попробуй ещё раз» |

Правила: `25 мин` через неразрывный пробел; один восклицательный знак на экран; заголовки и кнопки с заглавной.

---

## 8. Доступность

- Контраст текста ≥ 4.5:1 на `#000/#444`; неонные цвета — не единственный носитель смысла.
- Touch target ≥ 44×44; видимый focus ring; иконки редкости + подпись.
- Reduced motion, `prefers-color-scheme`, announce завершения сессии для VoiceOver/TalkBack.
- У рыбок — alt-текст, у декора — `aria-hidden`; не мигать чаще 3 Гц.

---

## 9. Do / Don't

**Do:** auto layout, constraints фона, variants вместо дублей, ссылки на токены, тест в Light и Dark.
**Don't:** пастельные цвета из старой версии системы; `#000` как цвет текста; хардкод hex; тени на иконках; более одного `#001A91` на экране; анимация без reduced-motion.

---

## 10. Figma и governance

Страницы: `00 Cover` · `01 Foundations` · `02 Tokens` · `03 Components` · `04 Patterns` · `05 Screens` · `06 Guidelines` · `07 Changelog`.
Именование: `[Category]/[Name] -- Type=X, Size=Y, State=Z`.
Библиотека `AkvaFocus DS`, все цвета — переменные, все тексты — текстовые стили.
Версия SemVer `1.1.0`; changelog фиксирует дату, автора, изменение.

---

## 11. Чек-лист

- [x] Палитра под текущий файл + неоновые редкости + Light/Dark
- [x] Типографика, отступы, сетка, радиусы, тени, движение
- [x] Иконки, ассеты, alt-тексты, haptics
- [x] Токены 3 слоя, Figma Variables, naming
- [x] Компоненты, состояния, variant properties
- [x] Экраны, контент, тон, доступность, governance
- [ ] Сверка типовых размеров и шрифтов после получения edit-доступа к Figma

---

## 12. Master-prompt для skill

```text
Используй DESIGN_SYSTEM.md и tokens/tokens.json как единственный источник истины.
Проект: Pomodoro «АкваФокус» — за фокус-минуты пользователь получает рыбок и заселяет аквариум.
База тёмно-синяя: #000/#444/#545759 поверхности, #3A8EBA основной акцент, #001A91 редкий сильный акцент,
неоновые цвета редкостей. Режим Dark по умолчанию, Light — альтернатива.
Шрифты Inter + Space Grotesk для цифр, отступы кратны 4px, тени и glow только из токенов.
Компоненты и состояния — строго из раздела 5. Ассеты — из assets/ неоновые SVG, новые стили не выдумывать.
Подпись таймера: «Focus on what matters». Предусмотри доступность и reduced-motion.
Новые значения добавляй в токены и поднимай версию, не хардкодь в макете.
```
