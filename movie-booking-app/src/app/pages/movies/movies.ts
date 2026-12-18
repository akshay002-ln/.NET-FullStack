import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { movieData } from '../../model/MovieModel';
import { MovieType } from '../../types/MovieType';
import { MovieCard } from '../../components/movie-card/movie-card';

@Component({
  imports: [CommonModule, FormsModule, MovieCard],
  selector: 'app-movies',
  styleUrl: './movies.css',
  templateUrl: './movies.html',
})
export class Movies {
  allMovies: MovieType[] = movieData;
  filteredMovies: MovieType[] = movieData;
  languages: string[] = ['All', 'Telugu', 'Hindi', 'English', 'Tamil'];
  statuses: string[] = ['All', 'Now Showing', 'Coming Soon', 'Housefull'];
  selectedLanguage: string = 'All';
  selectedStatus: string = 'All';
  selectedMovie: MovieType | any;
  message: string = '';

  filterMovies() {
    this.filteredMovies = this.allMovies.filter((item) => {
      let langMatch = this.selectedLanguage == 'All' || item.language == this.selectedLanguage;
      let statusMatch = this.selectedStatus == 'All' || item.status == this.selectedStatus;
      return langMatch && statusMatch;
    });
  }

  bookTicket(id: number) {
    for (let i = 0; i < this.allMovies.length; i++) {
      if (this.allMovies[i].id == id && this.allMovies[i].availableSeats > 0) {
        this.allMovies[i].availableSeats = this.allMovies[i].availableSeats - 1;
        if (this.allMovies[i].availableSeats == 0) {
          this.allMovies[i].status = 'Housefull';
          this.message = this.allMovies[i].name + ' is now Housefull!';
        } else {
          this.message = 'Ticket booked for ' + this.allMovies[i].name;
        }
        if (this.selectedMovie && this.selectedMovie.id == id) {
          this.selectedMovie = { ...this.allMovies[i] };
        }
      }
    }
  }

  showMovie(movie: MovieType) {
    this.selectedMovie = { ...movie };
  }

  closeDetails() {
    this.selectedMovie = null;
  }

  resetFilters() {
    this.selectedLanguage = 'All';
    this.selectedStatus = 'All';
    this.filterMovies();
  }
}
