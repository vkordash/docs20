import { Component, OnInit  } from '@angular/core';
import { AppConfigService } from '../../services/app-config-service';
import { ButtonModule } from 'primeng/button';


@Component({
  selector: 'app-component-header',
  imports: [ButtonModule],
  templateUrl: './component-header.html',
  styleUrl: './component-header.scss',
  
})
export class ComponentHeader implements OnInit{
	
  nameOrg: string='';

  dark:string = 'my-app-dark';
  element: any;

  constructor (public config: AppConfigService) {
    this.element = document!.querySelector('html');
    this.dark = localStorage.getItem('dark') || '';
    if (this.dark!=='')
      this.element.classList.add(this.dark);
  }
  
 
  ngOnInit() {
  //  console.log(this.config);
    this.nameOrg = this.config.nameOrg;
  }

  toggleDarkMode() {
      this.element.classList.toggle('my-app-dark');
      this.dark = this.element.classList.contains('my-app-dark') ? 'my-app-dark' : ''
      localStorage.setItem('dark', this.dark);  
    }
} 