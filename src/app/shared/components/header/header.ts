import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

/** App header with logo that links to the start page. */
@Component({
  imports: [RouterLink],
  selector: 'app-header',
  styleUrl: './header.scss',
  templateUrl: './header.html',
})
export class Header {}
