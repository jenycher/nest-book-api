# NestJS Book API 📚

RESTful API для управления коллекцией книг, построенный на фреймворке NestJS с базой данных MongoDB.  
Проект создан в рамках изучения NestJS и демонстрирует подключение БД через `@nestjs/mongoose`, работу со схемами и CRUD-операции.

## Содержание
- [Технологии](#технологии)
- [Установка и запуск](#установка-и-запуск)
- [API Эндпоинты](#api-эндпоинты)
- [Примеры запросов](#примеры-запросов)
- [Структура проекта](#структура-проекта)
- [Архитектура](#архитектура)
- [Скрипты](#скрипты)

## Технологии

- **NestJS** - прогрессивный фреймворк для создания эффективных Node.js приложений
- **MongoDB** - документоориентированная NoSQL база данных
- **Mongoose** (`@nestjs/mongoose`) - ODM для работы с MongoDB через схемы и модели
- **TypeScript** - типизированный JavaScript
- **Express.js** - под капотом (по умолчанию)

## Установка и запуск

### Предварительные требования
- Установленный Node.js (версия 20 или выше)
- Установленный npm (менеджер пакетов)
- Запущенный MongoDB (например, в Docker)

### Запуск MongoDB в Docker

```bash
docker run -d --name library-mongo \
  -p 27017:27017 \
  -e MONGO_INITDB_ROOT_USERNAME=admin \
  -e MONGO_INITDB_ROOT_PASSWORD=secretpassword \
  mongo
```

### Установка и старт приложения

```bash
# Клонируйте репозиторий
git clone https://github.com/jenycher/nest-book-api.git
cd nest-book-api

# Установите зависимости
npm install
```

### Запуск

```bash
# Режим разработки (с горячей перезагрузкой)
npm run start:dev

# Режим production (предварительная сборка)
npm run build
npm run start:prod

# Обычный запуск
npm run start
```

Приложение запустится на `http://localhost:3002` и подключится к MongoDB по строке подключения из `src/app.module.ts`.

## API Эндпоинты

| Метод | URL | Описание |
|-------|-----|----------|
| `POST` | `/books` | Создать новую книгу |
| `GET` | `/books` | Получить все книги |
| `GET` | `/books/:id` | Получить книгу по ID |
| `PUT` | `/books/:id` | Обновить книгу |
| `DELETE` | `/books/:id` | Удалить книгу |

### Формат данных книги

```typescript
{
  _id: string;         // Идентификатор документа MongoDB (генерируется автоматически)
  title: string;       // Название книги (обязательно)
  author: string;      // Автор книги (обязательно)
  description?: string; // Описание (опционально)
  year?: number;       // Год издания (опционально)
  createdAt: Date;     // Дата создания (заполняет Mongoose автоматически)
  updatedAt: Date;     // Дата обновления (заполняет Mongoose автоматически)
}
```

## Примеры запросов

### 1. Создание книги

```bash
curl -X POST http://localhost:3002/books \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Война и мир",
    "author": "Лев Толстой",
    "description": "Роман-эпопея",
    "year": 1869
  }'
```

**Ответ (201 Created):**
```json
{
  "_id": "6b13d015d152809f9b93fcb9",
  "title": "Война и мир",
  "author": "Лев Толстой",
  "description": "Роман-эпопея",
  "year": 1869,
  "createdAt": "2026-12-05T08:49:25.879Z",
  "updatedAt": "2026-12-05T08:49:25.879Z",
  "__v": 0
}
```

### 2. Получение всех книг

```bash
curl http://localhost:3002/books
```

**Ответ (200 OK):**
```json
[
  {
    "_id": "6b13d015d152809f9b93fcb9",
    "title": "Война и мир",
    "author": "Лев Толстой",
    "description": "Роман-эпопея",
    "year": 1869
  }
]
```

### 3. Получение книги по ID

```bash
curl http://localhost:3002/books/6b13d015d152809f9b93fcb9
```

**Ответ (200 OK):**
```json
{
  "_id": "6b13d015d152809f9b93fcb9",
  "title": "Война и мир",
  "author": "Лев Толстой",
  "description": "Роман-эпопея",
  "year": 1869
}
```

**Если книга не найдена (200, пустой сценарий):**
```json
{
  "message": "Книга не найдена"
}
```

### 4. Обновление книги

```bash
curl -X PUT http://localhost:3002/books/6b13d015d152809f9b93fcb9 \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Война и мир (обновленное издание)",
    "year": 1870
  }'
```

**Ответ (200 OK):**
```json
{
  "_id": "6b13d015d152809f9b93fcb9",
  "title": "Война и мир (обновленное издание)",
  "author": "Лев Толстой",
  "year": 1870
}
```

### 5. Удаление книги

```bash
curl -X DELETE http://localhost:3002/books/6b13d015d152809f9b93fcb9
```

**Ответ (200 OK):**
```json
{
  "message": "Книга удалена"
}
```

## Структура проекта

```
nest-book-api/
├── src/
│   ├── books/
│   │   ├── dto/
│   │   │   ├── create-book.dto.ts    # DTO для создания книги
│   │   │   └── update-book.dto.ts    # DTO для обновления книги
│   │   ├── schemas/
│   │   │   └── book.schema.ts        # Mongoose-схема книги (@Prop-декораторы)
│   │   ├── books.controller.ts       # Контроллер (обработка запросов)
│   │   ├── books.service.ts          # Сервис (работа с моделью БД)
│   │   └── books.module.ts           # Модуль (MongooseModule.forFeature)
│   ├── app.controller.ts             # Корневой контроллер
│   ├── app.module.ts                 # Корневой модуль (MongooseModule.forRoot)
│   └── main.ts                       # Точка входа
├── test/                             # Тесты
├── package.json
├── tsconfig.json
├── nest-cli.json
└── README.md
```

## Архитектура

### Dependency Injection (DI)

NestJS использует встроенную систему DI. Модель Mongoose внедряется в сервис через токен:

```typescript
@Injectable()
export class BooksService {
  constructor(@InjectModel(Book.name) private readonly bookModel: Model<BookDocument>) {}
}
```

### Слои приложения

```
┌─────────────────────────────────────────────────────────────┐
│                      HTTP Request                           │
└────────────────────────┬────────────────────────────────────┘
                         ▼
┌─────────────────────────────────────────────────────────────┐
│                    BooksController                          │
│              (обработка запросов и ответов)                 │
└────────────────────────┬────────────────────────────────────┘
                         ▼
┌─────────────────────────────────────────────────────────────┐
│                    BooksService                             │
│              (операции через модель Mongoose)               │
└────────────────────────┬────────────────────────────────────┘
                         ▼
┌─────────────────────────────────────────────────────────────┐
│                    MongoDB (контейнер Docker)               │
│                 коллекция nest_books в library_db           │
└─────────────────────────────────────────────────────────────┘
```

### Подключение к базе данных

Корневой модуль создаёт соединение с MongoDB:

```typescript
@Module({
  imports: [
    MongooseModule.forRoot('mongodb://admin:***@localhost:27017/library_db?authSource=admin'),
    BooksModule,
  ],
})
export class AppModule {}
```

Фича-модуль регистрирует схему:

```typescript
@Module({
  imports: [MongooseModule.forFeature([{ name: Book.name, schema: BookSchema }])],
})
export class BooksModule {}
```

## Тестирование

Домашнее задание «2.7. Тестирование. Библиотека Jest».

### Задание 1
Пакет `@nestjs/testing` установлен (зависимость `@nestjs/testing` в `package.json`).

### Задание 2. Unit-тесты для BooksService
Файл `src/books/books.service.spec.ts`. Тестовый модуль создаётся через `Test.createTestingModule` из `@nestjs/testing`; модель Mongoose передаётся через секцию `providers` с токеном `getModelToken(Book.name)` (как в [документации NestJS](https://docs.nestjs.com/techniques/mongodb#testing)).
Покрыты методы: `create`, `findAll`, `findOne` (найдено/не найдено), `update` (найдено/не найдено), `remove`.

### Задание 3. E2E-тесты для BooksController
Файл `test/books.controller.e2e-spec.ts`. В тестовом модуле `BooksService` подменён заглушками `jest.fn()` (`providers: [{ provide: BooksService, useValue: mockBooksService }]` — реальный сервис не реализуется). Запросы через `supertest`.
Покрыты маршруты: `POST /books`, `GET /books`, `GET /books/:id` (найдено/не найдено), `PUT /books/:id` (найдено/не найдено), `DELETE /books/:id` (найдено/не найдено).

### Запуск
```bash
npm run test        # unit-тесты (10 тестов, 3 сьюта)
npm run test:e2e    # e2e-тесты (9 тестов, 2 сьюта)
npm run test:cov    # покрытие
```

## Скрипты

| Команда | Описание |
|---------|----------|
| `npm run start` | Запуск приложения |
| `npm run start:dev` | Запуск в режиме разработки с автоперезагрузкой |
| `npm run start:prod` | Запуск собранного production приложения |
| `npm run build` | Сборка TypeScript в JavaScript |
| `npm run test` | Запуск тестов |
| `npm run test:watch` | Запуск тестов в режиме наблюдения |
| `npm run test:e2e` | Запуск e2e-тестов (конфигурация `test/jest-e2e.json`)|


## Лицензия

ISC
