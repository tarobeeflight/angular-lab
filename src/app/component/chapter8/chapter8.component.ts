import { Component } from '@angular/core';
import { ChapterSectionService } from '../../service/common/chapter-section.service';
import { LayoutModule } from '../../module/layout/layout.module';

@Component({
  selector: 'app-chapter8',
  standalone: true,
  imports: [LayoutModule],
  templateUrl: './chapter8.component.html',
  styleUrl: './chapter8.component.scss'
})
export class Chapter8Component {
  constructor(public chapterService: ChapterSectionService) {}
}
