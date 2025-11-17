import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class FigmaMcpService {
  connect(): Observable<MessageEvent> {
    return new Observable(observer => {
      const eventSource = new EventSource('https://mcp.figma.com/mcp/sse');
      
      eventSource.onmessage = event => observer.next(event);
      eventSource.onerror = error => observer.error(error);
      
      return () => eventSource.close();
    });
  }
}