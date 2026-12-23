import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ApplicationService } from '../../services/application-service';

@Component({
  selector: 'app-header',
  imports: [RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class Header {
  svc = inject(ApplicationService);
}
