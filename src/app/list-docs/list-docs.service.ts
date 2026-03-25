import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { AppConfigService } from '../services/app-config-service';

@Injectable({
  providedIn: 'root'
})
export class ListDocsService {

  private url:string = '';
 
  httpOptions = {
    headers: new HttpHeaders({ 'Content-Type': 'application/json' })
  };

  constructor(private http: HttpClient, private config : AppConfigService) { 
     this.url = this.config.apiBaseUrl;  
  }

  getData(params:any): Observable<any> {
    //let x = this.http.get<any>(this.url+"/list-docs",{ params });
    let x = this.http.get<any>(this.url+"/list-docs/",{ params });
    return x;
  }

  getCnt(params:any): Observable<any> {    
    //let x = this.http.get<any>(this.url+"/list-docs/cnt",{ params });
    let x = this.http.get<any>(this.url+"/list-docs/cnt",{ params });
    return x;
  }
}