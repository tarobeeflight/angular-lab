import { Component, OnInit } from '@angular/core';
import { ChapterSectionService } from '../../service/common/chapter-section.service';
import { Book } from '../../entity/book';
import { BookService } from './book.service';
import { HttpClient } from '@angular/common/http';
import { LayoutModule } from '../../module/layout/layout.module';

@Component({
  selector: 'app-chapter7',
  standalone: true,
  imports: [LayoutModule],
  templateUrl: './chapter7.component.html',
  styleUrl: './chapter7.component.scss'
})
export class Chapter7Component {
// export class Chapter7Component implements OnInit {
  books: Book[] = [];

  name = '';
  result = '';

  // スタンドアロン方式では、app.config.tsのprovidersで設定しておき、各クラスでは注入するだけ
  constructor(public chapterService: ChapterSectionService, private bookService: BookService, private http: HttpClient) { }

  // ngOnInit(): void {
  //   this.books = this.bookService.getBooks();
  // }

  onclick() {
    this.getAll();
    // this.http.get('app/http.php', {
    //   params: { name: this.name }
    // }).subscribe(
    //   responce => {
    //     this.result = responce.toString();
    //   },
    //   error => {
    //     this.result = `通信失敗：${error.statusText}`;
    //   }
    // )
  }

  getAll() {
    this.http.get<Book[]>('/api/books').subscribe(
      response => {
        console.log(response);
        this.books = response;
      }
    );
  }
}
