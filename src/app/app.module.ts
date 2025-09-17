import {NgModule} from '@angular/core';
import {BrowserModule} from '@angular/platform-browser';

import {AppComponent} from './app.component';
import {RegisterComponent} from './register/register.component';
import {LoginComponent} from './login/login.component';
import {provideHttpClient} from '@angular/common/http';

@NgModule({
  imports: [
    BrowserModule,
    AppComponent,
    RegisterComponent,
    LoginComponent
  ],
  providers: [
    AppComponent,
    provideHttpClient()
  ],
})
export class AppModule { }
