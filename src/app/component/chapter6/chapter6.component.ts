import { AfterContentChecked, AfterContentInit, AfterViewChecked, AfterViewInit, Component, DoCheck, OnChanges, OnDestroy, OnInit, QueryList, SimpleChanges, ViewChildren } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CodeBlockComponent } from '../common/code-block/code-block.component';
import { MokujiComponent } from '../common/mokuji/mokuji.component';
import { ChapterSectionService } from '../../service/common/chapter-section.service';
import { NgFor, NgIf } from '@angular/common';
import { Book } from '../../entity/book';
import { DetailBookComponent } from './detail-book/detail-book.component';
import { EditBookComponent } from './edit-book/edit-book.component';
import { Chapter6Child1Component } from "./chapter6-child1/chapter6-child1.component";
import { Chapter6Child2Component } from './chapter6-child2/chapter6-child2.component';
import { Chapter6Child3Component } from './chapter6-child3/chapter6-child3.component';
import { Chapter6Child4Component } from './chapter6-child4/chapter6-child4.component';
import { Chapter6Child4Child1Component } from './chapter6-child4/chapter6-child4-child1/chapter6-child4-child1.component';
import { SyntaxBlockComponent } from '../common/syntax-block/syntax-block.component';
import { OutputBlockComponent } from '../common/output-block/output-block.component';
import { SyntaxExplainComponent } from '../common/syntax-explain/syntax-explain.component';

@Component({
  selector: 'app-chapter6',
  standalone: true,
  imports: [FormsModule, SyntaxBlockComponent, SyntaxExplainComponent, CodeBlockComponent, OutputBlockComponent, MokujiComponent, NgFor, DetailBookComponent, EditBookComponent, Chapter6Child1Component, Chapter6Child2Component, Chapter6Child3Component, Chapter6Child4Component, Chapter6Child4Child1Component, NgIf],
  templateUrl: './chapter6.component.html',
  styleUrl: './chapter6.component.scss'
})
export class Chapter6Component implements OnChanges, OnInit, DoCheck, AfterContentInit, AfterContentChecked, AfterViewInit, AfterViewChecked, OnDestroy {
  constructor(public chapterService: ChapterSectionService) { 
    console.log('constructor');
  }

  selected: Book = {
    isbn: '',
    title: '',
    price: 0,
    publisher: '',
  };
  selected2: Book | null = null;

  books: Book[] = [
    {
      isbn: '978-4-7741-8411-1',
      title: '改訂新版JavaScript本格入門',
      price: 2980,
      publisher: '技術評論社',
    },
    {
      isbn: '978-4-7980-4853-6',
      title: 'はじめてのAndroidアプリ開発 第2版',
      price: 3200,
      publisher: '秀和システム',
    },
    {
      isbn: '978-4-7741-8030-4',
      title: '[改訂新版]Javaポケットリファレンス',
      price: 2680,
      publisher: '技術評論社',
    },
    {
      isbn: '978-4-7981-3547-2',
      title: '独習PHP 第3版',
      price: 3200,
      publisher: '遊泳社',
    },
    {
      isbn: '978-4-8222-9893-7',
      title: '基礎からしっかり学ぶC++の教科書',
      price: 2800,
      publisher: '日経BP社',
    },
  ];

  onclick(event: MouseEvent, book: Book) {
    event.preventDefault();
    this.selected = book;
  }
  onclick2(event: MouseEvent, book: Book) {
    event.preventDefault();
    this.selected2 = {
      isbn: book.isbn,
      title: book.title,
      price: book.price,
      publisher: book.publisher,
    }
  }
  onEdited(book: Book) {
    for (let item of this.books) {
      if (item.isbn === book.isbn) {
        item.title = book.title;
        item.price = book.price;
        item.publisher = book.publisher;
      }
    }
    this.selected2 = null;
  }

  show = true;
  current = new Date();
  @ViewChildren(Chapter6Child2Component) children!: QueryList<Chapter6Child2Component>;
  poems = ['', '', ''];
  

  // ライフサイクルメソッド
  onchange() {
    this.show = !this.show;
    this.current = new Date();
  }
  ngOnInit(): void {
    console.log('ngOnInit');
  }
  ngOnChanges(changes: SimpleChanges): void {
    console.log('ngOnChanges');
  }
  ngDoCheck(): void {
    console.log('ngDoCheck');
  }
  ngAfterContentInit(): void {
    console.log('ngAfterContentInit');
  }
  ngAfterContentChecked(): void {
    console.log('ngAfterContentChecked');
  }
  ngAfterViewInit(): void {
    console.log('ngAfterViewInit');
  }
  ngAfterViewChecked(): void {
    console.log('ngAfterViewChecked');
    this.children.forEach((item, index) => {
      if (this.poems[index] !== item.poem) {
        // ngAfterViewCheckedメソッドはビュー処理完了後に呼ばれるため、ビュー変更する場合は非同期処理を使用し、次の更新サイクルに回す
        setTimeout(() => {
          this.poems[index] = item.poem;
        }, 0);
      }
    });
  }
  ngOnDestroy(): void {
    console.log('ngOnDestroy');
  }
}
