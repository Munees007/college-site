import { ChangeDetectorRef, Component, OnDestroy, OnInit } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrls: ['./home.css'],
})
export class Home implements OnInit {
  imagePaths = ['gate.jpeg', 'pongal.jpeg', 'statue.jpeg'];
  currentIndex = 0;
  image = '';
  intervalRef: any;
  constructor(private cdf: ChangeDetectorRef) {}
  ngOnInit(): void {
    this.image = `/images/${this.imagePaths[this.currentIndex]}`;

    this.intervalRef = setInterval(() => {
      this.currentIndex++;
      if (this.currentIndex >= this.imagePaths.length) {
        this.currentIndex = 0;
      }

      this.image = `/images/${this.imagePaths[this.currentIndex]}`;
      this.cdf.detectChanges();
    }, 3000);
  }
}
