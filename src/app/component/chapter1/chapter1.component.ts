import { Component } from '@angular/core';
import { ChapterSectionService } from '../../service/common/chapter-section.service';
import { LayoutModule } from '../../module/layout/layout.module';

@Component({
  selector: 'app-chapter1',
  standalone: true,
  imports: [LayoutModule],
  templateUrl: './chapter1.component.html',
  styleUrl: './chapter1.component.scss'
})
export class Chapter1Component {
  constructor(public chapterService: ChapterSectionService) {}
}
