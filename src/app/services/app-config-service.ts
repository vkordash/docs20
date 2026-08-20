import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AppConfigService {

  private config: any;

  constructor(private http: HttpClient) {}

  /*loadConfig(): Promise<void> {
    return firstValueFrom(
      this.http.get('./config/app.config.json')
    ).then(config => {
      this.config = config;
      console.log('✅ App config loaded:', this.config);
    }).catch(err => {
      console.error('❌ Error loading app.config.json:', err);
      return Promise.reject(err);
    });
  }*/
  
  async loadConfig() {

    try {
      // 1. Считываем локальный конфиг
      const localConfig = await firstValueFrom(
        this.http.get<any>('/config/app.config.json')
      );
      
      console.log(localConfig.apiBaseUrl);

      // 2. Делаем запрос на внешний домен, используя данные (если нужно) или просто по ссылке
      const preferData = await firstValueFrom(
        //this.http.get(`${localConfig.apiBaseUrl}/prefer/gr/?id=0`)         
        this.http.get(`${localConfig.apiBaseUrl}/prefer/`)         
      );

      /*const preferCard = await firstValueFrom(
        this.http.get(`${localConfig.apiBaseUrl}/prefer/gr/?id=0`)         
      );*/
      console.log(preferData);
      this.config = preferData;
      this.config.apiBaseUrl = localConfig.apiBaseUrl;
      //this.config.card = null;   
      //this.config.footer = null;
      // this.config.oo = null;     
      console.log('Конфигурация загружена:', this.config);
      console.log('Соціальні мережі:', this.config.socnets);
      console.log('Пошук:', this.config.search);
      console.log('Експорт:', this.config.exports);
    } catch (error) {
      console.error('Ошибка при загрузке конфигурации:', error);
    }
  }

  get apiBaseUrl(): string { return this.config?.apiBaseUrl; }

  get nameOrg(): string {
    return this.config.main.org_name  ?? ''; 
  }
  get siteUrl(): string {
    return this.config?.main.siteUrl ?? '';
  }

  isSocnet(key:string): boolean {
    // Достаем значение из объекта socnets
    const value = this.config?.socnets?.[key];
  
    // Строго проверяем, равно ли значение строке "true" или булеву true
    return value === 'true' || value === true;
  }

  isFooter(key:string): boolean {
    // Достаем значение из объекта socnets
    const value = this.config?.footer?.[key];
  
    // Строго проверяем, равно ли значение строке "true" или булеву true
    return value === 'true' || value === true;
  }

  isContacts(key:string): boolean {
    // Достаем значение из объекта socnets
    const value = this.config?.contacts?.[key];
  
    // Строго проверяем, равно ли значение строке "true" или булеву true
    return value === 'true' || value === true;
  }

  isSearch(key:string): boolean {
    // Достаем значение из объекта socnets
    const value = this.config?.search?.[key];
  
    // Строго проверяем, равно ли значение строке "true" или булеву true
    return value === 'true' || value === true;
  }
  
  isExports(key:string): boolean {
    // Достаем значение из объекта socnets
    const value = this.config?.exports?.[key];
  
    // Строго проверяем, равно ли значение строке "true" или булеву true
    return value === 'true' || value === true;
  }

  get id_org(): number {
    return this.config?.id_org ?? 0;
  }

  get show_fields_card():any {
    return this.config?.show_fields_card ?? {};
  }
}
