import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ShowService } from '../../services/show-service';
import { ShowType } from '../../types/ShowType';
import { RatingStatusPipe } from '../../pipes/rating-status-pipe';
import { RuntimeFormatPipe } from '../../pipes/runtime-format-pipe';
import { GenreFormatPipe } from '../../pipes/genre-format-pipe';
import { ShortDescriptionPipe } from '../../pipes/short-description-pipe';
import { ShowStatusPipe } from '../../pipes/show-status-pipe';

@Component({
  imports: [
    CommonModule,
    RouterLink,
    RatingStatusPipe,
    RuntimeFormatPipe,
    GenreFormatPipe,
    ShortDescriptionPipe,
    ShowStatusPipe
  ],
  selector: 'app-show-details',
  styleUrl: './show-details.css',
  templateUrl: './show-details.html',
})
export class ShowDetails {
  activatedRoute = inject(ActivatedRoute);
  showService = inject(ShowService);
  cdr = inject(ChangeDetectorRef);

  paramsId: any;
  showDetails: ShowType | any;
  loading: boolean = false;
  errorMessage: string = '';

  constructor() {
    this.activatedRoute.params.subscribe((params) => {
      this.paramsId = Number(params['id']);
      if (this.paramsId) {
        this.loadShowDetails();
      }
    });
  }

  loadShowDetails() {
    this.loading = true;
    this.errorMessage = '';

    this.showService.getShowById(this.paramsId).subscribe({
      next: (res) => {
        this.showDetails = res;
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: () => {
        this.errorMessage = 'Failed to load show details.';
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }
}
