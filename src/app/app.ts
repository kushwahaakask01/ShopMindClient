import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './layout/header/header';
import { Shop } from '../feature/shop/shop';

@Component({
  selector: 'app-root',
  imports: [Header, Shop],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
