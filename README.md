# АкваФокус — Design System Kit (dark-blue edition)

Полный комплект для расширения дизайн-системы в Figma и передачи её design-skill. Версия **1.1.0**, перестроена под существующий Figma-файл: тёмно-серые поверхности + синие акценты `#3A8EBA` / `#001A91`.

## Что внутри

| Файл | Зачем |
|---|---|
| `DESIGN_SYSTEM.md` | Спецификация: принципы, палитра, проверенный контраст, компоненты, экраны, доступность, master-prompt |
| `CHEATSHEET.md` | Одностраничная шпаргалка для skill: цвета, типографика, геометрия, состояния, запреты |
| `tokens/tokens.json` | Токены DTCG: примитивы, семантика Dark (основная) / Light, компонентные, алиасы |
| `tokens/figma-variables.csv` | Импорт переменных: `Primitives`, `Semantic` (Dark/Light), `Component` |
| `assets/*.svg` | Векторные рыбки, декор, фон и empty-state в неоновой тёмной палитре |
| `FIGMA_AUDIT.md` | Что найдено в твоём Figma-файле и какие есть ограничения |
| `assets/IMAGE_LIBRARY.md` | Назначение ассетов, именование, alt-тексты |

## Импорт в Figma

1. **Переменные:** плагин импорта переменных → `tokens/figma-variables.csv`. В коллекции `Semantic` режим **Dark сделай основным**.
2. **Токены:** Tokens Studio → Local → Upload JSON → `tokens/tokens.json`.
3. **Страницы:** `00 Cover`, `01 Foundations`, `02 Tokens`, `03 Components`, `04 Patterns`, `05 Screens`, `06 Guidelines`, `07 Changelog`.
4. **Компоненты:** собирать по разделам 5.1–5.4 `DESIGN_SYSTEM.md`, каждое состояние — отдельный variant.

## Важное про твой Figma-файл

- Ссылка сейчас открывает файл в режиме **view**; пользователь сказал, что даст **edit-доступ**. Как придёт обновлённая ссылка — сверю реальные шрифты, размеры и стили.
- Screenreader support в Figma выключен, поэтому дерево слоёв пока недоступно. Альтернатива — включить его (`⌘K` → Accessibility Settings) или прислать экспорт экранов.
- AI-генерация PNG недоступна (`Invalid credential`); вместо неё — редактируемые SVG-заглушки.

## Master-prompt

Раздел 12 `DESIGN_SYSTEM.md` — готовый промпт для design-skill. Добавь конкретную задачу: «Собери экран таймера в Dark и его Light-версию».

## Design-skill для Claude Code

Скилл упакован как плагин `aquafocus` в маркетплейсе `aquafocus-plugins`:

```text
.claude-plugin/marketplace.json
plugins/aquafocus/.claude-plugin/plugin.json
plugins/aquafocus/skills/aquafocus-design-system/
├── SKILL.md
└── references/  (keys, tokens, icons, changelog, specification, assets)
```

Установка из GitHub:

```text
/plugin marketplace add ssukiman2006/aquafocus-plugins
/plugin install aquafocus@aquafocus-plugins
```

Обновление:

```text
/plugin marketplace update aquafocus-plugins
/plugin update aquafocus@aquafocus-plugins
```

Локальная проверка до публикации:

```sh
mkdir -p ~/.claude/skills
ln -s ~/Documents/aquafocus-plugins/plugins/aquafocus/skills/aquafocus-design-system ~/.claude/skills/aquafocus-design-system
```

## Статус

- Дизайн-система: `1.1.0`; палитра и компоненты сверены по превью файла Figma.
- Скилл/плагин: `1.0.2`; репозиторий `ssukiman2006/aquafocus-plugins`.
- Реальные keys частично выгружены локальным плагином `tools/figma-key-export` (Figma MCP Starter limited to 20 calls/month) — сырой экспорт в `references/figma-export.json`.
- Расхождение: выгруженный файл называется `Websites` и содержит палитру `blue/teal/neutral`; в нём нет `TimerRing`, `FishCard`, `AquariumTank`, `RewardModal` и токенов `#3A8EBA`/`#001A91`. Для полной сверки нужен экспорт из файла с тем же окружением, что и спецификация AquaFocus.
- Плагин `tools/figma-ds-builder` запущен: в Figma добавлены 8 разделов на странице `Design System`, 128 переменных в 5 коллекциях, 11 текстовых стилей и 39 компонентов. Отчёт: `references/builder-report.json`.
- Ограничения Starter: новые страницы не создавались, Dark/Light разнесены по коллекциям (одна мода на коллекцию), variant-сеты не собраны (`componentSets: 0`).

