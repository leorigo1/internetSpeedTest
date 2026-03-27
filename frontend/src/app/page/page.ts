import { Component } from '@angular/core';
import { Api } from '../services/api';

@Component({
  selector: 'app-page',
  imports: [],
  templateUrl: './page.html',
  styleUrl: './page.scss',
})

export class Page {

  constructor(private api: Api) {}

  async download() {
    const start = performance.now();

    this.api.download().subscribe(data => {
      console.log(data);

      const end = performance.now();
      const totalTime = (end - start) / 1000;

      console.log(totalTime.toFixed(2) + " ms");
    });
  }

}
