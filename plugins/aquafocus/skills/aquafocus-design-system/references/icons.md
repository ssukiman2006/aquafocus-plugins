# Иконки и ассеты AquaFocus

Ключи иконок в Figma — **не выгружены**: нужен авторизованный Figma MCP. Имена ниже — целевые по `DESIGN_SYSTEM.md` §3.6.

## Стиль

- Outline, сетка 24 × 24, рабочая область 20 × 20, stroke 2, round caps.
- Цвет — `currentColor`, привязанный к переменной; ручной hex не использовать.
- Размеры: 16 / 20 / 24 / 32. Тач-зона иконки-кнопки — 44 × 44.
- Именование: `Category / Name`, например `Arrows / Chevron Right`.

## Набор иконок

`play` · `pause` · `reset` · `skip` · `fish` · `timer` · `tank` · `stats` · `settings` · `streak` · `plus` · `close` · `chevron` · `lock` · `check` · `sound-on` · `sound-off` · `sparkle` · `crown` · `leaf` · `drop` · `star` · `bubbles` · `hourglass` · `edit` · `share` · `warning`

## Иконки редкости

| Редкость | Иконка | Цвет |
|---|---|---|
| common | точка | `#9AA3A9` |
| uncommon | лист | `#5FD3C4` |
| rare | капля | `#5AAED6` |
| epic | звезда | `#A77BFF` |
| legendary | корона | `#FFD97A` |

Редкость всегда дублируется текстом — цвет не единственный носитель смысла.

## Векторные ассеты

Расположены в `assets/` репозитория (скопированы в `references/assets/`).

| Файл | Назначение | Alt-текст |
|---|---|---|
| `fish-coral.svg` | рыбка common | «Стальная рыбка, редкость common» |
| `fish-blue.svg` | рыбка rare | «Неоновая голубая рыбка, rare» |
| `fish-pink.svg` | рыбка epic | «Фиолетовая рыбка с короной, epic» |
| `aquarium-bg.svg` | фон аквариума 16:9 | декоративный, `aria-hidden` |
| `decor-set.svg` | водоросли, кораллы, ракушка, камешки, пузыри | «Водоросли и кораллы» |
| `empty-state.svg` | пустой аквариум 4:3 | «Пустой аквариум со спящей рыбкой» |

Именование: `fish-{color}-{rarity}.svg` · `decor-{name}.svg` · `bg-{scene}.svg` · `ill-{state}.svg`.
Рыбок не растягивать; в аквариуме — `shadow.neon`. В Light-теме рыбок не инвертировать, лишь затемнить фон на 10%.
