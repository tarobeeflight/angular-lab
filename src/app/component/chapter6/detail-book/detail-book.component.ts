import { Component, Input } from '@angular/core';
import { Book } from '../../../entity/book';
import { NgIf, DecimalPipe } from '@angular/common';

@Component({
  selector: 'app-detail-book',
  standalone: true,
  imports: [NgIf, DecimalPipe],
  templateUrl: './detail-book.component.html',
  styleUrl: './detail-book.component.scss'
})
export class DetailBookComponent {
  @Input() item: Book = {
      isbn: '',
      title: '',
      price: 0,
      publisher: '',
  }; // 教科書では初期化なしで書いているが、現在はいりそう。
}
