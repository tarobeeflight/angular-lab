import { Component, OnInit } from '@angular/core';
import { ChapterSectionService } from '../../service/common/chapter-section.service';
import { Book } from '../../entity/book';
import { BookService } from './book.service';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { LayoutModule } from '../../module/layout/layout.module';

@Component({
  selector: 'app-chapter7',
  standalone: true,
  imports: [LayoutModule],
  templateUrl: './chapter7.component.html',
  styleUrl: './chapter7.component.scss'
})
export class Chapter7Component implements OnInit {
  books!: Book[];
  books2: Book[] = [];

  name = '';
  result = '';

  // httpサービスの導入：スタンドアロン方式ではapp.config.tsのprovidersで設定しておき、各クラスでは注入するだけ
  constructor(public chapterService: ChapterSectionService, private bookService: BookService, private http: HttpClient) { }

  ngOnInit(): void {
    this.books = this.bookService.getBooks();
  }

  onclickGet() {
    this.getAll();
  }

  getAll() {
    this.http.get<Book[]>('/api/books').subscribe(
      response => {
        console.log(response);
        this.books2 = response;
      }
    );
  }

  onclickPostByUrlendoded() {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    // const headers = new HttpHeaders({ 'Content-Type': 'application/x-www-form-urlencoded' });
    const newBook: Book = {
      isbn: '978-4-8222-9893-7',
      title: '基礎からしっかり学ぶC++の教科書',
      price: 2800,
      publisher: '日経BP社',
    }

    console.log('送信');

    // HTTP通信のリクエストヘッダーのContentType: x-www-form-urlencodingはForm要素がsubmitするときの形式
    this.http.post('/api/books', {
      isbn: '978-4-8222-9893-7',
      title: '基礎からしっかり学ぶC++の教科書',
      price: 2800,
      publisher: '日経BP社',
    }, { headers })
      // ;
    .subscribe(response => {
      console.log('subscribe start');
      this.getAll();

      console.log('subscribe end');
    });

    console.log('完了');
  }
}
