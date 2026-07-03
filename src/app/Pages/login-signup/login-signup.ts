import { Component } from '@angular/core';
import { NgIf } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';


@Component({
  selector: 'app-login-signup',
  imports: [NgIf, FormsModule],
  templateUrl: './login-signup.html',
  styleUrl: './login-signup.css',
}) 
export class LoginSignup {
  activeform : 'login' | 'register' = 'login';
  toggleForm(form: 'login' | 'register'){ 
    this.activeform=form;
  }

  //classes ke object
  registerObj:registerModel=new registerModel();
  loginObj:loginModel=new loginModel();

  //alert show krane ke liye,or router dashboard pr le jane ke liye
  constructor(private _snackbar:MatSnackBar, private _route: Router){}

  // local storage mei data save + binding
  registerForm(){
    const localuser=localStorage.getItem('users');
    console.log(JSON.parse(localuser!));
    if(localuser!=null){
      const users=JSON.parse(localuser);
      // ← Duplicate check
      const isAlreadyExist=users.find((user:registerModel)=>user.user_name == this.registerObj.user_name || user.email == this.registerObj.email)

      if(isAlreadyExist!=undefined){
        this._snackbar.open('User already exist','close');
        return;
      }
      users.push(this.registerObj);
      localStorage.setItem('users',JSON.stringify(users));
    }
    else{
      const users=[];
      users.push(this.registerObj);
      localStorage.setItem('users',JSON.stringify(users));
    }
    this._snackbar.open('User Register Successfullly','close');
  }

  //login form ki biding
  loginForm(){
    const localuser=localStorage.getItem('users');
    console.log(JSON.parse(localuser!));
    if(localuser!=null){
      const users=JSON.parse(localuser);
      const isUserExist=users.find((user:registerModel)=> user.user_name == this.loginObj.user_name && user.email == this.loginObj.email && user.password == this.loginObj.password)
      if(isUserExist!=undefined){
        this._snackbar.open('Login Successfully','close');
        localStorage.setItem('loggedUser',JSON.stringify(isUserExist));
         this._route.navigateByUrl('main/dashboard');
      }
      else{
        this._snackbar.open('Invalid user')
      }
    }
  }
}

export class registerModel{
  first_name:string;
  last_name:string;
  user_name:string;
  email:string;
  password:string;

    constructor(){
      this.first_name="";
      this.last_name="";
      this.user_name="";
      this.email="";
      this.password="";
    }
}

export class loginModel{
  user_name:string;
  email:string;
  password:string;

  constructor(){
    this.user_name="";
    this.email="";
    this.password="";
  }
}
