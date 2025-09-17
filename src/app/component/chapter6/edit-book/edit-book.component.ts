import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Book } from '../../../entity/book';
import { FormsModule } from '@angular/forms';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-edit-book',
  standalone: true,
  imports: [FormsModule, NgIf],
  templateUrl: './edit-book.component.html',
  styleUrl: './edit-book.component.scss'
})
export class EditBookComponent {
  @Input() item: Book | null = null;
  @Output() edited = new EventEmitter<Book>();

  onSubmit() {
    if (this.item) {
      this.edited.emit(this.item);
    }
  }
}
