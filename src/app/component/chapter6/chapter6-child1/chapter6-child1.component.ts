import { AfterContentChecked, AfterContentInit, AfterViewChecked, AfterViewInit, Component, DoCheck, EventEmitter, Input, OnChanges, OnDestroy, OnInit, Output, SimpleChanges } from '@angular/core';

@Component({
  selector: 'app-chapter6-child1',
  standalone: true,
  imports: [],
  templateUrl: './chapter6-child1.component.html',
  styleUrl: './chapter6-child1.component.scss'
})
export class Chapter6Child1Component implements OnChanges, OnInit, DoCheck, AfterContentInit, AfterContentChecked, AfterViewInit, AfterViewChecked, OnDestroy {
  @Input() time: Date = new Date();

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
    for (let prop in changes) {
      const change = changes[prop];
      console.log(`${prop} : ${change.previousValue} => ${change.currentValue}`);
    }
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
  }
}
