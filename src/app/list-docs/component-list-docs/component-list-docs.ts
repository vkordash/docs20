import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ChangeDetectorRef } from '@angular/core';
import { DatePipe } from '@angular/common'; 
import { ListDocsInterface } from '../list-docs.interface';
import { ListDocsService } from '../list-docs.service';
import { CardService } from '../../card/card.service';
import { RouterModule } from '@angular/router'; 
import { EventsService } from '../../services/events-service';
import { TypeDocumentsService } from '../../services/type-documents-service'
import { AppConfigService } from '../../services/app-config-service';
import { ComponentOnlyOfficeViewer } from '../../only-office-viewer/component-only-office-viewer/component-only-office-viewer'
import { ComponentFileDownload } from '../../file-download/component-file-download/component-file-download';
import { ComponentFileDownloadLink } from '../../file-download-link/component-file-download-link/component-file-download-link';
import { TableRowCollapseEvent, TableRowExpandEvent } from 'primeng/table';

import * as XLSX from 'xlsx';
import { saveAs } from 'file-saver-es';
import { DecodeHtmlPipe } from '../../pipes/decode-html-pipe';

import { ButtonModule } from 'primeng/button';
import { PaginatorModule } from 'primeng/paginator';
import { TableModule } from 'primeng/table';
import { InputTextModule } from 'primeng/inputtext';
import { ChipModule } from 'primeng/chip';
import { ProgressBarModule } from 'primeng/progressbar';
import { DatePickerModule } from 'primeng/datepicker';
import { SelectModule } from 'primeng/select';

interface ITypeDocuments{
    id: Number;
    name: String;
}

interface IEvents{
    id: Number;
    name: String;
}

interface ITypeEvents{
    id: Number;
    name: String;
}

interface Docss {
  id_card: number;
  num: string;
  title: string;
  date: string;
}

interface ISearch {
    id_menu?: number;    
    num?  : string;
    txt?: string;
    fromDate? : string;    
    toDate? : string;
    typ?: number;
    limit: number;
    offset: number;    
    sortField? : string;
    sortOrder? : number;
    toFile?:number;
    pub_event?:number;        
    pub_type_events?:number;
    pub_type_docs?:number;
  }



@Component({
  selector: 'app-component-list-docs',
  standalone: true,  
  imports: [
    ButtonModule, 
    ProgressBarModule, 
    ChipModule, 
    InputTextModule,
    TableModule, 
    PaginatorModule,
    DatePickerModule,
    SelectModule,
    CommonModule,
    ReactiveFormsModule,
    RouterModule,
    ComponentOnlyOfficeViewer,
    ComponentFileDownload,
    ComponentFileDownloadLink ,
    DecodeHtmlPipe 
  ],
  providers: [DatePipe],
  templateUrl: './component-list-docs.html',
  styleUrls: ['./component-list-docs.scss'],
})


export class ComponentListDocs implements OnInit {
   
  searchForm!: FormGroup;

  name_event: string[] = [];

  first    : number = 0;
  rows     : number = 10;
  totalRecords : number = 0;
  listdocs:  ListDocsInterface[] = [];
   
  loading = false;
  newSearch = true;

  SearchData: ISearch = {
    "limit":10,
    "offset":0,
    "toFile":0
  };

  expandedRows: { [key: string]: boolean } = {};

  
  CardDetails: { [key: number]: any } = {};
  loadingDetails: { [key: number]: boolean } = {};
  pathFile: string = '';
  nameFile: string = '';
  extFile: string = '';
  updateTime: string = '';

  isExpanded: boolean = false;


  PubEvents : IEvents[] = [];
  PubTypeEvents : ITypeEvents[] = [];
  PubTypeDocuments : ITypeDocuments[] = [];

  SelectedEvent?: IEvents;
  SelectedTypeDocument?: ITypeDocuments;

  /*se: number = 0;
  std: number = 0;
  dateParam: string = '';
  txtParams: string = '';
  numParams: string = '';*/


