import { Routes } from '@angular/router';
import { Chapter3Component } from './component/chapter3/chapter3.component';
import { Chapter4Component } from './component/chapter4/chapter4.component';
import { Chapter5Component } from './component/chapter5/chapter5.component';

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
    {path: 'chapter3', component: Chapter3Component},
    {path: 'chapter4', component: Chapter4Component},
    {path: 'chapter5', component: Chapter5Component},
    {path: 'chapter5', component: Chapter5Component},
];

