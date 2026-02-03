import {NgModule, provideBrowserGlobalErrorListeners} from '@angular/core';
import {BrowserModule} from '@angular/platform-browser';

import {AppRoutingModule} from './app-routing-module';
import {App} from './app';
import {MaterialModule} from './material/material-module';
import {HttpClient, provideHttpClient} from '@angular/common/http';
import {DashboardModule} from './pages/dashboard/dashboard-module';
import { SideNavComponent } from './pages/side-nav/side-nav.component';
import {AuthModule} from './pages/auth/auth-module';

@NgModule({
  declarations: [
    App,
    SideNavComponent
  ],
  imports: [
    BrowserModule,
    MaterialModule,
    AppRoutingModule,
    DashboardModule,
    AuthModule
  ],
  exports: [MaterialModule],
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideHttpClient()
  ],
  bootstrap: [App]
})
export class AppModule {
}