  constructor(
    public config : AppConfigService, 
    private ListDocsService : ListDocsService,  
    private CardService: CardService, 
    private EventsService: EventsService, 
    private TypeDocumentsService: TypeDocumentsService, 
    private route: ActivatedRoute, 
    private router: Router, 
    private fb: FormBuilder, 
    private cd: ChangeDetectorRef,
    private datePipe: DatePipe
  ) {

  //  console.log('constr')
  }

  ngOnInit(): void {
    //  console.log('OnInit');
      console.log(this.config.loadConfig);
      this.loading = true; 
      
      this.route.queryParams.subscribe(params => {
       // this.se= +params['se'] || 0;
       // this.std= +params['std'] || 0;
        //this.dateParam = params['dateRange'] || '';
        //this.txtParams = params['txt'] || '';
        //this.numParams = params['num'] || '';

        this.SearchData.num=params['num'] || '';
        this.SearchData.txt=params['txt'] || '';
        this.SearchData.pub_event = +params['pub_event'] || 0;
        this.SearchData.pub_type_docs =  +params['pub_type_docs'] || 0;


        if (params['dateRange'] ) {
          // Разделяем строку "2023-10-01,2023-10-31" на массив дат
          const dates = params['dateRange'] .split(',');
          if (dates.length === 2) {
            const dateRangeValue = [new Date(dates[0]), new Date(dates[1])];
            Object.assign(this.SearchData, {
              fromDate: dateRangeValue[0].toISOString().split('T')[0],
              toDate: dateRangeValue[1].toISOString().split('T')[0]
            });
          } else {
            delete this.SearchData.fromDate;
            delete this.SearchData.toDate;
          }
        }
        
        console.log('QueryParams: ', this.SearchData );
        //const num = params['num']; 
        //const dateRange = params['dateRange']; 
        //const txt = params['txt'];
        //const SelectedTypeDocument = params['SelectedTypeDocument'];
        //const SelectedEvent = params['SelectedEvent'];        
        //this.initForm(params);   
        

        this.initForm();   
        if (this.newSearch) {
          this.getDataEvents();      
        }      
        else {
          this.getData(); 
        }
      });


    
  }   

  /*initForm(){
    this.searchForm = this.fb.group({
      num: [''],
      dateRange: [null],
      txt: [''],
      SelectedTypeDocument: [null],
      SelectedEvent: [null]
    });
  }*/

  // Принимаем параметры для инициализации значений по умолчанию
  initForm(): void {
  //  console.log('initForm');
    

    let dateRangeValue = null;

    /*if (this.dateParam) {
      // Разделяем строку "2023-10-01,2023-10-31" на массив дат
      //const dates = this.dateParam.split(',');
      const dates = this.dateParam.split(',');
      if (dates.length === 2) {
        dateRangeValue = [new Date(dates[0]), new Date(dates[1])];
      }
    }*/

    if (this.SearchData.fromDate && this.SearchData.toDate) {
      dateRangeValue = [new Date(this.SearchData.fromDate), new Date(this.SearchData.toDate)];
    }
    
    this.searchForm = this.fb.group({
      num: [this.SearchData.num || ''],
      dateRange: [dateRangeValue || null],
      txt: [this.SearchData.txt || ''],
      SelectedTypeDocument: [null],
      SelectedEvent: [null]
    });

      this.searchForm.get('dateRange')?.valueChanges.subscribe(value => {
          if (value === null) {
            this.onDateCleared();
          }
        });

    

    if (this.SearchData.pub_event!=0) { 
          this.SelectedEvent = this.PubEvents.find(e => e.id === this.SearchData.pub_event); 
          if (this.SelectedEvent) {
            this.searchForm.get('SelectedEvent')?.setValue(this.SelectedEvent);
          }
        }

    if (this.SearchData.pub_type_docs!=0) { 
          this.SelectedTypeDocument = this.PubTypeDocuments.find(e => e.id === this.SearchData.pub_type_docs); 
          if (this.SelectedTypeDocument) {
            this.searchForm.get('SelectedTypeDocument')?.setValue(this.SelectedTypeDocument);
          }
        } 
    
    

    this.getCnt();
  }

