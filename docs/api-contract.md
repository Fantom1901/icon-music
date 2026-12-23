# JSON API Contract & Admin Plan

Единый контракт бэкенда для `/admin` (Refine + Antd) и публичного фронта.
Base URL: `NEXT_PUBLIC_API_URL` (по умолчанию `/api`).

---

## 1. Протокол (Refine Simple REST)

Применяется ко всем ресурсам одинаково.

| Операция | Метод | Путь | Ответ |
|---|---|---|---|
| Список | `GET` | `/api/:resource` | `T[]` + заголовок `X-Total-Count` |
| Один | `GET` | `/api/:resource/:id` | `T` |
| Создание | `POST` | `/api/:resource` | созданный `T` (с `id`) |
| Обновление | `PATCH` | `/api/:resource/:id` | обновлённый `T` |
| Удаление | `DELETE` | `/api/:resource/:id` | `T` или `204` |

**Список — query-параметры**

- Пагинация: `_start` (offset) и `_end` (exclusive). Всего записей — в заголовке `X-Total-Count`.
- Сортировка: `_sort=<field>&_order=asc|desc`.
- Фильтры: `?<field>=<value>` (равенство). Массив значений: `?id=1&id=2`. Полнотекст: `?q=<string>`.
- Диапазон дат: `?submittedAt_gte=2026-01-01&submittedAt_lte=2026-12-31`.

**Ошибки** (HTTP 400/401/403/404/409/422/500):

```json
{ "statusCode": 400, "error": "Bad Request", "message": "title is required" }
```

**Загрузка файлов**

```
POST /api/upload  (multipart/form-data, поле: file)
-> 200 { "url": "https://cdn/.../track.mp3", "name": "track.mp3", "size": 5242880 }
```

**Доступ (по cookie админ-сессии)**

| Ресурс | Открыто публично | Требует админ-сессию |
|---|---|---|
| Заявки (`demos`, `requests`, `label-applications`, `distribution-submissions`) | `POST` (создание) | `GET`, `PATCH`, `DELETE` |
| Контент (`tracks`, `reviews`, `services`, `pricing`, `gallery`) | `GET` | `POST`, `PATCH`, `DELETE` |
| `POST /api/upload` | — | всегда |

Приватные методы без валидной сессии возвращают `401 { statusCode, error, message }`.

Общий тип файла во всех схемах:

```ts
type UploadedFile = { url: string; name: string; size?: number };
```

Общие поля заявок (добавляются к каждой входящей заявке):

```ts
type SubmissionMeta = {
  id: string;              // server-generated
  status: "new" | "in_progress" | "done" | "rejected";
  submittedAt: string;     // ISO 8601
  adminNote?: string;      // заметка администратора
};
```

---

## 2. Реестр сущностей

### 2.1. Входящие заявки

| Ресурс | Методы |
|---|---|
| `demos` | `GET`, `PATCH`, `DELETE` |
| `requests` | `GET`, `PATCH`, `DELETE` |
| `label-applications` | `GET`, `PATCH`, `DELETE` |
| `distribution-submissions` | `GET`, `PATCH`, `DELETE` |

> Создание заявок идёт с публичного фронта (`POST` разрешён), из админки — только чтение/статус/удаление.

**`demos`** — заявка на демо (`DemoSubmission`)

```ts
type Demo = SubmissionMeta & {
  name: string;
  phone: string;
  demos: UploadedFile[];
};
```

```json
{ "id": "demo-001", "name": "Пример артиста", "phone": "+7 (900) 000-00-01", "status": "new", "submittedAt": "2026-11-02T10:00:00Z", "demos": [{ "url": "https://cdn/demo-track.mp3", "name": "demo-track.mp3" }] }
```

**`requests`** — общие обращения из футера (`GeneralSubmission`)

```ts
type Request = SubmissionMeta & {
  name: string;
  phone: string;    // телефон или пусто, если contact был email
  email: string;    // email или пусто
  message: string;
};
```

```json
{ "id": "request-001", "name": "Пример обращения", "phone": "", "email": "hello@example.com", "message": "Здравствуйте!", "status": "new", "submittedAt": "2026-11-02T10:00:00Z" }
```

**`label-applications`** — заявка на лейбл (`LabelApplication`)

```ts
type LabelApplication = SubmissionMeta & {
  artistName: string;
  location: string;
  phone: string;
  email: string;
  about: string;
  pastProjects: string;
  streamingLinks: string[];
  releaseAchievements: string;
  releaseSchedule: string;
  plannedMusic: string;
  collaboration: string;
  socialLinks: string[];
  promoVisuals: UploadedFile[];
  demos: UploadedFile[];
};
```

