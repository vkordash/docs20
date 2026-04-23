import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { AppConfigService } from '../../services/app-config-service';
import { DialogModule } from 'primeng/dialog';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-component-only-office-viewer',
  imports: [DialogModule, CommonModule],
  standalone: true,   
  templateUrl: './component-only-office-viewer.html',
  styleUrl: './component-only-office-viewer.scss'
})
export class ComponentOnlyOfficeViewer  implements OnChanges {
  @Input() fileUrl!: string;
  @Input() fileName!: string;
  @Input() fileExt!: string;
  @Input() updateTime!: string;

  

  Editor ?: any ;  
  isDialog: boolean = false;
  loading: boolean = false;

  constructor (private configApp: AppConfigService) {}

  ngOnChanges(changes: SimpleChanges): void {
    console.log(changes);
    //if (changes['fileUrl'] || changes['fileName']) {
    if (changes['updateTime']) {
      if (this.fileUrl && this.fileName) {
        this.loadFileAndOpenDialog();
      }
    }
  }

  private async loadFileAndOpenDialog(): Promise<void> {
    

    this.loading = true;

    try {    
      this.isDialog = true;
      // Даем p-dialog время отрендериться перед инициализацией редактора
      setTimeout(() => this.initEditor(), 100);
    } catch (error) {
      console.error('Ошибка при загрузке файла:', error);
    } finally {
      this.loading = false;
    }
  }

  private initEditor(): void {
    const container = document.getElementById('onlyoffice-editor');
    if (!container) return;

    // Сброс предыдущего редактора
    container.innerHTML = '';

    //const fileType = this.getFileExtension(this.fileName);
    const documentType = this.getDocumentType(this.fileExt);

     var config = {
      document: {
        title: this.fileName,
        url: this.configApp.siteUrl+this.fileUrl,
        fileType: this.fileExt,
        key: this.generateKey(Date.now()+this.fileUrl), // ключ уникальный
        permissions: {
          edit: false,
          download: false,
          print: false,
          comment: false,
          copy: false
        }
      },
      documentType: documentType,
      editorConfig:{
        mode: 'view',
      }, 
      height: "800px",
      width: "100%",
    };

    console.log(config);
    // @ts-ignoren
    this.Editor = new DocsAPI.DocEditor('onlyoffice-editor', config);
  }

  private generateKey(url: string): string {
    const unique = Math.random().toString(36).substring(2, 8);
    return btoa(url + unique).substring(0, 20);
  }

  /*private getDocumentType(extension: string): 'text' | 'spreadsheet' | 'pdf' {
    const textTypes = ['doc', 'docx', 'odt', 'rtf', 'txt'];
    const spreadsheetTypes = ['xls', 'xlsx', 'ods', 'csv'];
    const pdfTypes = ['pdf'];

    if (textTypes.includes(extension)) {
      return 'text';
    } else if (spreadsheetTypes.includes(extension)) {
      return 'spreadsheet';
    } else if (pdfTypes.includes(extension)) {
      return 'pdf'; // <- ONLYOFFICE v7+ поддерживает просмотр PDF
    } else {
      return 'text'; // по умолчанию
    }
  }*/

  private getDocumentType(extension: string): 'word' | 'cell' | 'slide' | 'pdf' | 'diagram' {
  const ext = extension.toLowerCase();

  const types = {
      word: ['doc', 'docx', 'docm', 'dot', 'dotx', 'dotm', 'odt', 'ott', 'rtf', 'txt', 'html', 'htm', 'md', 'fb2', 'epub', 'pages'],
      cell: ['xls', 'xlsx', 'xlsm', 'xlt', 'xltx', 'xltm', 'xlsb', 'ods', 'ots', 'csv', 'numbers', 'et', 'ett'],
      slide: ['ppt', 'pptx', 'pptm', 'pot', 'potx', 'potm', 'pps', 'ppsx', 'ppsm', 'odp', 'otp', 'key', 'dps', 'dpt'],
      pdf: ['pdf', 'oxps', 'xps', 'djvu'],
      diagram: ['vsdx', 'vsdm', 'vssx', 'vssm', 'vstx', 'vstm']
    };

    if (types.cell.includes(ext)) return 'cell';
    if (types.slide.includes(ext)) return 'slide';
    if (types.pdf.includes(ext)) return 'pdf';
    if (types.diagram.includes(ext)) return 'diagram';
    
    // По умолчанию 'word' (включает docx, txt, md и т.д.)
    return 'word';
  }
  onHide(){
    console.log('Hide');
    this.Editor.destroy();
  }

  showDialog(){
    if (this.fileUrl && this.fileName) {
        this.loadFileAndOpenDialog();
        this.isDialog=true;
    }    
  }
}