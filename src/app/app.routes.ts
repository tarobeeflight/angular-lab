import { Routes } from '@angular/router';
import { Chapter1Component } from './component/chapter1/chapter1.component';
import { Chapter2Component } from './component/chapter2/chapter2.component';
import { Chapter3Component } from './component/chapter3/chapter3.component';
import { Chapter4Component } from './component/chapter4/chapter4.component';
import { Chapter5Component } from './component/chapter5/chapter5.component';
import { Chapter6Component } from './component/chapter6/chapter6.component';
import { Chapter7Component } from './component/chapter7/chapter7.component';
import { Chapter8Component } from './component/chapter8/chapter8.component';
import { Chapter9Component } from './component/chapter9/chapter9.component';

// ルーティングの流れ
// 1. index.htmlにbaseタグでルートディレクトリを指定（angular cliが自動生成済み）
// 2. 本ファイルの自動生成されたroutesにルーティングテーブルを作成(P315)
//      Routesクラス=Route[]。RouteクラスはURLとコンポーネントの対応を示すもの
//      Routesクラスを明示せず、path/componentプロパティを持ったオブジェクトにしていても、
//      多分、部分型が認められるからRoutesとして使用可能っぽい
// 3. app.config.tsにルートを組み込む（自動生成済み）
//      本だと、本ファイル内にルートモジュール(ModuleWithProviders)を作成し、
//      そのルートモジュールをメインモジュール(app.module.ts > AppModule)に組み込んでいるが、
//      最新のバージョンだとそれらは不要（そもそもapp.module.tsはない）。
// 4. ルーティング元画面のhtml(app.component.html)にrouterLink, router-outletタグを仕込む


export const routes: Routes = [
    {path: 'chapter1', component: Chapter1Component},
    {path: 'chapter2', component: Chapter2Component},
    {path: 'chapter3', component: Chapter3Component},
    {path: 'chapter4', component: Chapter4Component},
    {path: 'chapter5', component: Chapter5Component},
    {path: 'chapter6', component: Chapter6Component},
    {path: 'chapter7', component: Chapter7Component},
    {path: 'chapter8', component: Chapter8Component},
    {path: 'chapter9', component: Chapter9Component},
];

