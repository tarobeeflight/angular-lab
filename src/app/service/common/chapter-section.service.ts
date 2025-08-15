import { Injectable } from '@angular/core';
import { ChapterSection } from '../../entity/chapter-section';
import { StringService } from './string.service';

@Injectable({
  providedIn: 'root'
})
export class ChapterSectionService {

  private chapterSectionList: ChapterSection[] = [
    new ChapterSection(1, 0, 'イントロダクション'),
    new ChapterSection(1, 1, 'JavaScriptの歴史'),
    new ChapterSection(1, 2, 'フレームワークとは？'),
    new ChapterSection(1, 3, 'Angularの特徴'),
    new ChapterSection(2, 0, 'Angularの基本'),
    new ChapterSection(2, 1, 'Angularを利用するための準備'),
    new ChapterSection(2, 2, 'サンプルアプリの内容を確認する'),
    new ChapterSection(2, 3, '基本ライブラリの挙動を宣言する - 設定ファイル'),
    new ChapterSection(2, 4, '学習を進める前に'),
    new ChapterSection(3, 0, 'データバインディング'),
    new ChapterSection(3, 1, 'データバインディングの基本'),
    new ChapterSection(3, 2, 'Interpolation（補完）構文'),
    new ChapterSection(3, 3, 'プロパティバインディング'),
    new ChapterSection(3, 4, '属性／クラス／スタイルバインディング'),
    new ChapterSection(3, 5, 'イベントバインディング'),
    new ChapterSection(3, 6, '双方向バインディング'),
    new ChapterSection(4, 0, '標準パイプ／ディレクティブ'),
    new ChapterSection(4, 1, 'パイプ'),
    new ChapterSection(4, 2, 'ディレクティブ'),
    new ChapterSection(5, 0, 'フォーム開発'),
    new ChapterSection(5, 1, 'フォーム開発の基本'),
    new ChapterSection(5, 2, 'フォームの構成要素'),
    new ChapterSection(5, 3, 'フォーム開発に役立つミニサンプル集'),
    new ChapterSection(5, 4, 'モデル駆動型のフォーム'),
    new ChapterSection(6, 0, 'コンポーネント開発'),
    new ChapterSection(6, 1, '複数コンポーネントの連携'),
    new ChapterSection(6, 2, 'コンポーネントのライフサイクル'),
    new ChapterSection(6, 3, 'コンポーネントのスタイル定義'),
    new ChapterSection(6, 4, 'アニメーション機能'),
    new ChapterSection(6, 5, 'コンポーネントのその他の話題'),
    new ChapterSection(7, 0, 'サービス開発'),
    new ChapterSection(7, 1, 'サービスの基本'),
    new ChapterSection(7, 2, '依存性の注入の仕組み'),
    new ChapterSection(7, 3, '依存性注入の高度な話題'),
    new ChapterSection(7, 4, '非同期通信の実行 - Http／Jsonpサービス'),
    new ChapterSection(8, 0, 'ルーティング'),
    new ChapterSection(8, 1, 'ルーティングとは？'),
    new ChapterSection(8, 2, 'ルーティングの基本'),
    new ChapterSection(8, 3, 'ルーター経由で情報を渡す手法'),
    new ChapterSection(8, 4, 'マルチビュー／入れ子のビュー／ガード'),
    new ChapterSection(9, 0, 'パイプ／ディレクティブの自作'),
    new ChapterSection(9, 1, 'パイプの自作'),
    new ChapterSection(9, 2, '属性ディレクティブの自作'),
    new ChapterSection(9, 3, '構造ディレクティブの自作'),
    new ChapterSection(10, 0, 'テスト'),
    new ChapterSection(10, 1, 'テストの基本'),
    new ChapterSection(10, 2, 'ユニットテスト（基本）'),
    new ChapterSection(10, 3, 'ユニットテスト（Angularアプリ）'),
    new ChapterSection(10, 4, 'E2E（End to End）テスト'),
    new ChapterSection(11, 0, '関連ライブラリ／ツール'),
    new ChapterSection(11, 1, 'Angularで利用できる関連ライブラリ'),
    new ChapterSection(11, 2, '開発に役立つソフトウェア／ツール'),
  ];

  constructor(private stringService: StringService) { }

  getFormatedTitle(chapter: number, section: number): string {
    const chapterSection = this.chapterSectionList.find((item) => item.chapter === chapter && item.section === section);
    if (!chapterSection) {
      throw new Error(`自作エラー：存在しない章節にアクセスしました。chapter = ${chapter}, section = ${section}`);
    }

    if (chapterSection.section === 0) {
      return `第${this.stringService.toZenkaku(chapterSection.chapter)}章 ${chapterSection.title}`;
    } else {
      return `${chapterSection.chapter}.${chapterSection.section} ${chapterSection.title}`;
    }
  }

  getSectionListInChapter(chapter: number): ChapterSection[] {
    const sectionList = this.chapterSectionList.filter((item) => item.chapter === chapter && item.section !== 0);
    if (sectionList.length === 0) {
      throw new Error(`自作エラー：存在しない章にアクセスしました。chapter = ${chapter}`);
    }

    return sectionList;
  }
}
