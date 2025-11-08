import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AppConfigService {

  private config: any;

  constructor(private http: HttpClient) {}

  loadConfig(): Promise<void> {
    return firstValueFrom(
      this.http.get('/config/app.config.json')
    ).then(config => {
      this.config = config;
   //   console.log('✅ App config loaded:', this.config);
    }).catch(err => {
      console.error('❌ Error loading app.config.json:', err);
      return Promise.reject(err);
    });
  }
  
  get apiBaseUrl(): string { return this.config?.apiBaseUrl; }

  get nameOrg(): string {
    return this.config?.nameOrg  ?? ''; 
  }
  get siteUrl(): string {
    return this.config?.siteUrl ?? '';
  }

  get id_org(): number {
    return this.config?.id_org ?? 0;
  }

  get show_fields_card():any {
    return this.config?.show_fields_card ?? {};
  }
}
