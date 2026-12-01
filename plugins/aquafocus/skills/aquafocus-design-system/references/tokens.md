# Переменные, стили и токены AquaFocus

Источник: `tokens/tokens.json` и `tokens/figma-variables.csv` (скопированы сюда как `tokens.json` и `figma-variables.csv`).
Ключи переменных Figma частично выгружены через локальный плагин — см. следующий раздел. Для токенов AquaFocus (`#3A8EBA`, `#001A91`) реальные ключи пока не найдены.

## Ключи переменных Figma (выгрузка)

Реальные key переменных из `references/figma-export.json`. Сборка collections: `Variable collection`, `Primitives`, `Color`, `Spacing`, `Radius`, `Color Dark`.

> Внимание: это палитра `blue / teal / neutral` файла `Websites`. В выгрузке **нет** токенов AquaFocus `#3A8EBA`, `#001A91`, `#444444`, `#545759`. Не подменяйте ими семантику AquaFocus из раздела ниже, пока не будет выгружен нужный файл.

### `Variable collection` · моды: Mode 1 · 6 переменных

| Переменная | key | Тип | Значение |
|---|---|---|---|
| `Primary` | `3d8f35a232ae13def71b9b92e9798671990501ec` | COLOR | #4B78FF |
| `Primary II` | `06f039252ad332758a69e1c606b1e9ae6bf66e64` | COLOR | #3868E9 |
| `Primary III` | `46bdd852304cbe0c78eceba00970aa7170217b60` | COLOR | #E3ECFF |
| `Error` | `66f06fd8983404a5129ba45d1ce012dde3bff161` | COLOR | #FB2C38 |
| `Warning` | `c8420d49cfea354fe399a066c0f0b3ac6dad5f2d` | COLOR | #FB9400 |
| `Success` | `04aca533759adc615646d2eafaac4b6229d43e45` | COLOR | #00AD82 |

### `Primitives` · моды: Default · 53 переменных

