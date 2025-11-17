import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PreviewScreenComponent } from './preview-screen/preview-screen.component';
import { FigmaMcpService } from './figma-mcp.service';

@Component({
  selector: 'app-root',
  imports: [
    // RouterOutlet, 
    PreviewScreenComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements OnInit {
  title = 'umtb-solo';

  constructor(private figmaMcp: FigmaMcpService) {}

  ngOnInit() {
    this.figmaMcp.connect().subscribe({
      next: event => console.log('SSE data:', event.data),
      error: error => console.error('SSE error:', error)
    });
  }
}
