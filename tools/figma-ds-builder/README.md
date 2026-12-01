# AquaFocus DS Builder

Плагин для Figma Desktop. **Только добавляет** узлы — ничего не удаляет и не перекрашивает существующие макеты.

## Что создаёт

- 8 разделов `AquaFocus · 00…07` (Cover, Foundations, Tokens, Components, Patterns, Screens, Guidelines, Changelog) в виде фреймов на **уже существующих** страницах `Design System` и `UI/UX design`. Новые страницы не создаются — это важно для Starter-плана.
- 3 коллекции переменных: `AquaFocus Primitives` (Default), `AquaFocus Semantic` (Dark / Light), `AquaFocus Component` (Dark / Light). Палитра `#3A8EBA`, `#001A91`, `#444444`, `#545759`, неоновые rare-цвета, spacing, radius.
- 11 текстовых стилей `AquaFocus / …`.
- Компоненты и сеты на странице `AquaFocus · 03 Components`: `Button` (15 вариантов), `Toggle` (2), `FishCard` (5 по редкости), `AquariumTank` (5 уровней), `TimerRing`, `Input`, `RewardModal`, плюс `SessionCard`, `StreakBadge`, `PointsPill`, `StatsChart`, `TaskRow`, `SegmentedControl`, `EmptyState`, `Modal`, `BottomSheet`.
- Страницу-заготовку `AquaFocus · 05 Screens` с 8 экранами.
- Отчёт `builder-report.json` с id/key созданных узлов.

## Как запустить

1. Открой в Figma Desktop тот файл, куда хочешь добавить дизайн-систему.
2. `Plugins → Development → New Plugin…` → `Link to existing plugin` → выбери `manifest.json` из этой папки.
3. `Plugins → Development → AquaFocus DS Builder`.
4. Дождись сообщения «Готово» в окне плагина.
5. Нажми **Скачать builder-report.json** и положи файл в чат или в репозиторий.

## Повторный запуск

Плагин идемпотентен по именам: фреймы и переменные с теми же именами переиспользуются. Компоненты создаются заново — если запустишь второй раз, появятся дубли с суффиксом. При необходимости удали дубли вручную (фреймы `Button`, `Toggle`, `FishCard`, `AquariumTank` лежат на странице `Design System` ниже основных фреймов, примерно с `y = 3200`).
