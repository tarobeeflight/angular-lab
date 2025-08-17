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
    'chapter3_syntax5': `[attr.属性名]="変数"`,
    'chapter3_syntax6': `[class.クラス名]="真偽値"`,
    'chapter3_syntax7': `[style.スタイルプロパティ名]="変数"`,
    'chapter3_syntax8': `<フォーム要素タグ name="要素名" [(ngModel)]="変数名" />`,
    'chapter3_syntax': `a`,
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
    'chapter3_code15': `len = 3;`,
    'chapter3_code16': `<table class="conbined-table">
    <tr>
        <td [attr.rowspan]="len">結合</td>
        <td>1</td>
    </tr>
    <tr>
        <td>2</td>
    </tr>
    <tr>
        <td>3</td>
    </tr>
</table>`,
    'chapter3_code17': `clazz = 'fore';`,
    'chapter3_code18': `<div class="line back" [class]="clazz">プロパティバインディング</div>`,
    'chapter3_code19': `.line {
    border: solid 1px #f00;
}
.back {
    background-color: #0ff;
}
.fore {
    color: Red;
}`,
    'chapter3_code20': `flag = true;`,
    'chapter3_code21': `<div class="line back" [class.fore]="flag">クラスバインディング</div>`,
    'chapter3_code22': `bcolor = "#0ff";`,
    'chapter3_code23': `<div [style.background-color]="bcolor">スタイルバインディング</div>`,
    'chapter3_code24': `myName = "初期値";`,
    'chapter3_code25': `<input type="text" [(ngModel)]="myName" />
<div>こんにちは、{{myName}}さん！</div>`,
    'chapter3_code26': `a`,
    'chapter3_code27': `a`,

    //-----------------------------------//
    //               第４章               //
    //-----------------------------------//
    // 構文
    'chapter4_syntax1': `{{data | pipe [:param1 :param2...]}}`,
    'chapter4_syntax2': `{{data | slice :start [:end]}}`,
    'chapter4_syntax3': `{{data | number [:'minInt.minFrac-maxFrac']}}`,
    'chapter4_syntax4': `{{data | currency [:code [:symbol [:'minInt.minFrac-maxFrac']]]}}`,
    'chapter4_syntax5': `{{data | percent [:'minInt.minFrac-maxFrac']}}`,
    'chapter4_syntax6': `{{data | date [:format]}}`,
    'chapter4_syntax7': `{{data | i18nPlural :map}}`,
    'chapter4_syntax8': `{{data | i18nSelect :map}}`,
    'chapter4_syntax9': `<element *ngIf="condition">
    ...conntents...
    </element>`,
    'chapter4_syntax10': `<parent [ngSwitch]="exp"
    <child *ngSwitchCase="value1">...</child>
    <child *ngSwitchCase="value2">...</child>
    <child *ngSwitchDefault>...</child>
    </parent>`,
    'chapter4_syntax11': `<element *ngFor="let tmp of list[; index as i; first as f; last as l; odd as o; enen as even;]>
    ...
    </element>`,
    'chapter4_syntax12': `<element [ngStyle]="objStyle">...</element>`,
    'chapter4_syntax13': `<element [ngClass]="clazz">...</element>`,
    'chapter4_syntax14': `<element [ngPlural]="exp">
  <ng-template ngPluralCase="num">message</ng-template>
  ...
</element>`,
    'chapter4_syntax15': `<ng-template #テンプレート名 let-変数名="変数名">`,
    'chapter4_syntax16': `<ng-container *ngTemplateOutlet="テンプレート名; context: テンプレート引数"></ng-container>`,
    'chapter4_syntax': `a`,
    // コード
    'chapter4_code1': `import { SlicePipe, UpperCasePipe } from '@angular/common';
imports: [SlicePipe, UpperCasePipe]
str = 'programing'
`,
    'chapter4_code2': `{{str | slice :3 :5}}`,
    'chapter4_code3': `{{str | slice :3 :5 | uppercase}}`,
    'chapter4_code4': `title = 'WINGS project';`,
    'chapter4_code5': `{{title}}<br>
{{title | uppercase}}<br>
{{title | lowercase}}<br>
{{title | titlecase}}<br>`,
    'chapter4_code6': `obj = {
  name: 'しょうたろう',
  gender: undefined,
  birth: new Date(1998, 5, 24),
  age: 27,
  family: ['駿介', 'あつひろ'],
  work: function () { },
  other: {
    favorite: 'ビリヤード',
    memo: 'テレビっ子',
  },
};`,
    'chapter4_code7': `{{obj}}<br><br>
{{obj | json}}<br><br>
<pre>{{obj | json}}</pre><br>`,
    'chapter4_code8': `str2 = 'いろはにほへと';`,
    'chapter4_code9': `{{str2}}<br>
{{str2 | slice :3}}<br>
{{str2 | slice :3 :5}}<br>
{{str2 | slice :7}}<br>
{{str2 | slice :-3}}<br>
{{str2 | slice :-3 : -2}}<br>
{{str2 | slice :-10 : -2}}<br>`,
    'chapter4_code10': `ary = ['い', 'ろ', 'は', 'に', 'ほ', 'へ', 'と'];`,
    'chapter4_code11': `{{ary}}<br>
{{ary | slice :3}}<br>
{{ary | slice :3 :5}}<br>
{{ary | slice :7}}<br>
{{ary | slice :-3}}<br>
{{ary | slice :-3 : -2}}<br>
{{ary | slice :-10 : -2}}<br>`,
    'chapter4_code12': `price = 3500.1256;`,
    'chapter4_code13': `{{price}}<br>
    {{price | number}}<br>
    {{price | number :'5.0-2'}}<br>
    {{price | number :'1.0-0'}}<br>`,
    'chapter4_code14': 
    `{{price | currency}}<br>
    {{price | currency :'JPY' :true}}<br>
    {{price | currency :'EUR' :true}}<br>
    {{price | currency :'JPY' :true :'1.0-1'}}<br>`,
    'chapter4_code15': `num = 0.123456;`,
    'chapter4_code16': `{{num | percent}}<br>
    {{num | percent :'1.0-1'}}<br>`,
    'chapter4_code17': `current = new Date();`,
    'chapter4_code18': `{{current}}<br>
    {{current | date}}<br>
    {{current | date :'medium'}}<br>
    {{current | date :'y MM dd (EEE)'}}<br>`,
    'chapter4_code19': `messages = {
  '=0': 'ゼロ',
  '=1': 'ワン',
  '=2': 'トゥー',
  'other': '#だよ',
}`,
    'chapter4_code20': `{{0 | i18nPlural: messages}}<br>
    {{1 | i18nPlural: messages}}<br>
    {{2 | i18nPlural: messages}}<br>
    {{3 | i18nPlural: messages}}<br>`,
    'chapter4_code21': `members = [
  { name: '佐藤リオ', sex: 'female' },
  { name: '田中悟', sex: 'male' },
  { name: '矢田瑞樹', sex: 'unknown' },
];
sexMessages = {
  'male': '彼',
  'female': '彼女',
  'other': '彼／彼女',
};`,
    'chapter4_code22': `{{members[0].sex | i18nSelect: sexMessages}}は{{members[0].name}}です。<br>
    {{members[1].sex | i18nSelect: sexMessages}}は{{members[1].name}}です。<br>
    {{members[2].sex | i18nSelect: sexMessages}}は{{members[2].name}}です。<br>`,
    'chapter4_code23': `show = false;`,
    'chapter4_code24': `<form>
    <label for="show">表示／非表示</label>
    <input id="show" name="show" type="checkbox" [(ngModel)]="show" /> 
    </form>
    <div *ngIf="show; else elseContent">
    <p>変数showの値により表示／非表示が切り替わるエリア</p>
    </div>
    <ng-template #elseContent>
    <h3 style="color:red">非表示中です。ng-templateの使い方は後述。then句は省略。</h3>
    </ng-template>`,
    'chapter4_code25': `season = "";`,
    'chapter4_code26': `<form>
    <select name="season" [(ngModel)]="season">
    <option value="">四季を選択</option>
    <option value="spring">春</option>
    <option value="summer">夏</option>
    <option value="autumn">秋</option>
    <option value="winter">冬</option>
    </select>
    </form>
    <div [ngSwitch]="season">
    <span *ngSwitchCase="'spring'">春はあけぼの...</span>
    <span *ngSwitchCase="'summer'">夏は夜...</span>
    <span *ngSwitchCase="'autumn'">秋は夕暮れ...</span>
    <span *ngSwitchCase="'winter'">冬はつとめて...</span>
    <span *ngSwitchDefault>選択してください</span>
    </div>`,
    'chapter4_code27': `data = [ '子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];`,
    'chapter4_code28': `<table>
    <tr>
        <th>値</th><th>index</th><th>first</th><th>last</th><th>odd</th><th>even</th>
    </tr>
    <tr *ngFor="let obj of data; index as i; first as f; last as l; odd as o; even as e;">
        <td>{{obj}}</td><td>{{i}}</td><td>{{f ? '○' : '-'}}</td><td>{{l ? '○' : '-'}}</td>
        <td>{{o ? '○' : '-'}}</td><td>{{e ? '○' : '-'}}</td>
    </tr>
</table>`,
    'chapter4_code29': `<table class="table">
    <tr>
        <th>値</th>
    </tr>
    <ng-container *ngFor="let obj of data;">
        <tr>
            <td>{{obj}}</td>
        </tr>
    </ng-container>
</table>`,
    'chapter4_code30': `bookId = 1;
books = [
  { isbn: '978-4-7741-8411-1', title: '改訂新版JavaScript本格入門' },
  { isbn: '978-4-7980-4853-6', title: 'はじめてのAndroidアプリ開発 第2版' },
  { isbn: '978-4-7741-8030-4', title: '[改訂新版]Javaポケットリファレンス'},
];
onAddClick() {
  this.books.push({ isbn: '978-4-7741-8030-' + this.bookId, title: "本" + this.bookId });
  this.bookId++;
}
onUpdateClick() {
  this.books = [
    { isbn: '978-4-7741-8411-1', title: '改訂新版JavaScript本格入門' },
    { isbn: '978-4-7980-4853-6', title: 'はじめてのAndroidアプリ開発 第2版' },
    { isbn: '978-4-7741-8030-4', title: '[改訂新版]Javaポケットリファレンス'},
    { isbn: '978-4-7981-3547-2', title: '独習PHP 第3版'},
  ];
  this.bookId = 1;
}`,
    'chapter4_code31': `<ul>
    <li *ngFor="let b of books">{{b.title}} ({{b.isbn}})</li>
</ul>
<button (click)="onAddClick()" style="margin-right: 2rem;">追加</button>
<button (click)="onUpdateClick()">更新</button>`,
    'chapter4_code32': `trackFn(index: number, book: book) {
  return book.isbn;
}
  
type book = {
  isbn: string;
  title: string;
}`,
    'chapter4_code33': `<ul>
    <li *ngFor="let b of books; trackBy: trackFn">{{b.title}} ({{b.isbn}})</li>
</ul>
<button (click)="onAddClick()" style="margin-right: 2rem;">追加</button>
<button (click)="onUpdateClick()">更新</button>`,
    'chapter4_code34': `back = false;
fore = false;
space = false;
bold = false;
get styles() {
  return {
    backgroundColor: this.back ? '#f00' : '',
    color: this.fore ? '#fff' : '#000',
    'font-weight': this.bold ? 'bold' : 'normal',
    margin: this.space ? '15px' : '0',
    'padding.px': this.space ? 15 : 0,
  }
}`,
    'chapter4_code35': `<button (click)="back=!back">背景色</button>
<button (click)="fore=!fore">文字色</button>
<button (click)="space=!space">余白</button>
<button (click)="bold=!bold">太字</button>
<div [ngStyle]="styles">
    <p>ngStyleディレクティブ</p>
</div>`,
    'chapter4_code36': `<div [ngPlural]="0">
    <ng-template ngPluralCase="=0">ゼロ</ng-template>
    <ng-template ngPluralCase="=1">ワン</ng-template>
    <ng-template ngPluralCase="other">オーバー</ng-template>
</div>
<div [ngPlural]="1">
    <ng-template ngPluralCase="=0">ゼロ</ng-template>
    <ng-template ngPluralCase="=1">ワン</ng-template>
    <ng-template ngPluralCase="other">オーバー</ng-template>
</div>
<div [ngPlural]="2">
    <ng-template ngPluralCase="=0">ゼロ</ng-template>
    <ng-template ngPluralCase="=1">ワン</ng-template>
    <ng-template ngPluralCase="other">オーバー</ng-template>
</div>`,
    'chapter4_code37': `temp = 0;
books2 = [
    {
      isbn: '978-4-7741-8411-1',
      title: '改訂新版JavaScript本格入門',
      price: 2980,
      publisher: '技術評論社',
    },
    {
      isbn: '978-4-7980-4853-6',
      title: 'はじめてのAndroidアプリ開発 第2版',
      price: 3200,
      publisher: '秀和システム',
    },
    {
      isbn: '978-4-7741-8030-4',
      title: '[改訂新版]Javaポケットリファレンス',
      price: 2680,
      publisher: '技術評論社',
    },
    {
      isbn: '978-4-7981-3547-2',
      title: '独習PHP 第3版',
      price: 3200,
      publisher: '遊泳社',
    },
    {
      isbn: '978-4-8222-9893-7',
      title: '基礎からしっかり学ぶC++の教科書',
      price: 2800,
      publisher: '日経BP社',
    },
]`,
    'chapter4_code38': `<!-- テンプレート定義 -->
<ng-template #myTemp let-isbn="isbn" let-title="title" let-price="price" let-publisher="publisher">
    <div>
        <img src="http://www.wings.msn.to/books/{{isbn}}/{{isbn}}.jpg" alt="画像">
        <ul>
            <li>{{title}}</li>
            <li>{{publisher}}発行</li>
            <li>定価 {{price}}円</li>
        </ul>
    </div>
</ng-template>
<!-- フォーム -->
<select name="temp" [(ngModel)]="temp">
    <option *ngFor="let b of books2; let i = index" [value]="i">{{b.title}}</option>
</select>
<!-- テンプレート呼び出し -->
  <ng-container *ngTemplateOutlet="myTemp; context: books2[temp]"></ng-container>`,
    'chapter4_code': `a`,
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
