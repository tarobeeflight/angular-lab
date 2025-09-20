import { Component } from '@angular/core';
import { ChapterSectionService } from '../../service/common/chapter-section.service';
import { LayoutModule } from '../../module/layout/layout.module';

@Component({
  selector: 'app-chapter2',
  standalone: true,
  imports: [LayoutModule],
  templateUrl: './chapter2.component.html',
  styleUrl: './chapter2.component.scss'
})
export class Chapter2Component {
  constructor(public chapterService: ChapterSectionService) {}
}
