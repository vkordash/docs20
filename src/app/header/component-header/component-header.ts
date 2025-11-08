import { Component, OnInit  } from '@angular/core';
import { AppConfigService } from '../../services/app-config-service';


@Component({
  selector: 'app-component-header',
  imports: [],
  templateUrl: './component-header.html',
  styleUrl: './component-header.scss',
  
})
export class ComponentHeader implements OnInit{
	
  nameOrg: string='';

  constructor (public config: AppConfigService) {
  }
  
 
  ngOnInit() {
    this.nameOrg = this.config.nameOrg;
  }

} 