import { Test, TestingModule } from '@nestjs/testing';
import { NotFoundException } from '@nestjs/common';
import { BooksController } from './books.controller';
import { BooksService } from './books.service';

const testBook = {
  _id: 'book-id-1',
  title: 'Мастер и Маргарита',
  author: 'Булгаков',
  description: 'Роман',
  year: 1967,
};

describe('BooksController', () => {
  let controller: BooksController;

  const mockBooksService = {
    create: jest.fn(),
    findAll: jest.fn(),
    findOne: jest.fn(),
    update: jest.fn(),
    remove: jest.fn(),
  };

  beforeEach(async () => {
    jest.clearAllMocks();

    const module: TestingModule = await Test.createTestingModule({
      controllers: [BooksController],
      providers: [{ provide: BooksService, useValue: mockBooksService }],
    }).compile();

    controller = module.get<BooksController>(BooksController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('findOne() возвращает книгу по id', async () => {
    mockBooksService.findOne.mockResolvedValueOnce(testBook);

    const result = await controller.findOne('book-id-1');

    expect(result).toBe(testBook);
  });

  it('findOne() выбрасывает NotFoundException, если книга не найдена', async () => {
    mockBooksService.findOne.mockResolvedValueOnce(null);

    await expect(controller.findOne('unknown-id')).rejects.toThrow(
      new NotFoundException('Книга не найдена')
    );
  });

  it('update() возвращает обновлённую книгу', async () => {
    const updated = { ...testBook, title: 'Новое название' };
    mockBooksService.update.mockResolvedValueOnce(updated);

    const result = await controller.update('book-id-1', { title: 'Новое название' } as any);

    expect(result).toBe(updated);
  });

  it('update() выбрасывает NotFoundException, если книга не найдена', async () => {
    mockBooksService.update.mockResolvedValueOnce(null);

    await expect(
      controller.update('unknown-id', { title: 'Новое название' } as any)
    ).rejects.toThrow(new NotFoundException('Книга не найдена'));
  });

  it('remove() возвращает сообщение об удалении', async () => {
    mockBooksService.remove.mockResolvedValueOnce(testBook);

    const result = await controller.remove('book-id-1');

    expect(mockBooksService.remove).toHaveBeenCalledWith('book-id-1');
    expect(result).toEqual({ message: 'Книга удалена' });
  });

  it('remove() выбрасывает NotFoundException, если книга не найдена', async () => {
    mockBooksService.remove.mockResolvedValueOnce(null);

    await expect(controller.remove('unknown-id')).rejects.toThrow(
      new NotFoundException('Книга не найдена')
    );
  });
});
