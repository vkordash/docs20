import { Component, OnInit  } from '@angular/core';
import { AppConfigService } from '../../services/app-config-service';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-component-footer',
  imports: [],
  templateUrl: './component-footer.html',
  styleUrl: './component-footer.scss'
})
export class ComponentFooter implements OnInit{

  FooterContent: any = {};

  //dark:string = 'my-app-dark';
  //element: any;

  constructor (public config: AppConfigService) {
   /* this.element = document!.querySelector('html');
    this.dark = localStorage.getItem('dark') || '';
    if (this.dark!=='')
      this.element.classList.add(this.dark);*/
  }

  ngOnInit() {
  //  console.log(this.config);
    this.FooterContent = this.config.isFooter ;
  }
}
