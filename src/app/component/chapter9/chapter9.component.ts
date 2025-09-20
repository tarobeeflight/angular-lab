import { Component } from '@angular/core';
import { ChapterSectionService } from '../../service/common/chapter-section.service';
import { LayoutModule } from '../../module/layout/layout.module';

@Component({
  selector: 'app-chapter9',
  standalone: true,
  imports: [LayoutModule],
  templateUrl: './chapter9.component.html',
  styleUrl: './chapter9.component.scss'
})
export class Chapter9Component {
  constructor(public chapterService: ChapterSectionService) {}
}
