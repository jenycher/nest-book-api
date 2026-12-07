import { Test, TestingModule } from '@nestjs/testing';
import { getModelToken } from '@nestjs/mongoose';
import { BooksService } from './books.service';
import { Book } from './schemas/book.schema';

const testBook = {
  title: 'Мастер и Маргарита',
  author: 'Булгаков',
  description: 'Роман',
  year: 1967,
  save: jest.fn(),
};

describe('BooksService', () => {
  let service: BooksService;

  const mockBookModel = jest.fn(() => testBook);

  beforeEach(async () => {
    Object.assign(mockBookModel, {
      find: jest.fn().mockReturnThis(),
      findById: jest.fn().mockReturnThis(),
      findByIdAndUpdate: jest.fn().mockReturnThis(),
      findByIdAndDelete: jest.fn().mockReturnThis(),
      exec: jest.fn(),
    });

    const module: TestingModule = await Test.createTestingModule({
      // Задание 2. Модель передаётся через секцию providers с токеном getModelToken
      providers: [
        BooksService,
        { provide: getModelToken(Book.name), useValue: mockBookModel },
      ],
    }).compile();

    service = module.get<BooksService>(BooksService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('создаёт книгу: передаёт DTO в модель и вызывает save()', async () => {
    const dto = { title: 'Мастер и Маргарита', author: 'Булгаков' };
    testBook.save.mockResolvedValueOnce(testBook);

    const result = await service.create(dto as any);

    // new BookModel(dto) — конструктор модели вызван с DTO
    expect(mockBookModel).toHaveBeenCalledWith(dto);
    expect(testBook.save).toHaveBeenCalled();
    expect(result).toBe(testBook);
  });

  it('findAll() возвращает массив книг', async () => {
    const books = [testBook];
    mockBookModel.exec.mockResolvedValueOnce(books);

    const found = await service.findAll();

    expect(mockBookModel.find).toHaveBeenCalledWith();
    expect(found).toEqual(books);
  });

  it('findOne() возвращает книгу по id', async () => {
    mockBookModel.exec.mockResolvedValueOnce(testBook);

    const found = await service.findOne('book-id-1');

    expect(mockBookModel.findById).toHaveBeenCalledWith('book-id-1');
    expect(found).toBe(testBook);
  });

  it('findOne() возвращает null, если книга не найдена', async () => {
    mockBookModel.exec.mockResolvedValueOnce(null);

    const found = await service.findOne('unknown-id');

    expect(found).toBeNull();
  });

  it('update() применяет DTO и возвращает обновлённую книгу', async () => {
    const dto = { title: 'Обновлённое название' };
    const updated = { ...testBook, title: 'Обновлённое название' };
    mockBookModel.exec.mockResolvedValueOnce(updated);

    const result = await service.update('book-id-1', dto as any);

    expect(mockBookModel.findByIdAndUpdate).toHaveBeenCalledWith('book-id-1', dto, {
      new: true,
    });
    expect(result.title).toBe('Обновлённое название');
  });

  it('update() возвращает null, если книга не найдена', async () => {
    mockBookModel.exec.mockResolvedValueOnce(null);

    const result = await service.update('unknown-id', { title: '...' } as any);

    expect(result).toBeNull();
  });

  it('remove() удаляет книгу и возвращает её', async () => {
    mockBookModel.exec.mockResolvedValueOnce(testBook);

    const result = await service.remove('book-id-1');

    expect(mockBookModel.findByIdAndDelete).toHaveBeenCalledWith('book-id-1');
    expect(result).toBe(testBook);
  });

  it('remove() возвращает null, если книга не найдена', async () => {
    mockBookModel.exec.mockResolvedValueOnce(null);

    const result = await service.remove('unknown-id');

    expect(mockBookModel.findByIdAndDelete).toHaveBeenCalledWith('unknown-id');
    expect(result).toBeNull();
  });
});
