import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { CardService } from '../card.service';
import { CardInterface } from '../card.interface';
import { AppConfigService } from '../../services/app-config-service';
import { DatePipe } from '@angular/common'; 
import { ChangeDetectorRef } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { ComponentOnlyOfficeViewer } from '../../only-office-viewer/component-only-office-viewer/component-only-office-viewer'
import { ComponentFileDownload } from '../../file-download/component-file-download/component-file-download';
import { ComponentFileDownloadLink } from '../../file-download-link/component-file-download-link/component-file-download-link';
import { DecodeHtmlPipe } from '../../pipes/decode-html-pipe';

@Component({
  selector: 'app-component-card',
  imports: [DatePipe,
    DecodeHtmlPipe,
    CommonModule,
    ButtonModule,
    ComponentOnlyOfficeViewer,
    ComponentFileDownload,
    ComponentFileDownloadLink],
  providers: [DatePipe],
  templateUrl: './component-card.html',
  styleUrl: './component-card.scss'
})
export class ComponentCard {

  id_card=0;
  visible = false; 
  
  pathFile: string = '';
  nameFile: string = '';
  extFile: string = '';
  updateTime: string = '';
  
  loading: boolean = false; 
  
  Card : CardInterface={
      id_card :0,
      title :""
  };

  ParentCard : CardInterface | null = null;
  ChildrenCards : CardInterface [] = [];

  show_fields!: {
    issueddate: true,
    validfrom: true,
    validto: true,
    status: true,
    creatorname: false
  };

  constructor(
    private CardService : CardService,
    private router: Router,
    private configApp : AppConfigService,
    private cd: ChangeDetectorRef,
    private route: ActivatedRoute) 
    {}

  ngOnInit(): void {   
      this.show_fields =  this.configApp.show_fields_card; 
      console.log(this.show_fields); 

      // Подписка на queryParams
    this.route.queryParams
      .subscribe(params => {
        this.id_card = params['id'] ?? null;
        if (this.id_card) {
          this.getData();
        }
      });
  }   

  getData(): void {    
    this.CardService.getData(this.id_card)
      .subscribe(data => {
        this.Card = data;  
        this.cd.detectChanges();
        console.log(data);             
      });      
  }

  getParentCard(): void {
    this.CardService.getParentCard(this.id_card)
      .subscribe(data => {
        this.ParentCard = data;  
        this.cd.detectChanges();
        console.log(data);             
      });  
  }

  getChildrenCards():void {
    this.CardService.getChildrenCards(this.id_card)
      .subscribe(data => {
        this.ChildrenCards = data;  
        this.cd.detectChanges();
        console.log(data);             
      });  
  }

  showDialog(file:any){
    //this.pathFile= file.fullpath.replace("https://", "");
    this.pathFile= ""+file.fullpath;
    this.nameFile= ""+file.fullname;
    this.extFile= ""+file.ext; 
    this.updateTime = Date.now().toString(); 
    //this.visible=true;
  }
}
/******************** */

/*@Component({
  selector: 'app-card',
  templateUrl: './card.component.html',
  styleUrl: './card.component.scss'
})
export class CardComponent {
  
  
  
  

  expandedRows: { [key: string]: boolean } = {};

  config: any = {
      document: {
        title: '',
        url: '',
        fileType: '',
        key: 'dsdfdsdfs',
        permissions: {
          edit: false,
          download: false,
          print: false,
          comment: false,
          copy: false
        }
      },
      documentType: 'text',
      editorConfig:{
        mode: 'view',
      }, 
      height: "800px",
      width: "100%",
    }

  DocEditor ?: any ;  
  
  

 

  

  
}*/