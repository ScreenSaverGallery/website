import { Component, input, signal, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'ssg-campaign',
  imports: [ RouterLink ],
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

  close(): void {
    // save time to storage
    const now = new Date().getTime();
    localStorage.setItem(this.cid(), `${now}`);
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
