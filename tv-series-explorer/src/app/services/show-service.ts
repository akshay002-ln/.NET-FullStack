import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { EpisodeType, ShowSearchType, ShowType } from '../types/ShowType';

@Injectable({
  providedIn: 'root',
})
export class ShowService {
  http = inject(HttpClient);
  baseUrl = 'https://api.tvmaze.com';

  getAllShows() {
    return this.http.get<ShowType[]>(this.baseUrl + '/shows?page=0');
  }

  getShowById(id: number) {
    return this.http.get<ShowType>(this.baseUrl + '/shows/' + id);
  }

  searchShows(name: string) {
    return this.http.get<ShowSearchType[]>(
      this.baseUrl + '/search/shows?q=' + encodeURIComponent(name)
    );
  }

  getEpisodesByShowId(id: number) {
    return this.http.get<EpisodeType[]>(this.baseUrl + '/shows/' + id + '/episodes');
  }
}
