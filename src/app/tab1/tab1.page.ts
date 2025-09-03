import { Component, OnInit, OnDestroy } from '@angular/core';
import { Device } from '@awesome-cordova-plugins/device/ngx';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  standalone: false,
})
export class Tab1Page implements OnInit, OnDestroy {
  now = new Date();
  private timer: any;

  cordovaAvailable = false;
  info: { model?: string; platform?: string; version?: string } = {};

  constructor(private device: Device) {}

  ngOnInit() {
    this.timer = setInterval(() => (this.now = new Date()), 1000);

    const hasCordova = typeof (window as any).cordova !== 'undefined';
    this.cordovaAvailable = hasCordova;

    if (hasCordova) {
      this.info = {
        model: this.device.model,
        platform: this.device.platform,
        version: this.device.version,
      };
    }
  }

  ngOnDestroy() {
    if (this.timer) clearInterval(this.timer);
  }
}
