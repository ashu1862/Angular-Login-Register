import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { Router } from '@angular/router';

@Component({
  selector: 'app-layout',
  imports: [RouterOutlet, RouterLink],
  templateUrl: './layout.html',
  styleUrl: './layout.css',
})
export class Layout {
  loggedUser: any;
  constructor(private _router:Router){
    const localUser = localStorage.getItem('loggedUser')
  
    if(localUser!=null){
      this.loggedUser=JSON.parse(localUser);
    }
  }
  onLogOut(){
    localStorage.removeItem('loggedUser');
    this._router.navigateByUrl('/login-signup');
  }
}
