# Changelog скилла AquaFocus

## 1.0.1 — 2026-12-01

- Выгружены реальные ключи через локальный плагин `tools/figma-key-export` (Figma MCP упёрся в лимит Starter 20 вызовов/месяц).
- Исправлен экспорт вариантов: `componentPropertyDefinitions` читается у `COMPONENT_SET`, для вариантов берутся `variantProperties` и свойства родителя; каждый узел читается в `try/catch`.
- В `keys.md`, `tokens.md`, `icons.md` добавлены реальные keys из `references/figma-export.json`.
- Зафиксировано расхождение: выгруженный файл `Websites` содержит палитру `blue/teal/neutral`, а не токены AquaFocus `#3A8EBA` / `#001A91`; ключи компонентов `TimerRing`, `FishCard`, `AquariumTank`, `RewardModal` в нём отсутствуют.

## 1.0.0 — 2026-12-01

- Первая публикация скилла как плагина `aquafocus` в маркетплейсе `aquafocus-plugins`.
- Добавлен SKILL.md с правилами сборки макетов, каталогом компонентов и размерами.
- Добавлены справочники `keys.md`, `tokens.md`, `icons.md`, `changelog.md`.
- Добавлены полная спецификация `design-system.md` (v1.1.0), шпаргалка `cheatsheet.md`, токены `tokens.json` и `figma-variables.csv`, SVG-ассеты.
- База: тёмно-синяя палитра существующего Figma-файла `#000/#444/#545759` + `#3A8EBA` + `#001A91`, неоновые редкости.
- Известный долг: ключи компонентов, переменных и иконок не выгружены — нет авторизованного Figma MCP; размеры и шрифты требуют сверки с файлом после получения edit-доступа.
