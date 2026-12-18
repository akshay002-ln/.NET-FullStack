import { Component } from '@angular/core';
import { Header } from './components/header/header';
import { Movies } from './pages/movies/movies';
import { Footer } from './components/footer/footer';

@Component({
  imports: [Header, Movies, Footer],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {}
