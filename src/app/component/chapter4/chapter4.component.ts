import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CodeBlockComponent } from '../common/code-block/code-block.component';
import { MokujiComponent } from '../common/mokuji/mokuji.component';
import { ChapterSectionService } from '../../service/common/chapter-section.service';
import { CurrencyPipe, DatePipe, DecimalPipe, I18nPluralPipe, I18nSelectPipe, JsonPipe, LowerCasePipe, PercentPipe, SlicePipe, TitleCasePipe, UpperCasePipe, NgIf, NgSwitch, NgSwitchCase, NgSwitchDefault, CommonModule } from '@angular/common';
import { SyntaxBlockComponent } from '../common/syntax-block/syntax-block.component';
import { SyntaxExplainComponent } from '../common/syntax-explain/syntax-explain.component';
import { OutputBlockComponent } from '../common/output-block/output-block.component';

@Component({
  selector: 'app-chapter4',
  standalone: true,
  imports: [FormsModule, SyntaxBlockComponent, SyntaxExplainComponent, OutputBlockComponent, CodeBlockComponent, MokujiComponent, SlicePipe, LowerCasePipe, UpperCasePipe, TitleCasePipe, JsonPipe, DecimalPipe, CurrencyPipe, PercentPipe, DatePipe, I18nPluralPipe, I18nSelectPipe, NgIf, NgSwitch, NgSwitchCase, NgSwitchDefault, CommonModule],
  templateUrl: './chapter4.component.html',
  styleUrl: './chapter4.component.scss',
})
export class Chapter4Component {
  constructor(public chapterService: ChapterSectionService) { }

  // パイプ
  str = 'programing';
  title = 'WINGS project';
  obj = {
    name: 'しょうたろう',
    gender: undefined,
    birth: new Date(1998, 5, 24),
    age: 27,
    family: ['駿介', 'あつひろ'],
    work: function () { },
    other: {
      favorite: 'ビリヤード',
      memo: 'テレビっ子',
    },
  };
  str2 = 'いろはにほへと';
  ary = ['い', 'ろ', 'は', 'に', 'ほ', 'へ', 'と'];
  price = 3500.1256;
  num = 0.123456;
  current = new Date();
  messages = {
    '=0': 'ゼロ',
    '=1': 'ワン',
    '=2': 'トゥー',
    'other': '#だよ',
  };
  members = [
    { name: '佐藤リオ', sex: 'female' },
    { name: '田中悟', sex: 'male' },
    { name: '矢田瑞樹', sex: 'unknown' },
  ];
  sexMessages = {
    'male': '彼',
    'female': '彼女',
    'other': '彼／彼女',
  };

  // ディレクティブ
  show = false;
  season = "";
  data = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];
  bookId = 1;
  books: book[] = [
    { isbn: '978-4-7741-8411-1', title: '改訂新版JavaScript本格入門' },
    { isbn: '978-4-7980-4853-6', title: 'はじめてのAndroidアプリ開発 第2版' },
    { isbn: '978-4-7741-8030-4', title: '[改訂新版]Javaポケットリファレンス' },
  ];
  onAddClick() {
    this.books.push({ isbn: '978-4-7741-8030-' + this.bookId, title: "本" + this.bookId });
    this.bookId++;
  }
  onUpdateClick() {
    this.books = [
      { isbn: '978-4-7741-8411-1', title: '改訂新版JavaScript本格入門' },
      { isbn: '978-4-7980-4853-6', title: 'はじめてのAndroidアプリ開発 第2版' },
      { isbn: '978-4-7741-8030-4', title: '[改訂新版]Javaポケットリファレンス' },
      { isbn: '978-4-7981-3547-2', title: '独習PHP 第3版' },
    ];
    this.bookId = 1;
  }
  trackFn(index: number, book: book) {
    return book.isbn;
  }

  back = false;
  fore = false;
  space = false;
  bold = false;
  get styles() {
    return {
      backgroundColor: this.back ? '#f00' : '',
      color: this.fore ? '#fff' : '#000',
      'font-weight': this.bold ? 'bold' : 'normal',
      margin: this.space ? '15px' : '0',
      'padding.px': this.space ? 15 : 0,
    }
  }
  classes = {
    back: this.back ? 'back' : '',
    fore: this.fore ? 'fore' : '', 
    space: this.space ? 'space' : '',
  }
  temp = 0;
  books2 = [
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
  ]
}

type book = {
  isbn: string;
  title: string;
}