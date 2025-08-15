// src/app/string.service.ts
import { Injectable } from '@angular/core';

type baseNum = '-' | '0' | '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9';

@Injectable({
  providedIn: 'root'
})
export class StringService {
  constructor() { }

  /**
   * charがbaseNum型であるかを判定する型ガード
   * @param char 判定する文字
   * @returns charがbaseNum型であればtrue、そうでなければfalse
   */
  private isBaseNum(char: string): char is baseNum {
    // baseNum型のユニオンに含まれる文字の配列
    const baseNums: string[] = ['-', '0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];
    return baseNums.includes(char);
  }

  private toZenkakuBase(num: baseNum): string {
    switch (num) {
      case '0': return '０';
      case '1': return '１';
      case '2': return '２';
      case '3': return '３';
      case '4': return '４';
      case '5': return '５';
      case '6': return '６';
      case '7': return '７';
      case '8': return '８';
      case '9': return '９';
      case '-': return 'ー';
    }
  }

  toZenkaku(num: number) {
    const str = num.toString();
    const zenkaku: string[] = [];
    for (const char of str) {
      // 型ガードを使ってcharがbaseNum型であるかを判定
      if (this.isBaseNum(char)) {
        zenkaku.push(this.toZenkakuBase(char));
      } else {
        throw new Error(`自作エラー：-,0-9でない数字を全角化しようとしました。char = ${char}`);
      }
    }
    // `zenkaku`配列を結合して文字列として返す
    return zenkaku.join('');
  }
}