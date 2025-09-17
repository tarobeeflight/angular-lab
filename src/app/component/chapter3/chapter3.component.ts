import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DomSanitizer, SafeHtml, SafeResourceUrl } from '@angular/platform-browser';
import { CodeBlockComponent } from '../common/code-block/code-block.component';
import { MessageService } from '../../service/common/message.service';
import { MokujiComponent } from '../common/mokuji/mokuji.component';
import { ChapterSectionService } from '../../service/common/chapter-section.service';
import { SyntaxBlockComponent } from '../common/syntax-block/syntax-block.component';
import { SyntaxExplainComponent } from '../common/syntax-explain/syntax-explain.component';
import { OutputBlockComponent } from '../common/output-block/output-block.component';

@Component({
  selector: 'app-chapter3',
  standalone: true,
  // 双方向バインディングのためにFormsModuleをインポート
  // スタンドアロン構成のためモジュールは存在しないので各コンポーネントに直接インポート
  imports: [FormsModule, MokujiComponent, SyntaxBlockComponent, SyntaxExplainComponent, OutputBlockComponent, CodeBlockComponent],
  templateUrl: './chapter3.component.html',
  styleUrl: './chapter3.component.scss'
})
export class Chapter3Component {
  
  data = "データ";
  member: { name: string } | null = null;
  redClass = 'red';
  redFlag = true;
  blueClass = 'blue';
  greenClass = 'green';
  bcolor = "#0ff";
  len = 3;
  clazz = 'fore';
  flag = true;
  url = "http://www.wings.msn.to/";
  safeUrl: SafeResourceUrl;
  html = `<script>window.alert("ようこそ");</script>
    <div style="font-size:20px;">
      <p>プロジェクト</p>
    </div>
    <a href="http://www.wings.msn.to/">Web</a>
    <button>同意する</button>
    <input type="button" onclick="alert('OK')" value="クリック" />`;
  safeHtml: SafeHtml;
  msg = "";
  myName = "初期値";
  
  eventObject: EventObjectLike = {
    type: '',
    target: null,
    key: '',
    code: '',
    timeStamp: 0,
    altKey: false,
    ctrlKey: true,
    shiftKey: true,
    // 座標は割愛
  }

  constructor(private sanitizer: DomSanitizer, public messageService: MessageService, public chapterService: ChapterSectionService) {
    this.safeHtml = sanitizer.bypassSecurityTrustHtml(this.html);
    this.safeUrl = sanitizer.bypassSecurityTrustResourceUrl(this.url);
  }

  onclick(e: MouseEvent) {
    window.alert("クリック");
    
  }
  onDblClick(e: MouseEvent) {
    window.alert("ダブルクリック");
  }
  onMouseDown(e: MouseEvent) {
    window.alert("マウスダウン");
  }
  onMouseUp(e: MouseEvent) {
    window.alert("マウスアップ");
  }
  // onMouseEnter(e: ) {
  //   window.alert("マウスエンター");
  // }
  // onMouseMove(e: ) {
  //   window.alert("マウスムーブ");
  // }
  // onMouseLeave(e: ) {
  //   window.alert("マウスリーブ");
  // }
  // onFocus(e: ) {
  //   window.alert("フォーカス");
  // }
  // onBlur(e: ) {
  //   window.alert("ブルアー");
  // }
  // onKeyDown(e: ) {
  //   window.alert("キーダウン");
  // }
  // onKeyPress(e: ) {
  //   window.alert("キープレス");
  // }
  // onKeyUp(e: ) {
  //   window.alert("キーアップ");
  // }
  // onInput(e: ) {
  //   window.alert("インプット");
  // }
  // onSelect(e: ) {
  //   window.alert("セレクト");
  // }
  // onReset(e: ) {
  //   window.alert("リセット");
  // }
  // onSubmit(e: ) {
  //   window.alert("サブミット");
  // }
  onClickForEventObject(event: MouseEvent) {
    this.eventObject.type = event.type;
    this.eventObject.target = event.target;
    // this.eventObject.which = event.witch;
    this.eventObject.timeStamp = event.timeStamp;
    this.eventObject.altKey = event.altKey;
    this.eventObject.ctrlKey = event.ctrlKey;
    this.eventObject.shiftKey = event.shiftKey;

    event.target
  }
  onKeyPressForEventObject(event: KeyboardEvent) {
    // witchは非推奨になり、keyやcodeを使用する
    // 具体的な返り値などは都度調べる
    this.eventObject.key = event.key;
    this.eventObject.code = event.code;

    if (!(event.key >= '0' && event.key <= '9')) {
      event.preventDefault();
    }
  }
  onClickInner() {
    window.alert('innerをクリック');
  }
  onClickOuter() {
    window.alert('outerをクリック');
  }
  onClickInnerStopPropagation(event: MouseEvent) {
    window.alert('innerをクリック');
    event.stopPropagation();
  }

  onInputForTempleteSanshoHensu(input: string) {
    this.msg += `<li>${input}</li>`;
  }
}

type EventObjectLike = {
    type: string,
    target: EventTarget | null,
    key: string,
    code: string,
    timeStamp: number,
    altKey: boolean,
    ctrlKey: boolean,
    shiftKey: boolean,
  }