| Переменная | key | Тип | Значение |
|---|---|---|---|
| `blue/50` | `57f028e8aa8251611dcd9c3267b3d245bfedd77a` | COLOR | #F0F5FF |
| `blue/100` | `76f2b33ded7a8f610a6c7a669e0d9d1d78d62052` | COLOR | #E3ECFF |
| `blue/200` | `0ca1b3ba7c0f06b7d349e1c5448aef0d0c273da8` | COLOR | #C7D8FF |
| `blue/300` | `52d3e7f0f643d4722182736f303efdab61b9a601` | COLOR | #9DB9FF |
| `blue/400` | `d7a68141623afa438cf41a2a1896dfbb5b260235` | COLOR | #7396FF |
| `blue/500` | `ad095c002ea7abc9148af12e4fea6a8cd72f65a9` | COLOR | #4B78FF |
| `blue/600` | `83df723439fea1cda787d954bfe9c1d2b8134238` | COLOR | #3868E9 |
| `blue/700` | `ed5a0abd410ddf8e01719a570acbd1673d6229d2` | COLOR | #2B52C4 |
| `blue/800` | `451ae03014313a148f765ac094d26dd210491d9a` | COLOR | #213F98 |
| `blue/900` | `c0b110aa293ab2eee01c9f3555b35fbef2e2d5b2` | COLOR | #172C6B |
| `teal/50` | `a4967f4d7896bb17475e6eb8166793c18f21c951` | COLOR | #F0FEFD |
| `teal/100` | `babf60f283a0b5f6c1cd309803e63ad905997b5c` | COLOR | #DEFDFA |
| `teal/200` | `38759df047d947f3bf9a8c4344a205add21d05c3` | COLOR | #B6F7F1 |
| `teal/300` | `8d005d8a12bafbe511aed6b65ed687c3d2fedee4` | COLOR | #85ECE4 |
| `teal/400` | `2253ea4b1084a6bb6e0ee58d72295bc7af497c51` | COLOR | #5EE0D7 |
| `teal/500` | `c592a2f53c1f625b60e9b29b15f3977d2d9ae68e` | COLOR | #3DD5CB |
| `teal/600` | `2e993f50f62c010d51982c006c6a5d3cae3c7313` | COLOR | #28B3AA |
| `teal/700` | `54e7ce4d01c3dcd79cf484fd305c407ae7797ffa` | COLOR | #1E8D86 |
| `teal/800` | `f522253b57286b32bfcbf6328c4e1edac9961bff` | COLOR | #17706B |
| `teal/900` | `5daa884e741db909ec534ed76eabe9e49aa69a1d` | COLOR | #0F4D4A |
| `neutral/0` | `40ac700c2b8241a5895de4f3aeea7d6782d2b1fc` | COLOR | #FFFFFF |
| `neutral/50` | `2ccfb8afea4070a7d0202da238d7aa7ad3335397` | COLOR | #F5F8FE |
| `neutral/100` | `3e17e2e07065b0fe9e8e64237ee63bfa7eac31a3` | COLOR | #E4EDFF |
| `neutral/200` | `c4315fc4dd9aa5f4f375c00573c0a4f3cb753bb6` | COLOR | #D0DCF0 |
| `neutral/300` | `bfb7c58772c5f2e9fd1170788d59c37ddeaebdfa` | COLOR | #B5C4DD |
| `neutral/400` | `5453955179f1f42f69c5719d56abde2987ab0013` | COLOR | #8D9FBF |
| `neutral/500` | `b8b90bb454e48eaf4253f2af86574cc805a02001` | COLOR | #657999 |
| `neutral/600` | `f0aeffac90a18df11e32e6bc6b9dc4cfe14ebe48` | COLOR | #4A5B7A |
| `neutral/700` | `c239424b8e9a9ce829e0a093be3b3ec7f1aa1118` | COLOR | #33425F |
| `neutral/800` | `75a069fbdd45c5804ec9f2659a06ecc61c840c79` | COLOR | #1E2B47 |
| `neutral/900` | `7a0cc36335133a300fdd897e421d73ea7d1477f6` | COLOR | #0C1934 |
| `green/50` | `174e64c6742d6b685b433495baad8d65573b1eeb` | COLOR | #E6F7F2 |
| `green/100` | `0eac0001703a478776c21994571d3bcaa52339f8` | COLOR | #C2EBDD |
| `green/300` | `970faae72f5fa054a5d6699af2de3bf22655d300` | COLOR | #5CC9A9 |
| `green/500` | `5f319da8b1815a80a8eda1c60fdeef2f6328f8b5` | COLOR | #00AD82 |
| `green/600` | `7a48ac3dfaef26173901b52fbddb70843a89eba0` | COLOR | #008F6B |
| `green/700` | `b12953434f1d70606520080dee22730c3ac020bc` | COLOR | #006E53 |
| `green/900` | `6dee439e1a4042ee02e262f506746d717193010a` | COLOR | #003D2E |
| `orange/50` | `124f368b208cd4319d1a804af48e31b6c201d3d8` | COLOR | #FFF4E0 |
| `orange/100` | `aa7df3ee1b9970cdf742b09f88e4db6f4105f21e` | COLOR | #FFE2B3 |
| `orange/300` | `04a02d9bd221340c88124f0fbf240dfab3b6ce6a` | COLOR | #FFBD5C |
| `orange/500` | `23fab23ddd77e61c56b23803d7ef3cc8e4104201` | COLOR | #FB9400 |
| `orange/600` | `cbc62c4aec7e23bfe0c6286055452a7f61e6cba7` | COLOR | #D17900 |
| `orange/700` | `474479407d109508063d8030ea18901855d1b973` | COLOR | #A15C00 |
| `orange/900` | `bfcb9a5e6cbb6d2595463078b0e9705a495636bb` | COLOR | #522F00 |
| `red/50` | `9b5f922d4bdf8d99e9578f7de8cb6186accbfbea` | COLOR | #FFEBEC |
| `red/100` | `c596a9c7f7d65150f00d79d393d70d27c86cf8b7` | COLOR | #FFCFD2 |
| `red/300` | `3f6fdfda0ae685e7ebd86b4c375df9d4ef7ed2bf` | COLOR | #FF8A92 |
| `red/500` | `4476784d98962b9063a35ecca9e687d6063948dc` | COLOR | #FB2C38 |
| `red/600` | `9f03b3d2e78138eb752f003a1757016b2fb3956c` | COLOR | #D41E29 |
| `red/700` | `07f7faafd3a1ba014fdceba4e969a3561e05d3f7` | COLOR | #A8151E |
| `red/900` | `e72e46beeb604481ac8dff53e2b9c1413d592bda` | COLOR | #570A0F |
| `overlay/navy-50` | `7344b6bea66ce02fbad9294416805610343757de` | COLOR | #0C1934 |

