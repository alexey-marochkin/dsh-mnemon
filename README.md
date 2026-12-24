<h1 align="center">dsh-mnemon</h1>

> **Русскоязычный форк DevOS**: это русскоязычный форк `alexey-marochkin/dsh-mnemon` (пакет `@devos-dsh/dsh-mnemon` в npm). Русская документация находится в каталоге `docs/ru/` — см. [Документация на русском](https://github.com/alexey-marochkin/dsh-mnemon/blob/main/docs/ru/README.md). Оригинальный английский README сохранён в [README.en.md](https://github.com/alexey-marochkin/dsh-mnemon/blob/main/README.en.md). В этом форке исправлена ошибка хода «Source Route is not offered by the current View» при вызове `mnemon_recall`/`mnemon_related` без активных Memory Spaces.

<p align="center"><strong>Русский</strong> · <a href="https://github.com/alexey-marochkin/dsh-mnemon/blob/main/README.en.md">English</a> · <a href="https://github.com/alexey-marochkin/dsh-mnemon/blob/main/README.zh-CN.md">简体中文</a></p>

<p align="center">
  <a href="https://www.npmjs.com/package/@devos-dsh/dsh-mnemon"><img alt="Версия в npm" src="https://img.shields.io/npm/v/@devos-dsh/dsh-mnemon?label=npm" /></a>
  <a href="https://www.npmjs.com/package/@devos-dsh/dsh-mnemon"><img alt="Скачивания в npm" src="https://img.shields.io/npm/dt/@devos-dsh/dsh-mnemon?label=downloads%20total" /></a>
  <a href="https://github.com/alexey-marochkin/dsh-mnemon/releases/latest"><img alt="Релиз GitHub" src="https://img.shields.io/github/v/release/alexey-marochkin/dsh-mnemon" /></a>
  <a href="https://github.com/alexey-marochkin/dsh-mnemon"><img alt="Звёзды GitHub" src="https://img.shields.io/github/stars/omdsh-dev/dsh-mnemon" /></a>
  <a href="https://github.com/alexey-marochkin/dsh-mnemon/blob/main/LICENSE"><img alt="Лицензия: MIT" src="https://img.shields.io/badge/License-MIT-yellow.svg" /></a>
  <a href="https://dshfind.com/en/plugins/omdsh-dev/dsh-mnemon?ref=badge"><img alt="dshfind" src="https://dshfind.com/api/badge/omdsh-dev/dsh-mnemon?lang=en" /></a>
  <a href="https://dshfind.com/en/plugins/omdsh-dev/dsh-mnemon?ref=badge"><img alt="Скачивания dshfind" src="https://dshfind.com/api/badge/omdsh-dev/dsh-mnemon?metric=downloads&amp;lang=en" /></a>
</p>

<p align="center"><strong>Компонуемый контекст на основе представлений (view-based) для DeepSeek Harness.</strong></p>
<p align="center">Подключаемые источники и стратегии, с многоуровневой памятью и самоэволюционирующими навыками из коробки.</p>

<p align="center">
  <a href="https://github.com/alexey-marochkin/dsh-mnemon/blob/main/docs/ru/guides/ui-guide.md">
    <img src="https://raw.githubusercontent.com/omdsh-dev/dsh-mnemon/main/docs/assets/webui/en/recall.gif" alt="Вопрос, на который ответили из рабочей памяти и Документов проекта; развёрнутая полоса памяти хода открывает прочитанный документ в Документах проекта" width="880" />
  </a>
</p>

<p align="center">
  <a href="https://github.com/alexey-marochkin/dsh-mnemon/blob/main/docs/ru/guides/installation.md"><strong>Установка и запуск</strong></a> ·
  <a href="https://github.com/alexey-marochkin/dsh-mnemon/blob/main/docs/assets/webui/README.md">Смотреть демо</a> ·
  <a href="https://github.com/alexey-marochkin/dsh-mnemon/blob/main/docs/ru/README.md">Документация</a> ·
  <a href="https://github.com/alexey-marochkin/dsh-mnemon/blob/main/docs/ru/development/extensions.md">Создать плагин</a>
</p>

<a id="why-dsh-mnemon"></a>
## Почему dsh-mnemon

Агент, который начинает каждую сессию с чистого листа, снова и снова спрашивает то, что ему уже говорили. Складывать всё в одно хранилище памяти — не лучше: оно либо заливает каждый ход лишним, либо пропускает важное. dsh-mnemon даёт DeepSeek Harness память, которая многоуровневая, видимая и компонуемая, а также навыки, которые улучшаются по мере использования.

- **Правильная память для каждого хода.** Предпочтения и рабочие факты остаются в контексте. Документы проекта и долгосрочные свидетельства ищутся только тогда, когда вопрос в них нуждается.
- **Вы видите, что использовал ход.** Под каждым ответом полоса памяти хода перечисляет документы и воспоминания, которые ход прочитал и записал, и одно нажатие открывает каждый из них в Системе памяти. Система памяти показывает всё, что хранится, и позволяет редактировать это.
- **Сохранение в память в один клик.** Когда в диалоге всплывает факт, который стоит сохранить, значок мозга под ответом передаёт его Агенту задач: он удаляет дубликаты, дистиллирует факт и записывает его в нужное Пространство памяти или сохраняет туда, куда вы выберете: в рабочую память, ваш профиль или Пространство памяти. Квитанция сообщает, куда он попал.
- **Навыки, которые улучшаются по мере использования.** Навыки (Skills) держат каждый навык DSH в одном месте. Модуль может анализировать ваши реальные диалоги, составлять улучшенный `SKILL.md` и проводить его бэктест до того, как вы его примете, а также устанавливать дополнительные навыки с skills.sh, GitHub и сайтов, публикующих Agent Skills.
- **Собирайте на странице «Плагины».** Выбирайте основную стратегию и необязательные расширения и переключайте их без перемещения каких-либо данных. У каждого компонента есть собственная страница для его настроек.
- **Держите данные там, где хотите вы.** По умолчанию локально с Mnemon Native или у одного из восьми сторонних Провайдеров. Хранение может быть глобальным, по рабочим областям, централизованным или в каталоге, который вы выберете, с резервным копированием в ZIP.
- **Расширяйте его.** Источники (Sources) и Стратегии (Strategies) — это обычные плагины DSH, построенные на публичных SDK. Установленный компонент получает те же страницы и переключатели, что и поставляемые в комплекте.

<a id="see-it-in-action"></a>
## Посмотрите в действии

Эти записи сделаны в реальном WebUI с живой моделью DeepSeek, отвечающей на заданном вымышленном проекте Lumen. Ожидания ответа модели воспроизводятся с ускорением, что отмечено в правом нижнем углу.

**Сохраните новый факт в память.** Ответ сообщает новый результат измерения. Выберите значок мозга под ним, сократите кандидата до фразы, которую стоит сохранить, и отправьте Агенту задач; квитанция называет Пространство памяти, куда тот попал, и открывает его в один клик.

<p align="center">
  <a href="https://github.com/alexey-marochkin/dsh-mnemon/blob/main/docs/ru/guides/ui-guide.md"><img src="https://raw.githubusercontent.com/omdsh-dev/dsh-mnemon/main/docs/assets/webui/en/save.gif" alt="Сохранить в память: отредактировать кандидата, посмотреть возможные места и оставить «Пусть Агент решит», отправить Агенту задач, затем посмотреть новое воспоминание из квитанции «Сохранено»" width="880" /></a>
</p>

**Увидьте всю память в одном месте.** Статус, память выполнения, Документы проекта и Пространства памяти живут в Системе памяти. Граф связывает воспоминания через сущности, которые в них упоминаются, а «Спросить Агента» отвечает с воспоминаниями, которые он цитирует, по содержимому.

<p align="center">
  <a href="https://github.com/alexey-marochkin/dsh-mnemon/blob/main/docs/ru/guides/ui-guide.md"><img src="https://raw.githubusercontent.com/omdsh-dev/dsh-mnemon/main/docs/assets/webui/en/memory.gif" alt="Система памяти: статус, память выполнения, документ, граф Пространств памяти, затем ответ Агента с цитированием" width="880" /></a>
</p>

**Компонуйте память на странице «Плагины».** Одна основная стратегия, её источники памяти и необязательные расширения, каждый переключатель применяется сразу. У каждого компонента есть собственная страница, и настройки хранения, резервного копирования и интерфейса тоже живут здесь.

<p align="center">
  <a href="https://github.com/alexey-marochkin/dsh-mnemon/blob/main/docs/ru/guides/ui-guide.md"><img src="https://raw.githubusercontent.com/omdsh-dev/dsh-mnemon/main/docs/assets/webui/en/plugins.gif" alt="Страница «Плагины» DSH, затем страница dsh-mnemon: состав памяти, меню основной стратегии, страницы Многоуровневой стратегии и Пространств памяти, затем хранение и интерфейс" width="880" /></a>
</p>

Каждый шаг объяснён в [руководстве по интерфейсу](https://github.com/alexey-marochkin/dsh-mnemon/blob/main/docs/ru/guides/ui-guide.md); все экраны и записи перечислены в [галерее медиаматериалов WebUI](https://github.com/alexey-marochkin/dsh-mnemon/blob/main/docs/assets/webui/README.md).

<a id="three-kinds-of-memory"></a>
## Три вида памяти

| Память | Что хранить здесь | Как она доходит до Агента |
|---|---|---|
| **Память выполнения** (Runtime memory) | Предпочтения, рабочие договорённости, факты, нужные на следующем ходу | Подставляется на каждом ходу в виде компактных USER.md и MEMORY.md |
| **Документы проекта** | Проектирование, исследования, процедуры и передачи дел | Сначала поиск, затем чтение, когда релевантно |
| **Пространства памяти** | Долговременные факты, решения, сущности и их взаимосвязи | Извлекаются по запросу из включённых Провайдеров |

Многоуровневая стратегия (**Layered strategy**) по умолчанию держит память выполнения постоянно в контексте, а остальные два вида читает по запросу. Общая стратегия (**General strategy**) предлагает каждый доступный источник в рамках одного бюджета и позволяет модели решить, как использовать каждый из них. **Пространство памяти** — это один именованный охват долгосрочных свидетельств, обслуживаемый Провайдером; китайский продуктовый термин — 记忆空间.

<a id="skills-that-improve-with-use"></a>
## Навыки, которые улучшаются по мере использования

**Навыки** (**Skills**) — это экспериментальный компонент для навыков `SKILL.md`, которые DSH загружает из вашего проекта и вашей домашней папки. Его страница находится в Системе памяти или отдельно в боковой панели.

| Обзор хода предлагает улучшение | Вы принимаете его после бэктеста |
|---|---|
| [![Строка навыков хода под ответом: release-notes, предложено 1](https://raw.githubusercontent.com/omdsh-dev/dsh-mnemon/main/docs/assets/skills/en/chat-skills.jpg)](https://github.com/alexey-marochkin/dsh-mnemon/blob/main/docs/ru/guides/skills.md) | [![Черновик release-notes с его бэктестом «Текущий 40 → Черновик 93 +53» и diff](https://raw.githubusercontent.com/omdsh-dev/dsh-mnemon/main/docs/assets/skills/en/skills-draft.jpg)](https://github.com/alexey-marochkin/dsh-mnemon/blob/main/docs/ru/guides/skills.md) |

- **Управляйте.** Отключайте навык для модели или меню `/`, используйте его в диалоге в один клик, редактируйте его и возвращайтесь к любой более ранней версии.
- **Развивайте.** Когда включена самоэволюция, завершённые диалоги проверяются в фоновом режиме на предмет исправлений, инструкций «с этого момента», сбоев инструментов и переиспользуемых процедур. Предложение цитирует шаги, на которые оно опирается; Агент задач составляет новый `SKILL.md`, который проходит бэктест против текущей версии до того, как вы его примете. По умолчанию остаётся ручное **Принять** (**Adopt**); включённое по выбору автоматическое принятие может обрабатывать новые предложения проверок в простое после полных, не ухудшающих показателей бэктестов.
- **Тестируйте.** У каждого навыка есть собственные кейсы — из обзоров, из записанных диалогов или написанные вручную, — и бэктест оценивает любую версию по ним.
- **Устанавливайте.** Маркет ищет по открытому индексу skills.sh и читает любой репозиторий GitHub, любой сайт, публикующий индекс обнаружения Agent Skills, и тематические каталоги; каждая установка предварительно просматривается, с обзорами безопасности там, где они существуют.
- **В диалоге.** Строка под каждым ходом называет использованные им навыки и то, что предложил его обзор, — каждый в один клик от своей страницы.

Самоэволюция остаётся выключенной, пока вы не включите её в **Плагины → DSH Mnemon → Навыки** (**Plugins → DSH Mnemon → Skills**). [Руководство по навыкам](https://github.com/alexey-marochkin/dsh-mnemon/blob/main/docs/ru/guides/skills.md) проведёт по каждому экрану.

<a id="quick-start"></a>
## Быстрый старт

Устанавливать нужно наш пакет форка `@devos-dsh/dsh-mnemon` из npm: в него включены русская документация и исправление ошибки «Source Route is not offered by the current View» при отсутствии активных Пространств памяти. Официальные дочерние компоненты `dsh-mnemon-source-*` и `dsh-mnemon-strategy-*` ставятся вместе с ним автоматически. DSH автоматически загружает входящий в комплект `cordis.patch.yml`. Не копируйте его блок `insert` в свой профиль: дубликаты записей Mnemon не дают сохранять настройки. См. [восстановление после ручной установки](https://github.com/alexey-marochkin/dsh-mnemon/blob/main/docs/ru/guides/installation.md), если вы уже скопировали его.

Впервые в DSH? Раздел [Установка и запуск](https://github.com/alexey-marochkin/dsh-mnemon/blob/main/docs/ru/guides/installation.md) ведёт от пустой машины до вашей первой памяти со скриншотом для каждого шага. Короткая версия — с [Node.js](https://nodejs.org/) 22.19 или новее:

```sh
npm install --global pnpm
npx @deepseek-ai/dsh web
```

<p align="center">
  <a href="https://github.com/alexey-marochkin/dsh-mnemon/blob/main/docs/ru/guides/installation.md"><img src="https://raw.githubusercontent.com/omdsh-dev/dsh-mnemon/main/docs/assets/install/en/install.gif" alt="На странице «Плагины»: Добавить плагин, ввести dsh-mnemon, Установить, Включить сейчас; Система памяти появляется в боковой панели" width="880" /></a>
</p>

1. На открывшейся странице нажмите **Плагины → Добавить плагин** (**Plugins → Add plugin**), введите `@devos-dsh/dsh-mnemon`, нажмите **Установить** (**Install**), затем **Включить сейчас** (**Enable now**).
2. Откройте **Систему памяти** (**Memory System**) в боковой панели. На вкладке **Статус** (**Status**) показан каждый компонент памяти и Провайдер.
3. Скажите в диалоге что-нибудь, что стоит запомнить. Полоса памяти хода под ответом перечисляет то, что ход прочитал и записал, а значок мозга сохраняет ответ в память.
4. Для Пространств памяти установите Mnemon CLI для Mnemon Native с помощью `npm install --global @mnemon-dev/mnemon` или включите другой Провайдер на странице Пространств памяти.
5. Выберите основную стратегию и расширения в разделе **Плагины → DSH Mnemon**.

dsh-mnemon поддерживает опубликованный DSH `0.2.2-rc.1` и сохраняет поддержку линейки RC `0.2.1` и `0.2.0-rc.2`. Для RC1 требуется Node.js >=24.9.0; более старые Хосты следуют своим собственным требованиям к Node.js. Один и тот же пакет обслуживает страницу «Плагины» настольного приложения, `dsh plugin --profile web add @devos-dsh/dsh-mnemon` в командной строке и Headless с помощью `dsh plugin --profile headless add @devos-dsh/dsh-mnemon`; для более старых хостов раздел [совместимости и обновления](https://github.com/alexey-marochkin/dsh-mnemon/blob/main/docs/ru/reference/compatibility.md) называет подходящие им релизы. [Начало работы](https://github.com/alexey-marochkin/dsh-mnemon/blob/main/docs/ru/guides/getting-started.md) продолжает отсюда, а раздел [совместимости и обновления](https://github.com/alexey-marochkin/dsh-mnemon/blob/main/docs/ru/reference/compatibility.md) посвящён существующим установкам.

<a id="how-it-works"></a>
## Как это работает

[![Факты Источников текут через Стратегию и проверку Core в одно представление View для Хоста DSH](https://raw.githubusercontent.com/omdsh-dev/dsh-mnemon/main/docs/assets/diagrams/en/composable-memory.png)](https://github.com/alexey-marochkin/dsh-mnemon/blob/main/docs/ru/development/architecture.md)

- **Источники** владеют памятью и её операциями: Память выполнения, Документы проекта и Пространства памяти, чьи Провайдеры являются их дочерними элементами.
- **Стратегия** решает, как доступные Источники участвуют в ходе: что остаётся постоянно в контексте, что можно искать и какие инструменты и бюджеты применяются. Расширения дополняют её через стандартные слоты.
- **Core** проверяет результат в одно неизменяемое представление (View) на ход. Хост DSH закрепляет его за этим ходом и контролирует доступ к инструментам.

Одни и те же публичные контракты обслуживают как поставляемые плагины, так и внешние репозитории. Раздел [Архитектура](https://github.com/alexey-marochkin/dsh-mnemon/blob/main/docs/ru/development/architecture.md) объясняет владение, жизненный цикл хода и области UI, в которые компоненты вносят свой вклад.

<a id="official-plugins"></a>
## Официальные плагины

Стартер закрепляет проверенную комбинацию независимо версионируемых пакетов. Одна основная стратегия выполняется за раз; расширения выключены, пока вы их не включите.

| Пакет | Роль | По умолчанию |
|---|---|---|
| [dsh-mnemon-source-runtime](https://github.com/alexey-marochkin/dsh-mnemon/blob/main/plugins/dsh-mnemon-source-runtime/README.md) | Память выполнения: USER.md, MEMORY.md, ревизии и локальное хранение | Вкл. |
| [dsh-mnemon-source-documents](https://github.com/alexey-marochkin/dsh-mnemon/blob/main/plugins/dsh-mnemon-source-documents/README.md) | Документы проекта: Markdown, поиск, ревизии и архивация | Вкл. |
| [dsh-mnemon-source-memory-spaces](https://github.com/alexey-marochkin/dsh-mnemon/blob/main/plugins/dsh-mnemon-source-memory-spaces/README.md) | Пространства памяти: долгосрочные свидетельства и их Провайдеры | Вкл. |
| [dsh-mnemon-source-skills](https://github.com/alexey-marochkin/dsh-mnemon/blob/main/plugins/dsh-mnemon-source-skills/README.md) | Навыки (экспериментально): навыки DSH с версиями, самоэволюцией из реальных диалогов, тестами и бэктестами, а также маркетом skills.sh, GitHub и сайтов Agent Skills | Вкл. (самоэволюция выкл.) |
| [dsh-mnemon-source-mneko](https://github.com/alexey-marochkin/dsh-mnemon/blob/main/plugins/dsh-mnemon-source-mneko/README.md) | Управление сессиями более чем 80 агентов. Используйте авторизованные сессии как память и продолжайте с того же места в любом подключённом окне. | Экспериментально. Источник и мост `dsh-mneko` выключены по умолчанию |
| [dsh-mnemon-strategy-default-three-tier](https://github.com/alexey-marochkin/dsh-mnemon/blob/main/plugins/dsh-mnemon-strategy-default-three-tier/README.md) | Многоуровневая стратегия: постоянная память выполнения, остальное по запросу | Выбрана |
| [dsh-mnemon-strategy-general](https://github.com/alexey-marochkin/dsh-mnemon/blob/main/plugins/dsh-mnemon-strategy-general/README.md) | Общая стратегия: каждый доступный источник в одном бюджете | Выкл. |
| [dsh-mnemon-strategy-auto-capture](https://github.com/alexey-marochkin/dsh-mnemon/blob/main/plugins/dsh-mnemon-strategy-auto-capture/README.md) | Активная фиксация: указания внутри хода сохранять полезные факты | Выкл. |
| [dsh-mnemon-strategy-light-context](https://github.com/alexey-marochkin/dsh-mnemon/blob/main/plugins/dsh-mnemon-strategy-light-context/README.md) | Лёгкий контекст: общий предел постоянного контекста | Выкл. |
| [dsh-mnemon-strategy-scoped](https://github.com/alexey-marochkin/dsh-mnemon/blob/main/plugins/dsh-mnemon-strategy-scoped/README.md) | Ограниченный состав: упорядоченные источники и доступное для записи подмножество | Выкл. |

Провайдеры Пространств памяти: [Mnemon Native](https://github.com/alexey-marochkin/dsh-mnemon/blob/main/plugins/dsh-mnemon-provider-mnemon-native/README.md) (`dsh-mnemon-provider-mnemon-native`, по умолчанию, локальный) · [OpenViking](https://github.com/alexey-marochkin/dsh-mnemon/blob/main/plugins/dsh-mnemon-provider-openviking/README.md) (`dsh-mnemon-provider-openviking`) · [Honcho](https://github.com/alexey-marochkin/dsh-mnemon/blob/main/plugins/dsh-mnemon-provider-honcho/README.md) (`dsh-mnemon-provider-honcho`) · [Mem0](https://github.com/alexey-marochkin/dsh-mnemon/blob/main/plugins/dsh-mnemon-provider-mem0/README.md) (`dsh-mnemon-provider-mem0`) · [Hindsight](https://github.com/alexey-marochkin/dsh-mnemon/blob/main/plugins/dsh-mnemon-provider-hindsight/README.md) (`dsh-mnemon-provider-hindsight`) · [Holographic](https://github.com/alexey-marochkin/dsh-mnemon/blob/main/plugins/dsh-mnemon-provider-holographic/README.md) (`dsh-mnemon-provider-holographic`) · [RetainDB](https://github.com/alexey-marochkin/dsh-mnemon/blob/main/plugins/dsh-mnemon-provider-retaindb/README.md) (`dsh-mnemon-provider-retaindb`) · [ByteRover](https://github.com/alexey-marochkin/dsh-mnemon/blob/main/plugins/dsh-mnemon-provider-byterover/README.md) (`dsh-mnemon-provider-byterover`) · [Supermemory](https://github.com/alexey-marochkin/dsh-mnemon/blob/main/plugins/dsh-mnemon-provider-supermemory/README.md) (`dsh-mnemon-provider-supermemory`). Сторонние Провайдеры остаются выключенными до настройки; возможности графа, удаления и перечисления различаются по бэкендам. См. раздел [Провайдеры](https://github.com/alexey-marochkin/dsh-mnemon/blob/main/docs/ru/guides/memory-providers.md).

<a id="build-your-own"></a>
## Создайте свой собственный

Определите Источник или Стратегию с помощью `dsh-mnemon/extension-sdk`, добавьте расширение через стандартные слоты или напишите драйвер Пространств памяти с `dsh-mnemon-source-memory-spaces/provider-sdk`. Компонент также может добавлять собственные настройки и карточку статуса на страницы, которые показывает dsh-mnemon. Ваш репозиторий владеет своим манифестом, зависимостями, тестами и сборкой; DSH устанавливает и монтирует его, а выбор его в качестве основной стратегии — отдельное решение.

Начните с [руководства для авторов плагинов](https://github.com/alexey-marochkin/dsh-mnemon/blob/main/docs/ru/development/extensions.md). Обсуждайте новые возможности и Провайдеров в Issue до отправки pull request; см. [CONTRIBUTING](https://github.com/alexey-marochkin/dsh-mnemon/blob/main/CONTRIBUTING.md).

<a id="data-and-trust"></a>
## Данные и доверие

- Память выполнения и Документы проекта — это локальные файлы; Mnemon Native — локальный. Сторонние Провайдеры используют свои собственные сервисы и области видимости.
- Отключение компонента не стирает его память, а изменение расположения хранения не перемещает данные. Используйте резервную копию ZIP для их переноса.
- Навыки хранят данные эволюции (предложения, тестовые кейсы и диалоги, которые читают обзоры, с вычищенными секретами) в локальном корне хранения, вне резервных копий. Агент следует навыку из маркета так, как он написан, поэтому просматривайте его перед установкой.
- Синхронизация с Git публикует ту же нагрузку Mnemon Pack в виде читаемых файлов в репозиторий, которым вы владеете, чтобы другая машина могла его подтянуть, — с **Синхронизировать сейчас**, **Проверить удалённый** перед записью чего-либо или **Автоматическая синхронизация**. Когда две машины записали одну тему по-разному, обе формулировки сохраняются, пока вы не примете и не примените план **Согласования памяти**; см. [синхронизацию с Git-репозиторием](https://github.com/alexey-marochkin/dsh-mnemon/blob/main/docs/ru/guides/operations.md).
- Сохранённые учётные данные Провайдеров остаются на Хосте и никогда не экспортируются. Резервные копии всё равно содержат личную память — защищайте их.
- Источники и Стратегии — это доверенный JavaScript, исполняемый внутри процесса, а не код в песочнице. Запомненная история никогда не стоит выше текущих инструкций.

[Резервное копирование и восстановление](https://github.com/alexey-marochkin/dsh-mnemon/blob/main/docs/ru/guides/operations.md) · [Политика безопасности](https://github.com/alexey-marochkin/dsh-mnemon/blob/main/SECURITY.md) · [История версий](https://github.com/alexey-marochkin/dsh-mnemon/blob/main/docs/ru/releases/README.md) · [Дорожная карта](https://github.com/alexey-marochkin/dsh-mnemon/blob/main/docs/ru/roadmap.md)

<a id="develop-and-verify"></a>
## Разработка и проверка

```sh
pnpm install --frozen-lockfile
pnpm verify
pnpm verify:plugins
```

Используйте Node.js `^22.19.0 || >=24.0.0` и pnpm. `node scripts/serve-e2e.mjs` запускает одноразовый реальный WebUI; добавьте `--docs-demo` для заданного проекта, стоящего за этими скриншотами, и `--live-model`, чтобы DeepSeek API отвечал по-настоящему, с ключом, прочитанным из `DEEPSEEK_API_KEY`. Механические тесты не являются утверждениями о точности модели или живых облачных Провайдерах. [Разработка и проверка](https://github.com/alexey-marochkin/dsh-mnemon/blob/main/docs/ru/development/README.md).

<a id="star-history"></a>
## История звёзд

<a href="https://www.star-history.com/?repos=omdsh-dev%2Fdsh-mnemon&type=timeline&legend=bottom-right">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=omdsh-dev/dsh-mnemon&type=timeline&theme=dark&legend=bottom-right" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=omdsh-dev/dsh-mnemon&type=timeline&legend=bottom-right" />
   <img alt="График истории звёзд" src="https://api.star-history.com/chart?repos=omdsh-dev/dsh-mnemon&type=timeline&legend=bottom-right" />
 </picture>
</a>

<a id="license"></a>
## Лицензия

[MIT](https://github.com/alexey-marochkin/dsh-mnemon/blob/main/LICENSE). Сторонние провайдеры сохраняют свои собственные лицензии и условия; см. [Уведомления сторонних разработчиков](https://github.com/alexey-marochkin/dsh-mnemon/blob/main/THIRD_PARTY_NOTICES.md).
