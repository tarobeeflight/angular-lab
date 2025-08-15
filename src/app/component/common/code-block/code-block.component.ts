import { Component, Input, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MessageService } from '../../../service/common/message.service';

@Component({
  selector: 'app-code-block',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './code-block.component.html',
  styleUrls: ['./code-block.component.scss']
})
export class CodeBlockComponent implements OnInit {
  @Input() messageId: string = '';
  @Input() filename: string = '';
  @Input() language: string = '';
  message: string = '';

  constructor(public messageService: MessageService) {}

  ngOnInit(): void {
    this.message = this.messageService.getMessage(this.messageId);
  }

  onCopy(): void {
    navigator.clipboard.writeText(this.message).then(() => {
      
    }).catch(err => {
      console.error('コピーに失敗しました: ', err);
    });
  }
}