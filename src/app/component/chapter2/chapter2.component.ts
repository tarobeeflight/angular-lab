import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CodeBlockComponent } from '../common/code-block/code-block.component';
import { MokujiComponent } from '../common/mokuji/mokuji.component';
import { ChapterSectionService } from '../../service/common/chapter-section.service';

@Component({
  selector: 'app-chapter2',
  standalone: true,
  imports: [FormsModule, CodeBlockComponent, MokujiComponent],
  templateUrl: './chapter2.component.html',
  styleUrl: './chapter2.component.scss'
})
export class Chapter2Component {
  constructor(public chapterService: ChapterSectionService) {}
}
