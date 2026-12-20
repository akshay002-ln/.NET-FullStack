import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ShowService } from '../../services/show-service';
import { ShowType } from '../../types/ShowType';
import { ShowCard } from '../../components/show-card/show-card';

@Component({
  imports: [CommonModule, FormsModule, ShowCard],
  selector: 'app-shows',
  styleUrl: './shows.css',
  templateUrl: './shows.html',
})
export class Shows {
  showService = inject(ShowService);
  cdr = inject(ChangeDetectorRef);

  allShows: ShowType[] = [];
  filteredShows: ShowType[] = [];
  languages: string[] = [];
  genres: string[] = [];

  searchText: string = '';
  selectedLanguage: string = 'All';
  selectedGenre: string = 'All';
  selectedRating: string = 'All';
  selectedStatus: string = 'All';

  loading: boolean = false;
  errorMessage: string = '';

  constructor() {
    this.loadAllShows();
  }

  loadAllShows() {
    this.loading = true;
    this.errorMessage = '';

    this.showService.getAllShows().subscribe({
      next: (res) => {
        this.allShows = res;
        this.loadFilterOptions();
        this.filterShows();
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: () => {
        this.errorMessage = 'Failed to load TV shows. Please try again later.';
        this.allShows = [];
        this.filteredShows = [];
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  onSearch() {
    let text = this.searchText.trim();
    if (text == '') {
      this.resetDropdowns();
      this.loadAllShows();
      return;
    }

    this.loading = true;
    this.errorMessage = '';
    this.resetDropdowns();

    this.showService.searchShows(text).subscribe({
      next: (res) => {
        let list: ShowType[] = [];
        for (let i = 0; i < res.length; i++) {
          list.push(res[i].show);
        }
        this.allShows = list;
        this.loadFilterOptions();
        this.filterShows();
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: () => {
        this.errorMessage = 'Search request failed. Please try again later.';
        this.allShows = [];
        this.filteredShows = [];
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  loadFilterOptions() {
    let langList: string[] = [];
    let genreList: string[] = [];

    for (let i = 0; i < this.allShows.length; i++) {
      let show = this.allShows[i];
      if (show.language && !langList.includes(show.language)) {
        langList.push(show.language);
      }
      if (show.genres) {
        for (let j = 0; j < show.genres.length; j++) {
          if (!genreList.includes(show.genres[j])) {
            genreList.push(show.genres[j]);
          }
        }
      }
    }

    this.languages = langList.sort();
    this.genres = genreList.sort();
  }

  filterShows() {
    this.filteredShows = this.allShows.filter((show) => {
      let langMatch = this.selectedLanguage == 'All' || show.language == this.selectedLanguage;
      let genreMatch =
        this.selectedGenre == 'All' || (show.genres && show.genres.includes(this.selectedGenre));
      let statusMatch = this.selectedStatus == 'All' || show.status == this.selectedStatus;

      let avg = show.rating?.average;
      let ratingMatch = true;
      if (this.selectedRating == '9+') {
        ratingMatch = avg != null && avg >= 9;
      } else if (this.selectedRating == '8-9') {
        ratingMatch = avg != null && avg >= 8 && avg < 9;
      } else if (this.selectedRating == '6-8') {
        ratingMatch = avg != null && avg >= 6 && avg < 8;
      } else if (this.selectedRating == 'below6') {
        ratingMatch = avg != null && avg < 6;
      } else if (this.selectedRating == 'notRated') {
        ratingMatch = avg == null;
      }

      return langMatch && genreMatch && statusMatch && ratingMatch;
    });
  }

  resetDropdowns() {
    this.selectedLanguage = 'All';
    this.selectedGenre = 'All';
    this.selectedRating = 'All';
    this.selectedStatus = 'All';
  }

  resetAll() {
    this.searchText = '';
    this.resetDropdowns();
    this.loadAllShows();
  }
}
