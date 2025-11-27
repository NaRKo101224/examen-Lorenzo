import { Component, Input } from '@angular/core';

@Component({
  selector: 'c-targeta',
  imports: [],
  templateUrl: './c-targeta.html',
  styleUrl: './c-targeta.scss',
})
export class CTargeta {
  @Input() title: string = '';
  @Input() content: string = '';

}
