# АкваФокус — шпаргалка (v1.1.0)

Быстрая памятка для design-skill и ручного макетирования. Полные правила — `DESIGN_SYSTEM.md`, значения — `tokens/tokens.json`.

## Цвета

| Назначение | Значение |
|---|---|
| Базовый фон | `#000000` |
| Поверхность карточки | `#141517` |
| Поверхность 2 / 3 / 4 | `#444444` / `#464446` / `#545759` |
| Основной текст | `#F2F6F8` |
| Вторичный текст | `#A9B4BC` |
| Muted | `#74828A` (Dark) / `#545759` (Light) |
| Акцент (ring, ссылки на чёрном) | `#3A8EBA` |
| Ссылка на серой поверхности | `#C9E6F5` |
| Сильный акцент | `#001A91` (макс. 1 на экран) |
| Filled-кнопка | фон `#2E7399`, hover `#245B7B`, pressed `#1C4561`, текст `#FFFFFF` |
| Success / warning / error | `#2FB8A6` / `#FFC857` / `#F26E54` |

**Редкости:** common `#9AA3A9` · uncommon `#5FD3C4` · rare `#5AAED6` · epic `#A77BFF` · legendary `#FFD97A`. Всегда дублировать иконкой и текстом.

## Типографика

`Inter` + `Space Grotesk` для цифр. Display 40/48·800 · H1 32/40·700 · H2 24/32·700 · H3 20/28·600 · Body 16/24 и 14/22 · Caption 12/18·500 · Overline 11/16·700 · Timer 64/72·700 tabular.

Подпись таймера: **Focus on what matters**.

## Геометрия

Отступы кратны 4: `4 8 12 16 20 24 32 40 48 64`. Радиусы `8 12 16 24 32 999`. Кнопки — пилюли, карточки 16, модалки 24.
Тени: `sm 0 2px 8px rgba(0,0,0,.4)` · `md 0 8px 24px rgba(0,0,0,.55)` · `glow 0 0 0 4px rgba(58,142,186,.3)` · `neon 0 0 28px rgba(58,142,186,.35)`.
Сетка: mobile 4 col/16/20 · tablet 8/20/24 · desktop 12/24/32, max 1200. Safe area 44/34.

## Движение

`fast 150ms` · `base 250ms` · `slow 400ms` · `celebrate 700ms` · пузыри 4000ms · рыбка 12000ms. Easing `cubic-bezier(.22,1,.36,1)` / spring `(.34,1.56,.64,1)`. Reduced motion: только opacity 150ms.

## Компоненты (обязательные состояния)

`default · hover · focus-visible · pressed · disabled · loading · error · success · selected · locked`

Ключевые: `TimerRing` (focus/break/longBreak × running/paused/completed), `FishCard` (rarity × status), `AquariumTank` (level × state), `RewardModal`, `StreakBadge`, `PointsPill`, `StatsChart`, `Toast`, `TabBar`, `EmptyState`.

## Правила «не нарушать»

1. Не хардкодить hex — только токены.
2. `#001A91` — не чаще одного элемента на экран.
3. Белый текст на `#3A8EBA` не использовать (3.65:1) — только на `#2E7399` и темнее.
4. Редкость не передавать только цветом.
5. Touch target ≥ 44px, видимый focus ring.
6. Новое значение → в токены + версия, а не в макет.

## Ассеты

`assets/fish-*.svg` · `aquarium-bg.svg` · `decor-set.svg` · `empty-state.svg` — неоновые SVG под тёмный аквариум. Подробности — `assets/IMAGE_LIBRARY.md`.
