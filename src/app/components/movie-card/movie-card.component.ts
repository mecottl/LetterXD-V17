import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-movie-card',
  templateUrl: './movie-card.component.html',
  styleUrls: ['./movie-card.component.css'],
  standalone: true,
  imports: [CommonModule]
})
export class MovieCardComponent{

  @Input() movie:any;

  visible = true;

  hideMovie() {
    this.visible = false;
  }


}