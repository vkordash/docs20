import { Injectable } from '@angular/core';
import { HttpClient, HttpEvent, HttpEventType } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class FileDownloadService {
  constructor(private http: HttpClient) {}

  downloadFile(url: string): Observable<{ progress: number; blob?: Blob }> {
    return this.http.get(url, {
      observe: 'events',
      reportProgress: true,
      responseType: 'blob'
    }).pipe(
      map((event: HttpEvent<Blob>) => {
        console.log('HTTP Event:', event); 
        switch (event.type) {
          case HttpEventType.DownloadProgress:
            const percent = event.total ? Math.round(100 * event.loaded / event.total) : 0;
            return { progress: percent };
          case HttpEventType.Response:
            return { progress: 100, blob: event.body! };
          default:
            return { progress: 0 };
        }
      })
    );
  }
}
