import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CodeBlockComponent } from '../../component/common/code-block/code-block.component';
import { SyntaxBlockComponent } from '../../component/common/syntax-block/syntax-block.component';
import { SyntaxExplainComponent } from '../../component/common/syntax-explain/syntax-explain.component';
import { OutputBlockComponent } from '../../component/common/output-block/output-block.component';
import { MokujiComponent } from '../../component/common/mokuji/mokuji.component';



@NgModule({
  declarations: [
  ],
  imports: [
    CommonModule,
    FormsModule,
    MokujiComponent,
    SyntaxBlockComponent,
    SyntaxExplainComponent,
    CodeBlockComponent,
    OutputBlockComponent,
  ],
  exports: [
    CommonModule,
    FormsModule,
    MokujiComponent,
    SyntaxBlockComponent,
    SyntaxExplainComponent,
    CodeBlockComponent,
    OutputBlockComponent,
  ]
})
export class LayoutModule { }
