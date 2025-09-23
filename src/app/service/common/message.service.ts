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

    //-----------------------------------//
    //               第５章               //
    //-----------------------------------//
    // 構文
    'chapter5_syntax1': `入力要素のテンプレート参照名.errors?.['検証属性']`,
    'chapter5_syntax2': `入力要素のテンプレート参照名.hasError("検証属性")`,
    'chapter5_syntax3': `入力要素のテンプレート参照名.valid
入力要素のテンプレート参照名.invalid`,
    'chapter5_syntax4': `フォームのテンプレート参照名.valid
フォームのテンプレート参照名.invalid`,
'chapter5_syntax5': `入力要素のテンプレート参照名.value`,
'chapter5_syntax6': `フォームのテンプレート参照名.value`,
'chapter5_syntax7': `　　　　変更なし　　　：フォーム/入力要素のテンプレート参照名.prinstine
　　　　変更あり　　　：フォーム/入力要素のテンプレート参照名.dirty
　　フォーカスされた　：フォーム/入力要素のテンプレート参照名.touched
フォーカスされていない：フォーム/入力要素のテンプレート参照名.untouched`,
'chapter5_syntax8': `new FormControl(初期値[, 検証ルールの配列])`,
'chapter5_syntax': `a`,
// コード
    'chapter5_code1': `<form class="normal-form">
    <div>
        <label for="username">ユーザー名：</label>
        <input type="text" id="username" name="username" required minlength="4">
        <p>4文字以上で入力してください。</p>
    </div>
    <div>
        <label for="email">メールアドレス：</label>
        <input type="email" id="email" name="email" required>
        <p>有効なメールアドレスを入力してください。</p>
    </div>
    <div>
        <label for="password">パスワード：</label>
        <input type="password" id="password" name="password" required
            pattern="^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$">
        <p>8文字以上で、半角英字と数字をそれぞれ1文字以上含めてください。</p>
    </div>
    <div>
        <button type="submit">登録</button>
    </div>
</form>`,
    'chapter5_code2': `.normal-form {
    display: grid;
    gap: 1rem;
}

.normal-form input:invalid {
    border: 2px solid red;
}

.normal-form input:valid {
    border: 2px solid green;
}`,
    'chapter5_code3': `<label for="mail">メールアドレス：</label><br>
<input id="mail" name="mail" type="email" [(ngModel)]="user.mail"
    #mail="ngModel" required email>
<p>required : {{toString(mail.errors?.['required'])}}</p>
<p>email : {{toString(mail.errors?.['email'])}}</p>`,
    'chapter5_code4': `<label for="mail">メールアドレス：</label><br>
<input id="mail" name="mail" type="email" [(ngModel)]="user.mail"
    #mail="ngModel" required email>
<p>required : {{toString(mail.hasError('required'))}}</p>
<p>email : {{toString(mail.hasError('email'))}}</p>`,
    'chapter5_code5': `<label for="mail">メールアドレス：</label><br>
<input id="mail" name="mail" type="email" [(ngModel)]="user.mail"
    #mail="ngModel" required email>
<p>valid : {{toString(mail.valid)}}</p>
<p>invalid : {{toString(mail.invalid)}}</p>`,
    'chapter5_code6': `<form #myForm="ngForm">
    <div>
        <label for="mail">メールアドレス：</label><br>
        <input id="mail" name="mail" type="email" [(ngModel)]="user.mail"
            #mail="ngModel" required email>
    </div>
    <div>
        <label for="passwd">パスワード（6文字以上）：</label><br>
        <input id="passwd" name="passwd" type="password" [(ngModel)]="user.passwd"
            #passwd="ngModel" required minlength="6">
    </div>
</form>
<p>valid : {{toString(myForm.valid)}}</p>
<p>invalid : {{toString(myForm.invalid)}}</p>`,
    'chapter5_code7': `<label for="mail">メールアドレス：</label><br>
<input id="mail" name="mail" type="email" [(ngModel)]="user.mail"
    #mail="ngModel" required email>
<pre>value：{{mail.value}}</pre>
<pre>ngModelで紐づけた変数：{{user.mail}}</pre>`,
    'chapter5_code8': `<form #myForm="ngForm">
    <div>
        <label for="mail">メールアドレス：</label><br>
        <input id="mail" name="mail" type="email" [(ngModel)]="user.mail"
            #mail="ngModel" required email>
    </div>
    <div>
        <label for="passwd">パスワード（6文字以上）：</label><br>
        <input id="passwd" name="passwd" type="password" [(ngModel)]="user.passwd"
            #passwd="ngModel" required minlength="6">
    </div>
</form>
<pre>{{myForm.value | json}}</pre>`,
    'chapter5_code9': `<form #myForm="ngForm">
    <div>
        <label for="mail">メールアドレス：</label><br>
        <input id="mail" name="mail" type="email" [(ngModel)]="user.mail"
            #mail="ngModel" required email>
    </div>
    <div>
        <label for="passwd">パスワード（6文字以上）：</label><br>
        <input id="passwd" name="passwd" type="password" [(ngModel)]="user.passwd"
            #passwd="ngModel" required minlength="6">
    </div>
</form>
<br>
<p>フォーム</p>
<p>pristine  : {{myForm.pristine}}</p>
<p>dirty     : {{myForm.dirty}}</p>
<p>touched   : {{myForm.touched}}</p>
<p>untouched : {{myForm.untouched}}</p>
<br>
<p>メール</p>
<p>pristine  : {{mail.pristine}}</p>
<p>dirty     : {{mail.dirty}}</p>
<p>touched   : {{mail.touched}}</p>
<p>untouched : {{mail.untouched}}</p>`,
    'chapter5_code10': `<span class="output-title">出力</span>
<div>
    <form #myForm8="ngForm">
        <input type="submit" value="送信">
    </form>
    <br>
    <p>submitted : {{myForm8.submitted}}</p>
</div>`,
    'chapter5_code11': `<form #myForm9="ngForm">
<div>
    <label for="mail9">メールアドレス：</label><br>
    <input id="mail9" name="mail9" type="email" [(ngModel)]="user.mail"
        #mail9="ngModel" required email>
</div>
<div>
    <label for="passwd9">パスワード（6文字以上）：</label><br>
    <input id="passwd9" name="passwd9" type="password" [(ngModel)]="user.passwd"
        #passwd9="ngModel" required minlength="6">
</div>
</form>`,
    'chapter5_code12': `input.ng-dirty.ng-invalid {
    background-color: #e49b9b;
}`,
    'chapter5_code13': `<form #myForm="ngForm" (ngSubmit)="show()">
  <!-- メールアドレス -->
  <div>
      <label for="mail">メールアドレス：</label><br>
      <input id="mail" name="mail" type="email" [(ngModel)]="user.mail"
          #mail="ngModel" required email>
      <span *ngIf="mail.errors?.['required']">メールアドレスは必須です。</span>
      <span *ngIf="mail.errors?.['email']">メールアドレスを正しい形式で入力してください。</span>
  </div>
  <!-- パスワード -->
  <div>
      <label for="passwd">パスワード：</label><br>
      <input id="passwd" name="passwd" type="password" [(ngModel)]="user.passwd"
          #passwd="ngModel" required minlength="6">
      <span *ngIf="passwd.errors?.['required']">パスワードは必須です。</span>
      <span *ngIf="passwd.errors?.['minlength']">パスワードは6文字以上で入力してください。</span>
  </div>
  <!-- 名前 -->
  <div>
      <label for="name">名前（漢字）：</label><br>
      <input id="name" name="name" type="text" [(ngModel)]="user.name" #name="ngModel"
          required minlength="3" maxlength="10">
      <span *ngIf="name.errors?.['required']">名前（漢字）は必須です。</span>
      <span *ngIf="name.errors?.['minlength']">名前（漢字）は3文字以上で入力してください。</span>
      <span *ngIf="name.errors?.['maxlength']">名前（漢字）は10文字以内で入力してください。</span>
  </div>
  <!-- 備考 -->
  <div>
      <label for="memo">備考：</label><br>
      <textarea id="memo" name="memo" rows="5" cols="30" [(ngModel)]="user.memo"
          #memo="ngModel" required maxlength="10"></textarea>
      <span *ngIf="memo.errors?.['maxlength']">備考は10文字以内で入力してください。</span>
  </div>
  <!-- 送信ボタン -->
  <div>
      <input type="submit" value="送信" [disabled]="myForm.invalid">
  </div>
  <pre>{{myForm.value | json}}</pre>
</form>`,
    'chapter5_code14': `selected = 'hamster';
data: DynamicCategoryData = {
  '哺乳類': [
    { label: '犬', value: 'dog', selected: false, disabled: false },
    { label: '猫', value: 'cat', selected: true, disabled: false },
    { label: 'ハムスター', value: 'hamster', selected: true, disabled: false },
  ],
  '魚類': [
    { label: '金魚', value: 'fish', selected: false, disabled: true },
    { label: '鯉', value: 'carp', selected: true, disabled: false },
    { label: '熱帯魚', value: 'tropical fish', selected: true, disabled: false },
  ],
  '爬虫類': [
    { label: '亀', value: 'turtle', selected: false, disabled: false },
    { label: 'トカゲ', value: 'lizard', selected: true, disabled: false },
    { label: 'ヘビ', value: 'snake', selected: true, disabled: false },
  ],
}
radioShow(i : number) {
  console.log('現在値（ラベル）：' + this.data['哺乳類'][i].label);
  console.log('現在値（値）： + this.selected');
}`,
    'chapter5_code15': `<form #myForm10="ngForm">
    <ng-container *ngFor="let item of data['哺乳類']; index as i">
        <label>
            <input type="radio" name="animal" [(ngModel)]="selected" [value]="item.value"
                [checked]="selected === item.value" (change)="radioShow(i)">{{item.label}}
        </label><br>
    </ng-container>
</form>`,
    'chapter5_code16': `checkShow() {
console.log(this.data['爬虫類']);
}`,
    'chapter5_code17': `<form #myForm11="ngForm">
    <ng-container *ngFor="let item of data['爬虫類']; index as i">
        <label>
            <input type="checkbox" name="animal{{i}}" [(ngModel)]="data['爬虫類'][i].selected" 
            [value]="item.value" (change)="checkShow()">{{item.label}}
        </label><br>
    </ng-container>
</form>`,
    'chapter5_code18': `selected2 = 'carp';
selectShow() {
  console.log('現在値：' + this.selected2);
}

// 変数dataの型宣言（インデックスシグネチャ）
type Item = {
  label: string;
  value: string;
  selected: boolean;
  disabled: boolean;
}

type DynamicCategoryData = {
  [key: string]: Item[];
}`,
    'chapter5_code19': `<form #myForm12="ngForm">
    <select name="animal2" [(ngModel)]="selected2" (change)="selectShow()">
        <option value="">ペットを選択してください</option>
        <optgroup *ngFor="let group of keys(data)" label="{{group}}">
            <option *ngFor="let item of data[group]" [value]="item.value"
            [disabled]="item.disabled" [selected]="item.value === selected2">{{item.label}}</option>
        </optgroup>
    </select>
</form>`,
    'chapter5_code20': `// FormBuilderオブジェクトを生成
constructor(public chapterService: ChapterSectionService, private builder: FormBuilder) {}

// 個々の入力要素（初期値と検証ルール）を宣言
mailRe = new FormControl('hoge@example.com', [
    Validators.required,
    Validators.email,
]);
passwdRe = new FormControl('', [
    Validators.required,
    Validators.minLength(6),
]);
nameRe = new FormControl('名無権兵衛', [
    Validators.required,
    Validators.minLength(3),
    Validators.maxLength(10),
]);
memoRe = new FormControl('メモ', [
    Validators.maxLength(10),
]);

// FormGroupオブジェクトを生成
myFormRe = this.builder.group({
    mail: this.mailRe,
    passwd: this.passwdRe,
    name: this.nameRe,
    memo: this.memoRe,
});

// サブミット時に入力値を反映
reactiveShow() {
    console.log('メールアドレス：' + this.mailRe.value);
    console.log('パスワード：' + this.passwdRe.value);
    console.log('名前（漢字）：' + this.nameRe.value);
    console.log('備考：' + this.memoRe.value);
    console.log('すべて：');
    console.log(this.myFormRe.value);
}`,
    'chapter5_code21': `<form [formGroup]="myFormRe" (ngSubmit)="reactiveShow()">
    <!-- メールアドレス -->
    <div>
        <label for="mailRe">メールアドレス：</label><br>
        <input id="mailRe" name="mailRe" type="email" [formControl]="mailRe">
        <span *ngIf="mail.errors?.['required']">メールアドレスは必須です。</span>
        <span *ngIf="mail.errors?.['email']">メールアドレスを正しい形式で入力してください。</span>
    </div>
    <!-- パスワード -->
    <div>
        <label for="passwdRe">パスワード：</label><br>
        <input id="passwdRe" name="passwdRe" type="password" [formControl]="passwdRe">
        <span *ngIf="passwd.errors?.['required']">パスワードは必須です。</span>
        <span *ngIf="passwd.errors?.['minlength']">パスワードは6文字以上で入力してください。</span>
    </div>
    <!-- 名前 -->
    <div>
        <label for="nameRe">名前（漢字）：</label><br>
        <input id="nameRe" name="nameRe" type="text" [formControl]="nameRe">
        <span *ngIf="name.errors?.['required']">名前（漢字）は必須です。</span>
        <span *ngIf="name.errors?.['minlength']">名前（漢字）は3文字以上で入力してください。</span>
        <span *ngIf="name.errors?.['maxlength']">名前（漢字）は10文字以内で入力してください。</span>
    </div>
    <!-- 備考 -->
    <div>
        <label for="memoRe">備考：</label><br>
        <textarea id="memoRe" name="memoRe" rows="5" cols="30"
            [formControl]="memoRe"></textarea>
        <span *ngIf="memo.errors?.['maxlength']">備考は10文字以内で入力してください。</span>
    </div>
    <!-- 送信ボタン -->
    <div>
        <input type="submit" value="送信" [disabled]="myFormRe.invalid">
    </div>
</form>`,
    'chapter5_code': `a`,

    //-----------------------------------//
    //               第６章               //
    //-----------------------------------//
    // 構文
    'chapter6_syntax1': `@Input(['属性名'] プロパティ名: データ型)`,
    'chapter6_syntax2': `<要素名 [属性名]="変数名"></要素名>`,
    'chapter6_syntax3': `@Output(['属性名'] イベント名 = new EnentEmitter<type>();)
this.イベント名.emit($eventオブジェクトとして引き渡すデータ)`,
    'chapter6_syntax4': `<要素名 (イベント名)="イベントメソッド名($event)"></要素名>`,
    'chapter6_syntax5': `@ViewChild(取得する子コンポーネントの型／取得するテンプレート参照変数名) プロパティ名: 前述の型;
@ViewChildren(取得する子コンポーネントの型／取得するテンプレート参照変数名) プロパティ名: QueryList<前述の型>;`,
    'chapter6_syntax': `a`,
    // コード
    'chapter6_code1': `@Input() item: Book = {
    isbn: '',
    title: '',
    price: 0,
    publisher: '',
}; // 教科書では初期化なしで書いているが、現在はいりそう。`,
    'chapter6_code2': `<ul *ngIf="item">
    <li>ISBNコード：{{item.isbn}}</li>
    <li>書名：{{item.title}}</li>
    <li>価格：{{item.price | number}}円</li>
    <li>出版社：{{item.publisher}}</li>
</ul>`,
    'chapter6_code3': `selected: Book = {
    isbn: '',
    title: '',
    price: 0,
    publisher: '',
};
books: Book[] = [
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
];

onclick(event: MouseEvent, book: Book) {
event.preventDefault()
this.selected = book;
}`,
    'chapter6_code4': `<div>
    <div *ngFor="let book of books">
        <div>
            <a href="" (click)="onclick($event, book)">{{book.title}}</a>
        </div>
    </div>
</div>
<hr>
<app-detail-book [item]="selected"></app-detail-book>`,
    'chapter6_code5': `  @Input() item: Book | null = null;
@Output() edited = new EventEmitter<Book>();

onSubmit() {
if (this.item) {
    this.edited.emit(this.item);
}
}`,
    'chapter6_code6': `<form #myForm="ngForm" (ngSubmit)="onSubmit()" *ngIf="item">
    <div>
        <label for="isbn">ISBNコード：</label><br>
        <span id="isbn">{{item.isbn}}</span>
    </div>
    <div>
        <label for="title">書名：</label><br>
        <input id="title" name="title" size="25" type="text" [(ngModel)]="item.title">
    </div>
    <div>
        <label for="price">価格：</label><br>
        <input id="price" name="price" size="5" type="number" [(ngModel)]="item.price">
    </div>
    <div>
        <label for="publisher">出版社：</label><br>
        <input id="publisher" name="publisher" size="25" type="text" [(ngModel)]="item.publisher">
    </div>
    <div>
        <input type="submit" value="編集">
    </div>
</form>`,
    'chapter6_code7': `selected2: Book | null = null;
onclick2(event: MouseEvent, book: Book) {
event.preventDefault();
this.selected2 = {
    isbn: book.isbn,
    title: book.title,
    price: book.price,
    publisher: book.publisher,
}
}
onEdited(book: Book) {
for (let item of this.books) {
    if (item.isbn === book.isbn) {
    item.title = book.title;
    item.price = book.price;
    item.publisher = book.publisher;
    }
}
this.selected2 = null;
}`,
    'chapter6_code8': `<div>
    <div *ngFor="let book of books">
        <div>
            <a href="" (click)="onclick2($event, book)">{{book.title}}</a>
        </div>
    </div>
</div>
<hr>
<app-edit-book [item]="selected2" (edited)="onEdited($event)"></app-edit-book>`,
    'chapter6_code9': `@Input() time: Date = new Date();

constructor() {
  this._logging('constructor');
}

_logging(log: string) {
  console.log('  [child]' + log);
}

// ライフサイクルメソッド
ngOnInit(): void {
  this._logging('ngOnInit');
}
ngOnChanges(changes: SimpleChanges): void {
  this._logging('ngOnChanges');
}
ngDoCheck(): void {
  this._logging('ngDoCheck');
}
ngAfterContentInit(): void {
  this._logging('ngAfterContentInit');
}
ngAfterContentChecked(): void {
  this._logging('ngAfterContentChecked');
}
ngAfterViewInit(): void {
  this._logging('ngAfterViewInit');
}
ngAfterViewChecked(): void {
  this._logging('ngAfterViewChecked');
}
ngOnDestroy(): void {
  this._logging('ngOnDestroy');
}`,
    'chapter6_code10': `<div>現在時刻は{{time.toLocaleString()}}</div>`,
    'chapter6_code11': `show = true;
current = new Date();

// ライフサイクルメソッド
onchange() {
  this.show = !this.show;
  this.current = new Date();
}
ngOnInit(): void {
  console.log('ngOnInit');
}
ngOnChanges(changes: SimpleChanges): void {
  console.log('ngOnChanges');
}
ngDoCheck(): void {
  console.log('ngDoCheck');
}
ngAfterContentInit(): void {
  console.log('ngAfterContentInit');
}
ngAfterContentChecked(): void {
  console.log('ngAfterContentChecked');
}
ngAfterViewInit(): void {
  console.log('ngAfterViewInit');
}
ngAfterViewChecked(): void {
  console.log('ngAfterViewChecked');
}
ngOnDestroy(): void {
  console.log('ngOnDestroy');
}`,
    'chapter6_code12': `<div>
    <label>表示/非表示
        <input type="checkbox" (change)="onchange()" checked>
    </label>
</div>
<app-chapter6-child1 [time]="current" *ngIf="show"></app-chapter6-child1>
※順序はログから確認する`,
    'chapter6_code13': `a`,
    'chapter6_code14': `a`,
    'chapter6_code15': `a`,
    'chapter6_code16': `a`,
    'chapter6_code17': `a`,
    'chapter6_code18': `a`,
    'chapter6_code19': `a`,
    'chapter6_code20': `a`,
    'chapter6_code': `a`,
    //-----------------------------------//
    //               第７章               //
    //-----------------------------------//
    // 構文
    'chapter7_syntax1': `Httpサービス.get<レスポンスの型>('URL').subscribe(
    response => {
        処理
    }
);`,
    'chapter7_syntax2': `a`,
    'chapter7_syntax3': `a`,
    'chapter7_syntax4': `a`,
    'chapter7_syntax5': `a`,
    'chapter7_syntax': `a`,
    // コード
    'chapter7_code1': `@Injectable({
    // Angular CLIでサービスクラスを作成するとprovidedIn:'root'が生成されている
    // このサービスクラスがアプリケーションのルートインジェクタによって提供されることを意味する
    // ・アプリ全体でサービスのインスタンスが１つのみ。異なるコンポーネントやサービスにインジェクションしても同じインスタンス。
    // ・モジュールへの登録は不要
    providedIn: 'root'
})
export class BookService {

    constructor() { }

    getBooks(): Book[] {
    return [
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
    ]
    }
}`,
    'chapter7_code2': `books!: Book[];

constructor(public chapterService: ChapterSectionService, private bookService: BookService) {}

ngOnInit(): void {
    this.books = this.bookService.getBooks();
}`,
    'chapter7_code3': `<table class="table">
    <tr>
        <th>ISBNコード</th><th>書名</th><th>価格</th><th>出版社</th>
    </tr>
    <tr *ngFor="let b of books">
        <td>{{b.isbn}}</td>
        <td>{{b.title}}</td>
        <td>{{b.price}}円</td>
        <td>{{b.publisher}}</td>
    </tr>
</table>`,
    'chapter7_code4': `npm install angular-in-memory-web-api@0.17.0 --save`,
    'chapter7_code5': `export class BooksData implements InMemoryDbService {
    createDb(reqInfo?: RequestInfo): {} | Observable<{}> | Promise<{}> {
        const books: Book[] = [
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
        ];
        return { books };
    }
}`,
    'chapter7_code6': `export const appConfig: ApplicationConfig = {
      providers: [
        provideZoneChangeDetection({ eventCoalescing: true }), 
        provideRouter(routes),
        provideHttpClient(),  // スタンドアロン方式ではapp.config.tsのprovidersでインポートする
        importProvidersFrom(InMemoryWebApiModule.forRoot(BooksData, { delay: 500 })), // スタンドアロン方式
      ]
    };`,
    'chapter7_code7': `constructor(private http: HttpClient) { }`,
    'chapter7_code8': `onclickGet() {
    this.http.get<Book[]>('/api/books').subscribe(
        response => {
        console.log(response);
        this.books2 = response;
        }
    );
}`,
    'chapter7_code9': `<form>
    <input type="button" (click)="onclickGet()" value="送信（get）">
</form>
<div>
    <pre>{{books2 | json}}</pre>
</div>`,
    'chapter7_code10': `a`,
    'chapter7_code11': `a`,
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
