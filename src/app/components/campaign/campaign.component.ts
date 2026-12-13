import { Component, input, signal, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ButtonComponent } from '../button/button.component';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'ssg-campaign',
  imports: [ RouterLink, ButtonComponent, MatIconModule ],
  templateUrl: './campaign.component.html',
  styleUrl: './campaign.component.scss'
})
export class CampaignComponent implements OnInit {
  readonly cid = input<string>('ssg-campaign');
  readonly active = input<boolean>(false);
  readonly imageSrc = input<string>('');
  readonly link = input<string>('/');
  readonly closeFor = input<number>(60); // in minutes, defualt 60min


  img = new Image();
  imageLoaded = signal<boolean>(false);
  visible = signal<boolean>(false);

  private lastClosed = 0;

  ngOnInit(): void {
    // get last closed time
    const lc = localStorage.getItem(this.cid());
    this.lastClosed = lc ? parseInt(lc) : 0;
    if (this.shouldShow()) this.visible.set(true);
    // preload image
    if (this.imageSrc()) {
      this.img.src = this.imageSrc();
      this.img.onload = () => {
        this.imageLoaded.set(true);
      }
    }
  }

  close(withInterest: boolean = false): void {
    console.log('close with interest?', withInterest);
    // save time to storage
    const now = new Date().getTime();
    localStorage.setItem(this.cid(), `${withInterest ? now + (24 * 60 * 60 * 1000) : now}`); // if with interest, than add 24h
    this.visible.set(false);
  }

  private shouldShow(): boolean {
    if (this.lastClosed === 0) return true;
    const now = new Date().getTime();
    if (now - this.lastClosed > (this.closeFor() * 60 * 1000)) {
      return true;
    }
    return false;
  }


}
