import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { AppConfigService } from '../services/app-config-service';

@Injectable({
  providedIn: 'root'
})
export class CardService {
  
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

  
    getAttach(params:any): Observable<any> {
      let x = this.http.get<any>(this.url+"/card/attach", this.getHttpOptions(params));
      return x;
    }

    getData(id:number): Observable<any> {
      let x = this.http.get<any>(this.url+"/card?id="+id, this.getHttpOptions(null));
      return x;
    }

    getParentCard(id:number): Observable<any> {
      let x = this.http.get<any>(this.url+"/parrent_card?id="+id, this.getHttpOptions(null));
      return x;
    }

    getChildrenCards(id:number): Observable<any> {
      let x = this.http.get<any>(this.url+"/children_cards?id="+id, this.getHttpOptions(null));
      return x;
    }

}
