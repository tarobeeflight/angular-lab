import { Component } from '@angular/core';
import { FormBuilder, FormControl, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { CodeBlockComponent } from '../common/code-block/code-block.component';
import { MokujiComponent } from '../common/mokuji/mokuji.component';
import { ChapterSectionService } from '../../service/common/chapter-section.service';
import { JsonPipe, NgIf, CommonModule } from '@angular/common';
import { SyntaxBlockComponent } from '../common/syntax-block/syntax-block.component';
import { SyntaxExplainComponent } from '../common/syntax-explain/syntax-explain.component';
import { OutputBlockComponent } from '../common/output-block/output-block.component';

@Component({
  selector: 'app-chapter5',
  standalone: true,
  imports: [FormsModule, SyntaxBlockComponent, SyntaxExplainComponent, OutputBlockComponent, CodeBlockComponent, MokujiComponent, NgIf, JsonPipe, CommonModule, ReactiveFormsModule],
  templateUrl: './chapter5.component.html',
  styleUrl: './chapter5.component.scss'
})
export class Chapter5Component {
  user = {
    mail: 'hoge@example.com',
    passwd: '',
    name: '名無権兵衛',
    memo: 'メモ',
  };

  selected = 'hamster';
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
  }
  checkShow() {
    console.log(this.data['爬虫類']);
  }
  selected2 = 'carp';
  selectShow() {
    console.log('現在値：' + this.selected2);
  }
  keys(obj: Object) {
    return Object.keys(obj);
  }


  show() {
    console.log('メールアドレス：' + this.user.mail);
    console.log('パスワード：' + this.user.passwd);
    console.log('名前（漢字）：' + this.user.name);
    console.log('備考：' + this.user.memo);
  }

  toString(value: any): string {
    if (value === null) {
      return 'null';
    } else if (value === undefined) {
      return 'undefined';
    } else {
      return  value.toString();
    }
  }

  // -----------------------------------------
  //         リアクティブフォーム
  // -----------------------------------------
  // FormBuilderオブジェクトを生成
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
  }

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
}