import { Component, Input } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { saveAs } from 'file-saver-es';
import { DecodeHtmlPipe } from '../../pipes/decode-html-pipe';

@Component({
  selector: 'app-component-file-download-link',
  imports: [CommonModule, ButtonModule, DecodeHtmlPipe],
  standalone: true,  
  templateUrl: './component-file-download-link.html',
  styleUrl: './component-file-download-link.scss'
})
export class ComponentFileDownloadLink {
  @Input() fileUrl!: string;
  @Input() fileName: string = 'downloaded-file';

  loading = false;
  error = false;

  constructor(private http: HttpClient) {}

  downloadFile(event: Event): void {
    event.preventDefault();

    if (!this.fileUrl) {
      this.error = true;
      return;
    }

    this.loading = true;
    this.error = false;

    this.http.get(this.fileUrl, { responseType: 'blob' }).subscribe({
      next: (blob) => {
        saveAs(blob, this.fileName);
        this.loading = false;
      },
      error: (err) => {
        console.error('Помилка при завантаженні файлу:', err);
        this.loading = false;
        this.error = true;
      }
    });
  }
}