  getDataEvents(): void {        
    this.EventsService.getData({})
      .subscribe(data => {
        this.PubEvents = data; 
        if (this.SearchData.pub_event!=0) { 
          this.SelectedEvent = this.PubEvents.find(e => e.id === this.SearchData.pub_event); 
          if (this.SelectedEvent) {
            this.searchForm.get('SelectedEvent')?.setValue(this.SelectedEvent);
          }
        }
        this.cd.detectChanges();
        this.getDataTypeDocuments(); 
        console.log(data);
      });      
  }

  getDataTypeDocuments(): void {        
    this.TypeDocumentsService.getData({})
      .subscribe(data => {
        this.PubTypeDocuments = data;
        if (this.SearchData.pub_type_docs!=0) { 
          this.SelectedTypeDocument = this.PubTypeDocuments.find(e => e.id === this.SearchData.pub_type_docs); 
          if (this.SelectedTypeDocument) {
            this.searchForm.get('SelectedTypeDocument')?.setValue(this.SelectedTypeDocument);
          }
        } 
        console.log(data);
        this.cd.detectChanges(); 
        this.getCnt();         
      });      
  }    
   
  getData(): void { 
    const filteredParams = Object.fromEntries(
      Object.entries(this.SearchData).filter(([_, value]) => value != null && value !== '')
    );       
    this.ListDocsService.getData(filteredParams)
      .subscribe(data => {
        this.listdocs = data;  
        this.loading = false;
        this.cd.detectChanges();            
      });      
  }
  
  getCnt() : void {
      const filteredParams = Object.fromEntries(
        Object.entries(this.SearchData).filter(([_, value]) => value != null && value !== '')
      ); 
      this.ListDocsService.getCnt(filteredParams)
      .subscribe(cnt => {
        this.totalRecords = cnt; 
        this.first = 0;
        this.newSearch = false;
        this.cd.detectChanges();
        this.getData();        
      });
   }
  
  onPageChange(event : any) {
    this.rows = event.rows;
    this.SearchData.limit = event.rows;
    this.first = event.first; 
    this.SearchData.offset = event.first;
    this.getData();    
  }
 
  set_name_event(s:any){
    this.name_event[0]=s.name_event;
    const foundItem = this.PubEvents.find(item => item.id === s);
    this.searchForm.patchValue({
      SelectedEvent: foundItem  
    });
    this.newSearch = true;
    this.onSearch();
  }

  set_type_doc(s:any){
    const foundItem = this.PubTypeDocuments.find(item => item.id === s);
    this.searchForm.patchValue({
      SelectedTypeDocument: foundItem  
    });
    this.newSearch = true;
    this.onSearch();
  }

