# Ключи компонентов и узлов

**Статус:** ожидает выгрузки через Figma MCP. Ключи компонентов и переменных можно получить только после авторизации MCP-сервера Figma и доступа на редактирование файла.

## Источники

| Что | fileKey | Ссылка |
|---|---|---|
| Дизайн-файл / система | `W5hH5zIMPqnPWXDoDLVxkU` | https://www.figma.com/design/W5hH5zIMPqnPWXDoDLVxkU/UI-UX-design |
| Доска AquaFocus | `uuZPgIw9eGThGpxZg5FKXs` | https://www.figma.com/board/uuZPgIw9eGThGpxZg5FKXs/AquaFocus |

Известные узлы по аудиту превью: страница `0-1`, узел экрана таймера `1-2357`.

## Целевая структура страниц файла

`00 Cover` · `01 Foundations` · `02 Tokens` · `03 Components` · `04 Patterns` · `05 Screens` · `06 Guidelines` · `07 Changelog`

## 03 · Components — каталог

Ключ `—` означает: не выгружено, Broken до подключения MCP. Свойства взяты из `DESIGN_SYSTEM.md` §5 и требуют сверки с реальным файлом.

| Компонент | Свойства вариантов | Состояния | node id | key |
|---|---|---|---|---|
| Button | `Type=Primary/Signal/Secondary/Ghost/Icon`, `Size=S/M/L` | default, hover, focus, pressed, disabled, loading | — | — |
| IconButton | `Icon=<name>`, `Size=44` | как Button | — | — |
| Input | `Type=Text/Number/Search`, `Size=M` | default, focus, error, disabled, filled | — | — |
| Slider | `Duration=5..60`, `Step=5` | default, dragging, disabled | — | — |
| Switch / Checkbox / Radio | `Value=on/off`, `Checked` | focus, disabled | — | — |
| Chip / Tag | `Kind=Rarity/Filter/Streak` | selected, disabled | — | — |
| Badge | `Type=Count/Dot` | — | — | — |
| Avatar (fish) | `Rarity=Common/Uncommon/Rare/Epic/Legendary`, `Size=S/M/L` | locked | — | — |
| Divider / Tooltip / Skeleton | — | shimmer 1.4s | — | — |
| Progress | `Type=Linear/Ring` | determinate, indeterminate | — | — |
| Toast | `Type=Success/Info/Error` | auto-dismiss 3s | — | — |
| TimerRing | `Mode=Focus/ShortBreak/LongBreak` | Running, Paused, Completed | `1-2357` (экран) | — |
| SessionCard | `State=Upcoming/Active/Completed` | — | — | — |
| FishCard | `Rarity=Common/.../Legendary`, `Status=Locked/Owned/New/Selected` | — | — | — |
| AquariumTank | `Level=1..5`, `State=Empty/Populated/Full` | — | — | — |
| RewardModal | `State=Reveal/Claimed` | анимация 700ms | — | — |
| StreakBadge | `State=Active/Broken/Milestone` | — | — | — |
| PointsPill | `Unit=Fish/Minutes` | animate-on-change | — | — |
| StatsChart | `Period=Weekly/Monthly/Empty` | — | — | — |
| TaskRow | `State=Active/Done/Overdue` | — | — | — |
| SegmentedControl / TabBar | `Selected=<tab>` | selected, inactive | — | — |
| EmptyState / OnboardingSlide / SettingsRow / Modal / BottomSheet | по контексту | — | — | — |

## 05 · Screens

| Экран | Узел | key |
|---|---|---|
| Timer | `1-2357` (по аудиту) | — |
| Session complete | — | — |
| Aquarium | — | — |
| Collection | — | — |
| Stats | — | — |
| Settings | — | — |
| Onboarding | — | — |
| Premium | — | — |

## Что выгрузить после подключения MCP

1. Для каждого компонента: имя, страница, node id, key, свойства вариантов со всеми значениями, текстовые и boolean-свойства, описание.
2. Для переменных: коллекция, мода, имя, key, значение, алиас, описание → `tokens.md`.
3. Для иконок: имена и key → `icons.md`.

Проверь выборочно пару компонентов в Figma: ошибка в ключе ломает вставку настоящего инстанса.
