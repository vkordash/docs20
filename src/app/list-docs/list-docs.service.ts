import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { AppConfigService } from '../services/app-config-service';

@Injectable({
  providedIn: 'root'
})
export class ListDocsService {

  private url: string = '';

  constructor(private http: HttpClient, private config: AppConfigService) { 
    this.url = this.config.apiBaseUrl;  
  }

  /**
   * Динамически генерирует заголовки для каждого запроса,
   * чтобы всегда считывать актуальный путь из адресной строки.
   */
  private getHttpOptions(params: any) {
    const pathSegments = window.location.pathname.split('/').filter(Boolean);
    const currentCatalog = pathSegments.length > 0 ? pathSegments[0] : 'rootDir';
    console.log(currentCatalog);
    return {
      headers: new HttpHeaders({
        'Content-Type': 'application/json',
        'X-Project-Catalog': currentCatalog
      }),
      params: params // Передаем входящие query-параметры
    };
  }

  getData(params: any): Observable<any> {
    // ТЕПЕРЬ ИСПРАВЛЕНО: Передаем сгенерированные опции, содержащие и headers, и params
    return this.http.get<any>(`${this.url}/list-docs/`, this.getHttpOptions(params));    
  }

  getCnt(params: any): Observable<any> {    
    // ТЕПЕРЬ ИСПРАВЛЕНО: Передаем сгенерированные опции, содержащие и headers, и params
    return this.http.get<any>(`${this.url}/list-docs/cnt`, this.getHttpOptions(params));
  } 
}