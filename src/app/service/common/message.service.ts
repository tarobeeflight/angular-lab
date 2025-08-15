import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class MessageService {

  constructor() { }

  private messages: { [key: string]: string } = {
    //-----------------------------------//
    //               第３章               //
    //-----------------------------------//
    // 構文
    'chapter3_syntax1': `{{変数}}`,
    'chapter3_syntax2': `[プロパティ名]="変数"`,
    'chapter3_syntax3': `bind-プロパティ名="変数"`,
    'chapter3_syntax4': `プロパティ名="{{変数}}"`,
    // コード
    'chapter3_code1': `dataの値は{{data}}です。`,
    'chapter3_code2': `data = 'データ';`,
    'chapter3_code3': `<input type="checkbox" checked="checked" id="myCheckbox">`,
    'chapter3_code4': `<div [class]="redClass">構文１</div>`,
    'chapter3_code5': `<div bind-class="redClass">構文２</div>`,
    'chapter3_code6': `<div class="{{redClass}}">構文３</div>`,
    'chapter3_code7': `<div>{{html}}</div>`,
    'chapter3_code8': 
`html = "<script>window.alert("ようこそ");</script>
<div style="font-size:20px;"><p>プロジェクト</p></div>
<a href="http://www.wings.msn.to/">Web</a>
<button>同意する</button>
<input type="button" onclick="alert('OK')" value="クリック" />";`,
    'chapter3_code9': `<div [innerHTML]="html"></div>`,
    'chapter3_code10': 
`html = "<script>window.alert("ようこそ");</script>
<div style="font-size:20px;"><p>プロジェクト</p></div>
<a href="http://www.wings.msn.to/">Web</a>
<button>同意する</button>
<input type="button" onclick="alert('OK')" value="クリック" />";`,
    'chapter3_code11': `<div [innerHTML]="safeHtml"></div>`,
    'chapter3_code12': 
`html = "<script>window.alert("ようこそ");</script>
<div style="font-size:20px;"><p>プロジェクト</p></div>
<a href="http://www.wings.msn.to/">Web</a>
<button>同意する</button>
<input type="button" onclick="alert('OK')" value="クリック" />";

safeHtml: SafeHtml;
constructor(private sanitizer: DomSanitizer) { 
  this.safeHtml = sanitizer.bypassSecurityTrustHtml(this.html);
}`,
    'chapter3_code13': `<div><iframe [src]="safeUrl" frameborder="0"></iframe></div>`,
    'chapter3_code14': 
`url = "http://www.wings.msn.to/";
safeUrl: SafeResourceUrl;
constructor(private sanitizer: DomSanitizer) {
  this.safeUrl = sanitizer.bypassSecurityTrustResourceUrl(this.url);
}`,
    'chapter3_code15': `a`,
    'chapter3_code16': `a`,
    'chapter3_code17': `a`,
    // 出力
    'chapter3_output1': `<div>[[0]]</div>`,
    'chapter3_output2': `<div [class]="redClass">構文１</div>`,
    'chapter3_output3': ``,
    'chapter3_output4': ``,

  }

  getMessage(messageId: string, ...params: string[]): string {
    if (this.messages[messageId]) {
      let message = this.messages[messageId];
      for (let i = 0; i < params.length; i++) {
        message = message.replace(`[[${i}]]`, params[i]);
      }

      return message;
    }

    throw new Error(`自作エラー：メッセージが存在しません。messageId = ${messageId}`);
  }
}
