import {Component, Input} from '@angular/core';

@Component({
  selector: 'app-toast',
  standalone: true,
  imports: [],
  templateUrl: './toast.component.html',
  styleUrl: './toast.component.css'
})
export class ToastComponent {
  @Input() visible: boolean = false;
  @Input() duration: number = 2000;
  @Input() message: string = '';
}
