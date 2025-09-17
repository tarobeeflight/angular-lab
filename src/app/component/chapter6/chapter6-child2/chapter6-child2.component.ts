import { Component, Input } from '@angular/core';
import { FormsModule } from "@angular/forms";

@Component({
  selector: 'app-chapter6-child2',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './chapter6-child2.component.html',
  styleUrl: './chapter6-child2.component.scss'
})
export class Chapter6Child2Component {
  @Input() index: number = 0;
  poem: string = '';
}
