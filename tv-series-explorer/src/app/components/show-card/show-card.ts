import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ShowType } from '../../types/ShowType';
import { RatingStatusPipe } from '../../pipes/rating-status-pipe';
import { RuntimeFormatPipe } from '../../pipes/runtime-format-pipe';
import { GenreFormatPipe } from '../../pipes/genre-format-pipe';
import { ShowStatusPipe } from '../../pipes/show-status-pipe';

@Component({
  imports: [CommonModule,RouterLink,RatingStatusPipe,RuntimeFormatPipe,GenreFormatPipe,ShowStatusPipe],
  selector: 'app-show-card',
  styleUrl: './show-card.css',
  templateUrl: './show-card.html',
})
export class ShowCard {
  @Input() show: ShowType | any;
}