```json
{ "id": "label-001", "artistName": "Пример артиста", "location": "Владивосток", "phone": "+7 (900) 000-00-03", "email": "artist@example.com", "about": "...", "pastProjects": "...", "streamingLinks": ["https://example.com/artist"], "releaseAchievements": "...", "releaseSchedule": "Январь — сингл", "plannedMusic": "...", "collaboration": "...", "socialLinks": ["https://example.com/social"], "promoVisuals": [], "demos": [], "status": "new", "submittedAt": "2026-11-02T10:00:00Z" }
```

**`distribution-submissions`** — дистрибуция/питчинг (`DistributionSubmission`)

```ts
type ReleaseType = "Single" | "EP" | "Album" | "Mixtape";
type ReleaseVersion = "Original" | "Live" | "Cover" | "Remix" | "Instrumental";
type DistributionPlan = "Базовая" | "Расширенная" | "Профессиональная";

type ReleaseForm = {
  email: string; phone: string; artistName: string; releaseTitle: string;
  titleNotes?: string; genre: string; version: ReleaseVersion;
  distributionType: DistributionPlan; releaseType: ReleaseType;
  tracks: string[]; trackUrl: string; releaseDate: string; creationDate?: string;
  musicAuthor: string; lyricsAuthor: string;
  tiktokTimestamp?: string; ringtoneTimestamp?: string;
  hasExplicitLyrics: boolean;
  coverFile?: UploadedFile; docFile?: UploadedFile;
};

type PitchingForm = {
  artistAlias: string; releaseTitle: string; genre: string;
  aboutArtist: string; streamingStats?: string;
};

type DistributionSubmission = SubmissionMeta & {
  type: "release" | "pitching";
  release?: ReleaseForm;   // при type=release
  pitching?: PitchingForm; // при type=pitching
};
```

```json
{ "id": "release-001", "type": "release", "status": "new", "submittedAt": "2026-11-02T10:00:00Z", "release": { "email": "a@b.c", "phone": "+7 900 000-00-00", "artistName": "Yasan", "releaseTitle": "Плен", "genre": "Рэп", "version": "Original", "distributionType": "Базовая", "releaseType": "Single", "tracks": ["Плен"], "trackUrl": "https://...", "releaseDate": "2026-12-01", "musicAuthor": "Yasan", "lyricsAuthor": "Yasan", "hasExplicitLyrics": false } }
```

### 2.2. Контент сайта / CMS

> CRUD из админки. Публичный фронт читает `GET`. Секции с хардкодом выносятся в эти ресурсы.

| Ресурс | Методы |
|---|---|
| `tracks` | `GET`, `POST`, `PATCH`, `DELETE` |
| `reviews` | `GET`, `POST`, `PATCH`, `DELETE` |
| `services` | `GET`, `POST`, `PATCH`, `DELETE` |
| `pricing` | `GET`, `POST`, `PATCH`, `DELETE` |
| `gallery` | `GET`, `POST`, `PATCH`, `DELETE` |
| `label-artists` | `GET`, `POST`, `PATCH`, `DELETE` |
| `clients` | `GET`, `POST`, `PATCH`, `DELETE` |
| `advantages` | `GET`, `POST`, `PATCH`, `DELETE` |
| `track-features` | `GET`, `POST`, `PATCH`, `DELETE` |
| `label-requirements` | `GET`, `POST`, `PATCH`, `DELETE` |
| `contacts` (singleton) | `GET`, `PATCH` |

**`tracks`** — портфолио (`Track`)

```ts
type Track = {
  id: string; artist: string; title: string; duration: string;
  yandexMusicUrl: string; audioUrl?: string; coverUrl?: string;
  order?: number; // порядок вывода
};
```

```json
{ "id": "t1", "artist": "Kasper", "title": "Невыносимо", "duration": "2:48", "yandexMusicUrl": "https://music.yandex.ru/track/128186361", "order": 1 }
```

**`reviews`** (`Review`)

```ts
type Review = {
  id: string; name: string; role: string; badge?: string;
  avatar: string; text: string; order?: number;
};
```

```json
{ "id": "hollyflame", "name": "HOLLYFLAME", "role": "Музыкальный артист", "badge": "2 млн прослушиваний", "avatar": "/images/reviews/hollyflame.jpeg", "text": "..." }
```

**`services`** — услуги студии и бизнеса (объединённый `ServiceCard` + `BusinessService`)

```ts
type Service = {
  id: string; title: string; description: string;
  icon: string;                       // имя иконки lucide (напр. "Mic")
  audience: "studio" | "business";    // раздел: обычные или бизнес-услуги
  order?: number;
};
```

```json
{ "id": "01", "title": "Запись вокала и инструментов", "description": "...", "icon": "Mic", "audience": "studio", "order": 1 }
```

**`pricing`** — прайс (`PricingItemProps` + `unit`)