### `Color` · моды: Light · 37 переменных

| Переменная | key | Тип | Значение |
|---|---|---|---|
| `color/bg/page` | `ec3387c12b7713226272c0445c0e52efb361ced4` | COLOR | alias → neutral/100 (#E4EDFF) |
| `color/bg/surface` | `a24d7907af840dbbd19056d027c3824117561659` | COLOR | alias → neutral/0 (#FFFFFF) |
| `color/bg/surface-alt` | `6529d5a80a325ec97721423dbc2cf100e081cc9b` | COLOR | alias → neutral/50 (#F5F8FE) |
| `color/bg/brand` | `df6a8ac2798ce6efb3d30b0c819c838886185083` | COLOR | alias → blue/500 (#4B78FF) |
| `color/bg/brand-pressed` | `6f52561414c04d0a37a2db03cb90147cc5e60421` | COLOR | alias → blue/600 (#3868E9) |
| `color/bg/brand-subtle` | `791753fa22ede0cd2e05366cf128c6ccd2eda78f` | COLOR | alias → blue/100 (#E3ECFF) |
| `color/bg/secondary` | `ad1f75fc66d5ea03b6979296e635423426e22acf` | COLOR | alias → teal/500 (#3DD5CB) |
| `color/bg/secondary-subtle` | `ab4126804f8bc45b5f4d686be6425b7b9b1fbe98` | COLOR | alias → teal/100 (#DEFDFA) |
| `color/bg/disabled` | `7583ef22d7ed17bcc5ecfb36da19601a59ba7e26` | COLOR | alias → neutral/200 (#D0DCF0) |
| `color/bg/success` | `d580d4c03957626bf3e44d5ea408a7a6c4fb1a82` | COLOR | alias → green/500 (#00AD82) |
| `color/bg/success-subtle` | `69080031bc7aae015d06d800669690347f653a15` | COLOR | alias → green/50 (#E6F7F2) |
| `color/bg/warning` | `c31c5ea9df958db1580fa92f0bd692c1331a3223` | COLOR | alias → orange/500 (#FB9400) |
| `color/bg/warning-subtle` | `3b5485ebfe0a7e94f834cd652c19c17bf958292a` | COLOR | alias → orange/50 (#FFF4E0) |
| `color/bg/error` | `57f283ab3aea6d37d1fe07ae865d00a7269fb536` | COLOR | alias → red/500 (#FB2C38) |
| `color/bg/error-subtle` | `57b864e415a50511fcb0aa81fc1b7ff3155de7fa` | COLOR | alias → red/50 (#FFEBEC) |
| `color/bg/info` | `37ec3c7b95a20445fa83a4494d6141f76aeae710` | COLOR | alias → blue/500 (#4B78FF) |
| `color/bg/info-subtle` | `e88ddf26137e8ed95659f7832c9dd1f82ade2d86` | COLOR | alias → blue/50 (#F0F5FF) |
| `color/text/primary` | `ba3cac079ed5883065a0cbff3e9fcda07e24410a` | COLOR | alias → neutral/900 (#0C1934) |
| `color/text/secondary` | `0dc0fbb4cb55db67b25230a853d8c1872b05d0a2` | COLOR | alias → neutral/500 (#657999) |
| `color/text/disabled` | `706e30e1735a6d7aee5c32daed1d61f50187a31f` | COLOR | alias → neutral/300 (#B5C4DD) |
| `color/text/on-brand` | `e76efcab82c30a6cef3e9bfa6d8988fb7f9830ce` | COLOR | alias → neutral/0 (#FFFFFF) |
| `color/text/link` | `cba5ab32f5f6ce5e30e0ebb83357e524de3e9628` | COLOR | alias → blue/600 (#3868E9) |
| `color/text/success` | `6326f9be99e2702217dd8df9681c7b88ee90e9ae` | COLOR | alias → green/600 (#008F6B) |
| `color/text/warning` | `cc3d9ccf1f1cb9a9d8527a8d0133d96589392942` | COLOR | alias → orange/700 (#A15C00) |
| `color/text/error` | `068dbeb1449de84c36c6b2e6394a2a1a935ebba8` | COLOR | alias → red/600 (#D41E29) |
| `color/border/default` | `2bd34253ad74fcd7c8ef63b8d10d72474bd94a8b` | COLOR | alias → neutral/200 (#D0DCF0) |
| `color/border/strong` | `d2d58e093e8254f1afbef201bf16bb437e20ef9d` | COLOR | alias → neutral/300 (#B5C4DD) |
| `color/border/focus` | `0e3f881fbde3bbe64544d7eb88b7edeb39570178` | COLOR | alias → blue/500 (#4B78FF) |
| `color/border/success` | `a328274d2da69ba5bac37011d6e5fe02210363ab` | COLOR | alias → green/500 (#00AD82) |
| `color/border/error` | `422454d81c4a0c97047676364eb77498c5c768e6` | COLOR | alias → red/500 (#FB2C38) |
| `color/icon/default` | `e0c6dd587bf86b4cc73b0de070b6334d8db3e903` | COLOR | alias → neutral/900 (#0C1934) |
| `color/icon/muted` | `ff29ea89c6bdea964d2ea183c966bf769c574e8f` | COLOR | alias → neutral/500 (#657999) |
| `color/icon/on-brand` | `befbbfee335573d10d2b113c5f4527801646265a` | COLOR | alias → neutral/0 (#FFFFFF) |
| `color/icon/brand` | `eff59247389572b2e9b4b365e1980e97c313fc08` | COLOR | alias → blue/500 (#4B78FF) |
| `color/icon/error` | `a9554352ea209cedeca37001fc8d2aeba346956b` | COLOR | alias → red/500 (#FB2C38) |
| `color/icon/success` | `a1a8000d391cbf4ec3e5f5e197d89c630356bd4d` | COLOR | alias → green/500 (#00AD82) |
| `color/overlay/scrim` | `a877306725ff0bc59959980a5e242229bbed21ce` | COLOR | alias → overlay/navy-50 (#0C1934) |

### `Spacing` · моды: Default · 11 переменных

| Переменная | key | Тип | Значение |
|---|---|---|---|
| `spacing/xxs` | `4e11349d1d312a860427fd172e181d7b2c63e7d5` | FLOAT | 2 |
| `spacing/xs` | `7621e3974da3d8b23fd80e2222df47bf7da6fdee` | FLOAT | 4 |
| `spacing/sm` | `c10ca3276d785b93007ccb43d84671dd6ba2e29e` | FLOAT | 8 |
| `spacing/md` | `61efa1d29207402adb5b8ab0f0682495e519b7f9` | FLOAT | 12 |
| `spacing/lg` | `b12ca39318b444d25b29ab8c3055655f250d1a1d` | FLOAT | 16 |
| `spacing/xl` | `d1c9549d23e122b725ad8702094b7f5aaa87f315` | FLOAT | 20 |
| `spacing/2xl` | `a11685f77c0c0453ef57cf8279fa772c4a91cd5e` | FLOAT | 24 |
| `spacing/3xl` | `b3087984a045fc02a9d271966187c39a9ec29e89` | FLOAT | 32 |
| `spacing/4xl` | `efecbb013efbb06c719169ce6d953701e0412c9f` | FLOAT | 40 |
| `spacing/5xl` | `39297b13b98c68b1ee2a8226ca0c2812b31a000f` | FLOAT | 48 |
| `spacing/6xl` | `690f6da44a7e076d6d970fef21fb945326404b66` | FLOAT | 64 |

### `Radius` · моды: Default · 8 переменных

| Переменная | key | Тип | Значение |
|---|---|---|---|
| `radius/none` | `5ba2c58c939538e053adff6c85d459ca5af7f3ee` | FLOAT | 0 |
| `radius/xs` | `012f467a163d1ae9e1dec424a86db32e17fe2e9d` | FLOAT | 4 |
| `radius/sm` | `c008389cb689631f8c4bcd1275735135ef36c157` | FLOAT | 8 |
| `radius/md` | `ece7dfce8c54ac0252d9380ccf2df92b7b00ab9a` | FLOAT | 12 |
| `radius/lg` | `d9b1776d323990b167be86bf80e12f54a9cb7c57` | FLOAT | 16 |
| `radius/xl` | `0da101522b48e937209efaf9f88ec521cb5cdac7` | FLOAT | 22 |
| `radius/2xl` | `d9b69d39f738ad46cb29fd0485abf2e53606f100` | FLOAT | 28 |
| `radius/full` | `aa5b1ab1dacc15b3dea7f72c537586dfab2b517e` | FLOAT | 999 |

### `Color Dark` · моды: Dark · 37 переменных

| Переменная | key | Тип | Значение |
|---|---|---|---|
| `color/bg/page` | `7bc529dca94cc506a92000575144d5fe305dbcb6` | COLOR | alias → neutral/900 (#0C1934) |
| `color/bg/surface` | `d853655689e04d5015ac174f6469975ca887e6f0` | COLOR | alias → neutral/800 (#1E2B47) |
| `color/bg/surface-alt` | `3d52215c191da773e6f24fcf8e14080876999554` | COLOR | alias → neutral/700 (#33425F) |
| `color/bg/brand` | `c690b0136c9e5445feb6167a7273f9bdbb39b5cf` | COLOR | alias → blue/400 (#7396FF) |
| `color/bg/brand-pressed` | `d585fe9bcc65db2331682d2c24ffc3e04801870d` | COLOR | alias → blue/500 (#4B78FF) |
| `color/bg/brand-subtle` | `613819953a6ddc19d0dd1d707a9766a2ff0ec532` | COLOR | alias → blue/900 (#172C6B) |
| `color/bg/secondary` | `94db66ded73f54e9ba5516f8fb98341e403ae793` | COLOR | alias → teal/400 (#5EE0D7) |
| `color/bg/secondary-subtle` | `dc13917e24aa90774fd44b6d9fbbf70be853f8f9` | COLOR | alias → teal/900 (#0F4D4A) |
| `color/bg/disabled` | `bc69cffaaedb8f4098e4696261eb50a5150cf2f7` | COLOR | alias → neutral/700 (#33425F) |
| `color/bg/success` | `f793f33c6f980fc402502313f9f93d8b38b7cf03` | COLOR | alias → green/300 (#5CC9A9) |
| `color/bg/success-subtle` | `0a3272565c039fca90059258f064c6b209a80f61` | COLOR | alias → green/900 (#003D2E) |
| `color/bg/warning` | `55b82c8f14092f813915fcb4a5103459174538da` | COLOR | alias → orange/300 (#FFBD5C) |
| `color/bg/warning-subtle` | `72332f525b8c5b21bdef6c1c3ff7033eba953868` | COLOR | alias → orange/900 (#522F00) |
| `color/bg/error` | `b980ced0f037e8f521f1b9b687abc8e185e2c52a` | COLOR | alias → red/300 (#FF8A92) |
| `color/bg/error-subtle` | `37f1bbd78f004b7e645be193d72d6363db1ab219` | COLOR | alias → red/900 (#570A0F) |
| `color/bg/info` | `133431824aed719c59769fa6db570467212886c1` | COLOR | alias → blue/300 (#9DB9FF) |
| `color/bg/info-subtle` | `82a7fd5c854becf714872474bfa564fe4728228c` | COLOR | alias → blue/900 (#172C6B) |
| `color/text/primary` | `a2ca2d75bd3bef11e3fabe835a007be121a18bcc` | COLOR | alias → neutral/0 (#FFFFFF) |
| `color/text/secondary` | `257bdc2aa894faabdc1a613f2ec3ec12b514c6ca` | COLOR | alias → neutral/300 (#B5C4DD) |
| `color/text/disabled` | `8f2c0dae6cc4b8110859cbac2ef0bd0fa53461cc` | COLOR | alias → neutral/600 (#4A5B7A) |
| `color/text/on-brand` | `b0439af2d695f5d22fcfd63ddb7c3c11dc1a7df6` | COLOR | alias → neutral/0 (#FFFFFF) |
| `color/text/link` | `544cacd3ffca83783c76434866b0621dd7560f66` | COLOR | alias → blue/300 (#9DB9FF) |
| `color/text/success` | `c8226c615b4f1f3dc722c435804f15a96d38228b` | COLOR | alias → green/300 (#5CC9A9) |
| `color/text/warning` | `2332e594e2b15d375df3f79846b322644b9a36b9` | COLOR | alias → orange/300 (#FFBD5C) |
| `color/text/error` | `9268cffb819359a23aad82c8216b011030cf93fd` | COLOR | alias → red/300 (#FF8A92) |
| `color/border/default` | `a6c489e5bb4ffc20144a37b9d4caa76afa700e6d` | COLOR | alias → neutral/600 (#4A5B7A) |
| `color/border/strong` | `5d572eca9625889877f0e6042ca3c3c2778cc329` | COLOR | alias → neutral/500 (#657999) |
| `color/border/focus` | `d83e18ee55a855ad575524fe87500a73ab44b1e6` | COLOR | alias → blue/300 (#9DB9FF) |
| `color/border/success` | `77353deb2ec5925129a329bf429b644b6cfd5a5c` | COLOR | alias → green/300 (#5CC9A9) |
| `color/border/error` | `02f1a489a7557e64c4b7a5e3b8baa737877bbcf4` | COLOR | alias → red/300 (#FF8A92) |
| `color/icon/default` | `659520f47f832ba9ec9f374288d6475597e73d3e` | COLOR | alias → neutral/0 (#FFFFFF) |
| `color/icon/muted` | `2a43b697aab188dabf166fe189b0bc3e70515c81` | COLOR | alias → neutral/300 (#B5C4DD) |
| `color/icon/on-brand` | `85b824d4d78f11d82cc68639f812567efeda72ff` | COLOR | alias → neutral/0 (#FFFFFF) |
| `color/icon/brand` | `5f8cfde580360b935a6093f75a89069164183182` | COLOR | alias → blue/300 (#9DB9FF) |
| `color/icon/error` | `f7fcea61d44b948e94b4433ed8929d2222682828` | COLOR | alias → red/300 (#FF8A92) |
| `color/icon/success` | `460c926fefbecb36de4a61169f650146ffef0bb1` | COLOR | alias → green/300 (#5CC9A9) |
| `color/overlay/scrim` | `ae1b5972f79e9541f42c0d6ccc220c08f565d10a` | COLOR | alias → overlay/navy-50 (#0C1934) |

Текстовые стили: 2, paint-стили: 7, эффекты: 0. Их key также лежат в `references/figma-export.json`.

## Коллекции Figma

| Коллекция | Моды | Правило |
|---|---|---|
| `Primitives` | Default | палитра; не использовать напрямую, скрыть из публикации |
| `Semantic` | **Dark (основная)**, Light | всё, что используется в компонентах и макетах |
| `Component` | Dark, Light | компонентные алиасы на семантику |

## Семантика

| Роль | Dark | Light |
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

## Примитивы

- **Abyss:** 50 `#EAF6FC` · 100 `#C9E6F5` · 200 `#93CDEA` · 300 `#5AAED6` · **400 `#3A8EBA`** · 500 `#2E7399` · 600 `#245B7B` · 700 `#1C4561` · 800 `#143348` · 900 `#0D2231` · 950 `#07131C`
- **Signal:** 300 `#2A55D9` · **400 `#001A91`** · 500 `#001478` · 600 `#00105C`
- **Slate:** 0 `#FFFFFF` · 50 `#F5F6F7` · 100 `#E6E8EA` · 200 `#C4C9CD` · 300 `#9AA3A9` · 400 `#6E7C84` · 450 `#74828A` · 500 `#545759` · 600 `#4A4A4A` · 650 `#464446` · 700 `#444444` · 800 `#2A2B2D` · 900 `#141517` · 950 `#000000`
- **Неон:** Mint 400 `#2FB8A6` · Violet 400 `#A77BFF` · Gold 400 `#FFC857` · Coral 400 `#F26E54`

## Редкости

| Редкость | Цвет | Иконка |
|---|---|---|
| common | `#9AA3A9` | точка |
| uncommon | `#5FD3C4` | лист |
| rare | `#5AAED6` | капля |
| epic | `#A77BFF` | звезда |
| legendary | `#FFD97A` | корона |

## Типографика

Шрифты: `Inter` (интерфейс) + `Space Grotesk` (цифры, tabular). Fallback `system-ui, -apple-system, "Segoe UI", sans-serif`.
Ключи текстовых стилей Figma — не выгружены.

| Стиль | Размер / LH | Weight | Letter-spacing |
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

## Геометрия и эффекты

- Отступы: `4 8 12 16 20 24 32 40 48 64 80 96` (база 4px).
- Радиусы: `8 12 16 24 32 999`.
- Размеры: touch target 44, иконки 16/20/24/32, кнопки S/M/L = 32/40/48, аватары 32/48/80.
- Тени: `sm 0 2px 8px rgba(0,0,0,.40)` · `md 0 8px 24px rgba(0,0,0,.55)` · `lg 0 16px 40px rgba(0,0,0,.65)` · `glow 0 0 0 4px rgba(58,142,186,.30)` · `neon 0 0 28px rgba(58,142,186,.35)` · `innerTank inset 0 -12px 32px rgba(0,0,0,.45)`.
- Движение: fast 150ms · base 250ms · slow 400ms · celebrate 700ms · пузыри 4000ms · рыбка 12000ms. Easing `(.22,1,.36,1)` / `(.65,0,.35,1)` / spring `(.34,1.56,.64,1)`.

## Контраст — проверено

| Пара | Контраст | Вердикт |
|---|---|---|
| `#F2F6F8` на `#000` / `#141517` / `#444` | 19.31 / 16.80 / 8.96 | отлично |
| `#A9B4BC` на `#141517` | 8.65 | отлично |
| `#74828A` на `#141517` | 4.61 | проходит (muted) |
| `#3A8EBA` на `#000` | 5.76 | проходит |
| `#3A8EBA` на `#444` | 2.67 | **не использовать как текст** |
| `#C9E6F5` на `#444` | 7.48 | ссылки на серых поверхностях |
| `#FFFFFF` на `#3A8EBA` | 3.65 | **только крупный текст/иконки** |
| `#FFFFFF` на `#2E7399` | 5.21 | filled-кнопка |
| `#F2F6F8` на `#001A91` | 12.41 | signal-кнопки |

## Переменные, созданные AquaFocus DS Builder

Источник: `references/builder-report.json`. Всего переменных: **128**, текстовых стилей: **11**.

> Ограничение Starter: одна мода на коллекцию. Поэтому Light вынесен в отдельные коллекции, а не в моды Dark/Light.

| Коллекция | Мода | Переменных |
|---|---|---|
| `AquaFocus Primitives` | Default | 62 |
| `AquaFocus Semantic Dark` | Dark | 21 |
| `AquaFocus Semantic Light` | Light | 21 |
| `AquaFocus Component Dark` | Dark | 12 |
| `AquaFocus Component Light` | Light | 12 |

Отчёт builder содержит только счётчики коллекций, но **не содержит key переменных**. Чтобы получить реальные key новых переменных, запусти `tools/figma-key-export` в том же файле и пришли новый `figma-export.json`.
