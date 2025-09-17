import { AfterContentChecked, Component, ContentChild } from '@angular/core';
import { Chapter6Child4Child1Component } from './chapter6-child4-child1/chapter6-child4-child1.component';

@Component({
  selector: 'app-chapter6-child4',
  standalone: true,
  imports: [Chapter6Child4Child1Component],
  templateUrl: './chapter6-child4.component.html',
  styleUrl: './chapter6-child4.component.scss'
})
export class Chapter6Child4Component implements AfterContentChecked {
  @ContentChild(Chapter6Child4Child1Component) child!: Chapter6Child4Child1Component;
  poem = '';

  ngAfterContentChecked(): void {
    if (this.poem !== this.child.poem) {
      this.poem = this.child.poem;
    }
  }
}
