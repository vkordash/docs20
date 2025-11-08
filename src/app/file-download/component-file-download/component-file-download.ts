import { Component, Input } from '@angular/core';
import { FileDownloadService } from '../file-download.service';
import { delay } from 'rxjs/operators';
import { AppConfigService } from '../../services/app-config-service';
import { CommonModule } from '@angular/common';
import { ProgressBarModule } from 'primeng/progressbar';
import { ButtonModule } from 'primeng/button';
import { DecodeHtmlPipe } from '../../pipes/decode-html-pipe';


@Component({
  selector: 'app-component-file-download',
  imports: [CommonModule,ProgressBarModule, ButtonModule],
  standalone: true,   
  templateUrl: './component-file-download.html',
  styleUrl: './component-file-download.scss'
})
export class ComponentFileDownload {
  @Input() FilePath: any;
  @Input() FileName: any;
  progress = 0;
  downloading = false;

  constructor(private filedownloadService: FileDownloadService, private config: AppConfigService) {}

  ngOnInit(): void {};

  downloadFile() {
    
    const url = this.config.siteUrl+this.FilePath.replace(/https:\/\//, '');    
    //const url = this.FilePath
    this.downloading = true;
    this.filedownloadService.downloadFile(url).subscribe({
      next: ({ progress, blob }) => {
        this.progress = progress;
        if (blob) {
          const blobUrl = URL.createObjectURL(blob);
          const link = document.createElement('a');
          link.href = blobUrl;
          const pipe = new DecodeHtmlPipe();
          link.download = pipe.transform(this.FileName);
          link.click();
          URL.revokeObjectURL(blobUrl);
          this.downloading = false;
        }
      },
      error: (err) => {
        console.error('Download error:', err);
        this.downloading = false;
      }
    });
  }
}
