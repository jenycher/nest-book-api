import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types';
import { BooksController } from '../src/books/books.controller';
import { BooksService } from '../src/books/books.service';

const testBook = {
  _id: 'book-id-1',
  title: 'Мастер и Маргарита',
  author: 'Булгаков',
  description: 'Роман',
  year: 1967,
};

describe('BooksController (e2e)', () => {
  let app: INestApplication<App>;

  // Задание 3. BooksService подменён заглушками jest.fn()
  const mockBooksService = {
    create: jest.fn(),
    findAll: jest.fn(),
    findOne: jest.fn(),
    update: jest.fn(),
    remove: jest.fn(),
  };

  beforeEach(async () => {
    jest.clearAllMocks();

    const moduleFixture: TestingModule = await Test.createTestingModule({
      controllers: [BooksController],
      providers: [{ provide: BooksService, useValue: mockBooksService }],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  afterEach(async () => {
    await app.close();
  });

  it('POST /books создаёт книгу (201)', async () => {
    mockBooksService.create.mockResolvedValueOnce(testBook);

    return request(app.getHttpServer())
      .post('/books')
      .send({ title: testBook.title, author: testBook.author })
      .expect(201)
      .expect((res) => {
        expect(res.body.title).toBe(testBook.title);
        expect(mockBooksService.create).toHaveBeenCalledWith({
          title: testBook.title,
          author: testBook.author,
        });
      });
  });

  it('GET /books возвращает список книг (200)', async () => {
    mockBooksService.findAll.mockResolvedValueOnce([testBook]);

    return request(app.getHttpServer())
      .get('/books')
      .expect(200)
      .expect((res) => {
        expect(res.body).toEqual([testBook]);
      });
  });

  it('GET /books/:id возвращает книгу по id (200)', async () => {
    mockBooksService.findOne.mockResolvedValueOnce(testBook);

    return request(app.getHttpServer())
      .get('/books/book-id-1')
      .expect(200)
      .expect((res) => {
        expect(res.body._id).toBe('book-id-1');
        expect(mockBooksService.findOne).toHaveBeenCalledWith('book-id-1');
      });
  });

  it('GET /books/:id — если книга не найдена, возвращается сообщение (200)', async () => {
    mockBooksService.findOne.mockResolvedValueOnce(null);

    return request(app.getHttpServer())
      .get('/books/unknown-id')
      .expect(200)
      .expect((res) => {
        expect(res.body).toEqual({ message: 'Книга не найдена' });
      });
  });

  it('PUT /books/:id обновляет книгу (200)', async () => {
    const updated = { ...testBook, title: 'Новое название' };
    mockBooksService.update.mockResolvedValueOnce(updated);

    return request(app.getHttpServer())
      .put('/books/book-id-1')
      .send({ title: 'Новое название' })
      .expect(200)
      .expect((res) => {
        expect(res.body.title).toBe('Новое название');
        expect(mockBooksService.update).toHaveBeenCalledWith('book-id-1', {
          title: 'Новое название',
        });
      });
  });

  it('PUT /books/:id — если книга не найдена, возвращается сообщение (200)', async () => {
    mockBooksService.update.mockResolvedValueOnce(null);

    return request(app.getHttpServer())
      .put('/books/unknown-id')
      .send({ title: 'Новое название' })
      .expect(200)
      .expect((res) => {
        expect(res.body).toEqual({ message: 'Книга не найдена' });
      });
  });

  it('DELETE /books/:id удаляет книгу (200)', async () => {
    mockBooksService.remove.mockResolvedValueOnce(testBook);

    return request(app.getHttpServer())
      .delete('/books/book-id-1')
      .expect(200)
      .expect((res) => {
        expect(res.body).toEqual({ message: 'Книга удалена' });
        expect(mockBooksService.remove).toHaveBeenCalledWith('book-id-1');
      });
  });

  it('DELETE /books/:id — если книга не найдена, возвращается сообщение (200)', async () => {
    mockBooksService.remove.mockResolvedValueOnce(null);

    return request(app.getHttpServer())
      .delete('/books/unknown-id')
      .expect(200)
      .expect((res) => {
        expect(res.body).toEqual({ message: 'Книга не найдена' });
      });
  });
});
