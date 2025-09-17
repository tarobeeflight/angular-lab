import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CodeBlockComponent } from '../common/code-block/code-block.component';
import { MokujiComponent } from '../common/mokuji/mokuji.component';
import { ChapterSectionService } from '../../service/common/chapter-section.service';

@Component({
  selector: 'app-chapter1',
  standalone: true,
  imports: [FormsModule, CodeBlockComponent, MokujiComponent],
  templateUrl: './chapter1.component.html',
  styleUrl: './chapter1.component.scss'
})
export class Chapter1Component {
  constructor(public chapterService: ChapterSectionService) {}
}
