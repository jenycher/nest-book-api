import { Injectable } from '@nestjs/common';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';

export interface Book {
  id: number;
  title: string;
  author: string;
  description?: string;
  year?: number;
}

@Injectable()
export class BooksService {
  private books: Book[] = [];
  private currentId = 1;

  create(createBookDto: CreateBookDto): Book {
    const newBook: Book = {
      id: this.currentId++,
      title: createBookDto.title,
      author: createBookDto.author,
      description: createBookDto.description,
      year: createBookDto.year,
    };
    this.books.push(newBook);
    return newBook;
  }

  findAll(): Book[] {
    return this.books;
  }

  findOne(id: number): Book | null {
    const book = this.books.find(book => book.id === id);
    return book || null;
  }

  update(id: number, updateBookDto: UpdateBookDto): Book | null {
    const index = this.books.findIndex(book => book.id === id);
    if (index === -1) {
      return null;
    }
    
    const updatedBook = {
      ...this.books[index],
      ...updateBookDto,
    };
    this.books[index] = updatedBook;
    return updatedBook;
  }

  remove(id: number): boolean {
    const index = this.books.findIndex(book => book.id === id);
    if (index === -1) {
      return false;
    }
    this.books.splice(index, 1);
    return true;
  }
}