import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ShowService } from '../../services/show-service';
import { EpisodeType } from '../../types/ShowType';
import { RuntimeFormatPipe } from '../../pipes/runtime-format-pipe';
import { ShortDescriptionPipe } from '../../pipes/short-description-pipe';

@Component({
  imports: [CommonModule, FormsModule, RouterLink, RuntimeFormatPipe, ShortDescriptionPipe],
  selector: 'app-episodes',
  styleUrl: './episodes.css',
  templateUrl: './episodes.html',
})
export class Episodes {
  activatedRoute = inject(ActivatedRoute);
  showService = inject(ShowService);
  cdr = inject(ChangeDetectorRef);

  paramsId: any;
  allEpisodes: EpisodeType[] = [];
  filteredEpisodes: EpisodeType[] = [];
  seasons: number[] = [];
  selectedSeason: string = 'All';

  loading: boolean = false;
  errorMessage: string = '';

  constructor() {
    this.activatedRoute.params.subscribe((params) => {
      this.paramsId = Number(params['id']);
      if (this.paramsId) {
        this.loadEpisodes();
      }
    });
  }

  loadEpisodes() {
    this.loading = true;
    this.errorMessage = '';

    this.showService.getEpisodesByShowId(this.paramsId).subscribe({
      next: (res) => {
        this.allEpisodes = res;
        this.loadSeasons();
        this.selectedSeason = 'All';
        this.filteredEpisodes = res;
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: () => {
        this.errorMessage = 'Failed to load episodes. Please try again later.';
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  loadSeasons() {
    let seasonList: number[] = [];
    for (let i = 0; i < this.allEpisodes.length; i++) {
      let s = this.allEpisodes[i].season;
      if (!seasonList.includes(s)) {
        seasonList.push(s);
      }
    }
    this.seasons = seasonList.sort((a, b) => a - b);
  }

  filterEpisodes() {
    if (this.selectedSeason == 'All') {
      this.filteredEpisodes = this.allEpisodes;
    } else {
      this.filteredEpisodes = this.allEpisodes.filter((item) => {
        return item.season == Number(this.selectedSeason);
      });
    }
  }
}
