import { Component, Input, OnInit } from '@angular/core';
import { ChapterSectionService } from '../../../service/common/chapter-section.service';
import { CommonModule } from '@angular/common';
import { ChapterSection } from '../../../entity/chapter-section';

@Component({
  selector: 'app-mokuji',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './mokuji.component.html',
  styleUrl: './mokuji.component.scss'
})
export class MokujiComponent implements OnInit {
  @Input() chapter: number = 0;
  sectionList: ChapterSection[] = [];

  constructor(public chapterService: ChapterSectionService) {}

  ngOnInit() {
    this.sectionList = this.chapterService.getSectionListInChapter(this.chapter);
  }
}
