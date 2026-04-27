import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

// PrimeNG Modules (v13)
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { InputTextareaModule } from 'primeng/inputtextarea';
import { InputNumberModule } from 'primeng/inputnumber';
import { DropdownModule } from 'primeng/dropdown';
import { MultiSelectModule } from 'primeng/multiselect';
import { CalendarModule } from 'primeng/calendar';
import { DialogModule } from 'primeng/dialog';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { ToastModule } from 'primeng/toast';
import { TagModule } from 'primeng/tag';
import { AvatarModule } from 'primeng/avatar';
import { CardModule } from 'primeng/card';
import { TooltipModule } from 'primeng/tooltip';
import { CheckboxModule } from 'primeng/checkbox';
import { RippleModule } from 'primeng/ripple';
import { MessageService, ConfirmationService } from 'primeng/api';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { TheLoaiComponent } from './the-loai/the-loai.component';
import { SachComponent } from './sach/sach.component';
import { DocGiaComponent } from './doc-gia/doc-gia.component';
import { TacGiaComponent } from './tac-gia/tac-gia.component';
import { PhieuMuonComponent } from './phieu-muon/phieu-muon.component';
import { PhieuPhatComponent } from './phieu-phat/phieu-phat.component';

@NgModule({
  declarations: [
    AppComponent,
    TheLoaiComponent,
    SachComponent,
    DocGiaComponent,
    TacGiaComponent,
    PhieuMuonComponent,
    PhieuPhatComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule, // BẮT BUỘC cho PrimeNG animations
    HttpClientModule,
    FormsModule,
    // PrimeNG
    TableModule,
    ButtonModule,
    InputTextModule,
    InputTextareaModule,
    InputNumberModule,
    DropdownModule,
    MultiSelectModule,
    CalendarModule,
    DialogModule,
    ConfirmDialogModule,
    ToastModule,
    TagModule,
    AvatarModule,
    CardModule,
    TooltipModule,
    CheckboxModule,
    RippleModule,
  ],
  providers: [
    MessageService,
    ConfirmationService,
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
