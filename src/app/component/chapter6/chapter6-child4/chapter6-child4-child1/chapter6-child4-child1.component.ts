import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-chapter6-child4-child1',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './chapter6-child4-child1.component.html',
  styleUrl: './chapter6-child4-child1.component.scss'
})
export class Chapter6Child4Child1Component {
  poem: string = '';
}
