import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { AppConfigService } from '../services/app-config-service';

@Injectable({
  providedIn: 'root'
})
export class CardService {
  
  private url:string = '';
 
  httpOptions = {
    headers: new HttpHeaders({ 'Content-Type': 'application/json' })
  };

  constructor(private http: HttpClient, private config : AppConfigService) { 
     this.url = this.config.apiBaseUrl;  
  }

    getAttach(params:any): Observable<any> {
      let x = this.http.get<any>(this.url+"/pub_docs/attach",{ params });
      return x;
    }

    getData(id:number): Observable<any> {
      let x = this.http.get<any>(this.url+"/pub_docs/card?id="+id);
      return x;
    }


}
