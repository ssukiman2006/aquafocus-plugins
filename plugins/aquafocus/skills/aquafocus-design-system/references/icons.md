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

## Реальные ключи иконок из выгрузки

Найдены в странице `Design System`. Иконки редкости из спецификации (точка/лист/капля/звезда/корона) в выгрузке отсутствуют.

| Иконка / вариант | node id | key |
|---|---|---|
| House | `1415:193` | `c8bf36669fe41e6585dd189cdca9481364317637` |
| Fish | `1415:194` | `1aefa4cb96f8b8fe5f187790a426e765dda4f070` |
| Plant | `1415:195` | `a7dee358234c2d9da0d000b9164dab637cb3d184` |
| Timer | `1415:196` | `3bef9f63de7cc076acad8d3c969cdb002378da82` |
| User | `1415:197` | `2d4c9a3a0755f1699e9cf240936ff9d9c203d43a` |
| Envelope | `1415:198` | `65cc6c0d642335d1fa79f13f4462a2546d2b1eac` |
| LockKey | `1415:199` | `90695d222c210ddeb56037efe8df78cca8d5f394` |
| CheckFat | `1416:263` | `6592286f9a89b6ed0ba87965e5843bad029284f4` |
| Eye | `1416:536` | `074c604fed13a90bb6c93a29b96dd46dd8617777` |
| Property 1=Variant2 | `1416:535` | `93d9b077707d078bf8e8176d0e92e1cc27144050` |
| Property 1=Default | `1416:548` | `caa31021b9a416bcfc028030a95dab3848bc75a7` |
| Music button | `1626:2048` | `8b99469ed81c3fe0e35169ce544ba6cf1e5ec595` |
| Property 1=Default | `1626:2047` | `7f9895b39c466fa4eeff59a6bfb00aa57b0d5f3b` |
| Property 1=Variant2 | `1626:2049` | `7b200503871e7552eb3e25989a4f356cf82e5a62` |
| Pause button | `1626:2063` | `7f7d9a1807781f476e09c1b4e27915713a3181b6` |
| Property 1=Default | `1626:2062` | `530e435585504367dd433e32fbb7f4a3d67d822a` |
| Property 1=Variant2 | `1626:2064` | `5e681ba359ce2e1ecd178e59f8fceedfce2104f7` |

Остальные элементы с ключами (Button, Input, Toggle, Error, Success и др.) — в `keys.md`.
