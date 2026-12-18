import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { MovieType } from '../../types/MovieType';
import { MovieHighlight } from '../../directives/movie-highlight';
import { TrendingMovie } from '../../directives/trending-movie';
import { DurationPipe } from '../../pipes/duration-pipe';
import { DiscountPricePipe } from '../../pipes/discount-price-pipe';

@Component({
  imports: [CommonModule, MovieHighlight, TrendingMovie, DurationPipe, DiscountPricePipe],
  selector: 'app-movie-card',
  styleUrl: './movie-card.css',
  templateUrl: './movie-card.html',
})
export class MovieCard {
  @Input() movie: MovieType | any;
  @Output() bookClicked = new EventEmitter<number>();
  @Output() infoClicked = new EventEmitter<MovieType>();

  getPercent() {
    return Math.round((this.movie.availableSeats / this.movie.totalSeats) * 100);
  }

  book() {
    this.bookClicked.emit(this.movie.id);
  }

  showInfo() {
    this.infoClicked.emit(this.movie);
  }
}