```ts
type PricingItem = {
  id: string; title: string; subtitle: string;
  price: string; unit?: string;   // напр. "/ час"
  order?: number;
};
```

```json
{ "id": "p1", "title": "Запись вокала", "subtitle": "Аренда тон-зала", "price": "1 500 ₽", "unit": "/ час", "order": 1 }
```

**`gallery`** (`GalleryItem`)

```ts
type GalleryItem = {
  id: string; title: string; category: string;
  src: string; alt: string;
  className: string;            // layout-классы bento-сетки
  objectPosition?: string;      // напр. "center 55%"
  order?: number;
};
```

```json
{ "id": "control-room", "title": "Главная аппаратная", "category": "Control Room A", "src": "/images/gallery/....jpg", "alt": "...", "className": "lg:col-span-7", "objectPosition": "center 55%" }
```

**`label-artists`** (`LabelArtist`)

```ts
type LabelArtist = {
  id: string; name: string; image: string; yandexMusicUrl: string; order?: number;
};
```

```json
{ "id": "yasan", "name": "Yasan", "image": "/images/label/artists/yasan.jpg", "yandexMusicUrl": "https://music.yandex.ru/artist/..." }
```

**`clients`** — кейсы бизнеса (`BusinessCase`) + лого-строка клиентов

```ts
type ClientCase = {
  id: string; client: string; task: string;
  imageSrc?: string;
  logoOnly?: boolean;   // true => выводить только в списке «Клиенты студии»
  order?: number;
};
```

```json
{ "id": "pyaterochka", "client": "Пятёрочка", "task": "Запись корпоративной песни", "imageSrc": "/images/clients/pyaterochka.jpg", "logoOnly": false }
```

**`advantages`** — «Почему мы» (`WhyUsCardProps`)

```ts
type Advantage = {
  id: string; title: string; description: string; order?: number;
};
```

```json
{ "id": "01", "title": "Оборудование", "description": "...", "order": 1 }
```

**`track-features`** — «Формат работы» (трек под ключ)

```ts
type TrackFeature = {
  id: string; number: string; title: string; description: string; order?: number;
};
```

```json
{ "id": "f1", "number": "01", "title": "Уникальность", "description": "..." }
```

**`label-requirements`** — список требований «Как попасть на лейбл»

```ts
type LabelRequirement = { id: string; text: string; order?: number };
```

```json
{ "id": "r1", "text": "Пару слов о себе, своём жанре и видении проекта", "order": 1 }
```

**`contacts`** — контакты студии (singleton)

```ts
type Contacts = {
  phone: string; email: string; address: string;
  telegramUrl: string; whatsappUrl: string;
  yandexMusicUrl?: string; vkUrl?: string;
};
```

```json
{ "phone": "+7 (902) 068-17-28", "email": "iconmuslab@gmail.com", "address": "Владивосток, Верхнепортовая 38", "telegramUrl": "https://t.me/iconmusic", "whatsappUrl": "https://wa.me/79020681728" }
```

---

## 3. План экранов `/admin` (Refine)

| Ресурс | Раздел меню | Экраны | Фильтры и действия |
|---|---|---|---|
| `demos` | Заявки | List, Show | фильтр по `status`; смена статуса, скачать/прослушать демо, удалить |
| `requests` | Заявки | List, Show | фильтр по `status`; смена статуса, пометка «обработано», удалить |
| `label-applications` | Заявки | List, Show | фильтр по `status`; смена статуса, просмотр файлов, удалить |
| `distribution-submissions` | Заявки | List, Show | фильтр по `type` (release/pitching) и `status`; смена статуса, удалить |
| `tracks` | Контент | List, Create, Edit | сортировка `order`; поиск `q`; загрузка `audioUrl`/`coverUrl` |
| `reviews` | Контент | List, Create, Edit | поиск `q`; загрузка `avatar` |
| `services` | Контент | List, Create, Edit | фильтр по `audience` (studio/business); выбор `icon` |
| `pricing` | Контент | List, Create, Edit | сортировка `order` |
| `gallery` | Контент | List, Create, Edit | загрузка `src`; редактирование `className`/`objectPosition` |
| `label-artists` | Контент | List, Create, Edit | сортировка `order`; загрузка `image` |
| `clients` | Контент | List, Create, Edit | фильтр `logoOnly`; загрузка `imageSrc` |
| `advantages` | Контент | List, Create, Edit | сортировка `order` |
| `track-features` | Контент | List, Create, Edit | сортировка `order` |
| `label-requirements` | Контент | List, Create, Edit | сортировка `order` |
| `contacts` | Настройки | Edit (singleton) | одиночная форма |

Меню: **Заявки** (4 ресурса), **Контент** (10 ресурсов), **Настройки** (контакты). Единый `dataProvider` Simple REST + `POST /api/upload` через `upload` в `@refinedev/antd`.