  chipRemove(){
    //this.name_menu = [];
    if (this.SearchData.id_menu) delete(this.SearchData.id_menu);
    this.onSearch();  
  }

toggleRow(id_card: number, expanded: boolean) {
    this.loadingDetails[id_card] = true;
   if (!expanded) {
    // Раскрываем строку и загружаем данные
    this.CardService.getAttach({'id':id_card}).subscribe(detail => {
    this.CardDetails[id_card] = [...detail];
    this.loadingDetails[id_card] = false;
    this.expandedRows[id_card] = true;
    this.cd.detectChanges();
    });
  } else {
    // Сворачиваем строку
    this.expandedRows[id_card] = false;
    delete this.expandedRows[id_card];
    this.loadingDetails[id_card] = false;
    this.cd.detectChanges();
  }
}

showDialog(file:any){
  this.pathFile = file.fullpath;
  this.nameFile = file.fullname;
  this.extFile = file.ext;
  this.updateTime = Date.now().toString();     
}

onSearch(): void{


    const range = this.searchForm.get('dateRange')?.value; // [Date, Date]
    let dateQuery = null;

    if (range && range[0] && range[1]) {
      // Форматируем в YYYY-MM-DD
      const start = range[0].toISOString().split('T')[0];
      const end = range[1].toISOString().split('T')[0];
      dateQuery = `${start},${end}`;
    }

    // 2. Формируем объект параметров
    const queryAllParams = {
      num: this.searchForm.value.num || null,
      txt: this.searchForm.value.txt || null,
      dateRange: dateQuery,
      // Если p-select возвращает объект, берем только его ID
      pub_type_docs: this.searchForm.value.SelectedTypeDocument?.id || null,
      pub_event: this.searchForm.value.SelectedEvent?.id || null
    };
    
    console.log(queryAllParams);

    const queryParams = Object.fromEntries(
      Object.entries(queryAllParams).filter(([_, value]) => value != null && value !== '')
    );

    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: queryParams,
    //  queryParamsHandling: 'merge' // Сохраняем остальные фильтры
    });

    /*this.loading = true;
    this.SearchData.offset = 0;
    this.newSearch = true;   
    
    const formData = this.searchForm.value;
    
    this.SearchData.num=formData.num;
    this.SearchData.txt=formData.txt;
 
    if (Array.isArray(formData.dateRange) && formData.dateRange.length === 2) {
      const [from, to] = formData.dateRange;
      Object.assign(this.SearchData, {
        fromDate: from.toISOString().split('T')[0],
        toDate: to.toISOString().split('T')[0]
      });
    } else {
      delete this.SearchData.fromDate;
      delete this.SearchData.toDate;
    }

    this.SearchData.pub_event = formData.SelectedEvent?.id ?? 0;
    this.SearchData.pub_type_docs = formData.SelectedTypeDocument?.id ?? 0;

    this.getCnt();*/

  }

  onDateCleared():void{
    delete this.SearchData.fromDate;
    delete this.SearchData.toDate;
    this.onSearch();
  }

  onClearForm(): void {
    this.searchForm.reset({
      num: '',
      dateRange: null,
      txt: '',
      SelectedTypeDocument: null,
      SelectedEvent: null     
    });
    this.onSearch();
  }

  onExportXLSX(): void{
    var _rows = this.SearchData.limit;
    this.SearchData.limit=0;
    
    var _first = this.SearchData.offset;
    this.SearchData.offset=0;

    this.ListDocsService.getData(this.SearchData)
      .subscribe({        
         next: (data) => {          
          console.log(data);
          const worksheet: XLSX.WorkSheet = XLSX.utils.json_to_sheet(data);
          const workbook: XLSX.WorkBook = {
            Sheets: { 'Дані': worksheet },
            SheetNames: ['Дані']
          };

          const excelBuffer: any = XLSX.write(workbook, {
            bookType: 'xlsx',
            type: 'array'
          });

          const blob: Blob = new Blob([excelBuffer], {
            type: 'application/octet-stream'
          });

          saveAs(blob, this.getFileNameWithDateAndTime('Docs','xlsx'));



          this.SearchData.limit = _rows;
          this.SearchData.offset = _first;

          this.loading = false; 
          this.SearchData.toFile=0;  
        },
        error: (err) => {
          console.error('❌ Помилка при завантаженні даних', err);
          this.loading = false; 
          this.SearchData.toFile=0;  
        }                
    }); 
  }

  onExportJSON(): void{
    var _rows = this.SearchData.limit;
    this.SearchData.limit=0;
    
    var _first = this.SearchData.offset;
    this.SearchData.offset=0;

    this.ListDocsService.getData(this.SearchData)
      .subscribe({        
         next: (data) => {
          console.log(data);
          const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
          const url = window.URL.createObjectURL(blob);

          const a = document.createElement('a');
          a.href = url;
          a.download = this.getFileNameWithDateAndTime('Docs','json');
          a.click();

          window.URL.revokeObjectURL(url);
          this.SearchData.limit = _rows;
          this.SearchData.offset = _first;

          this.loading = false; 
          this.SearchData.toFile=0; 
        },
        error: (err) => {
          console.error('❌ Помилка при завантаженні даних', err);
          this.loading = false; 
          this.SearchData.toFile=0;  
        }                
    });   
  }

  getFileNameWithDateAndTime(nf:string, ef:string): string {
    const now = new Date();
    const date = this.datePipe.transform(now, 'yyyyMMdd_HHmmss'); // Формат: ГГГГММДД_ЧЧММСС
    return `Export_${nf}_${date}.${ef}`;
  }

  onRowExpand(event: TableRowExpandEvent) {
    console.log(event);
  }

  onRowCollapse(event: TableRowCollapseEvent) {
    console.log(event);
  }
}
