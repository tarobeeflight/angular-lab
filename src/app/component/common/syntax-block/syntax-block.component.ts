import { Component, ContentChild, Input } from '@angular/core';
import { MessageService } from '../../../service/common/message.service';
import { NgIf } from '@angular/common';
import { SyntaxExplainComponent } from '../syntax-explain/syntax-explain.component';

@Component({
  selector: 'app-syntax-block',
  standalone: true,
  imports: [NgIf],
  templateUrl: './syntax-block.component.html',
  styleUrl: './syntax-block.component.scss'
})
export class SyntaxBlockComponent {
  @Input() messageId: string = '';
  @Input() title: string = '';
  @ContentChild(SyntaxExplainComponent) content: SyntaxExplainComponent | null = null;
  body: string = '';
  hasExplain = false;

  constructor(public messageService: MessageService) { }

  ngOnInit(): void {
    this.body = this.messageService.getMessage(this.messageId);
  }
}
