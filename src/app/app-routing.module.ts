import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TheLoaiComponent } from './the-loai/the-loai.component';
import { SachComponent } from './sach/sach.component';
import { TacGiaComponent } from './tac-gia/tac-gia.component';
import { DocGiaComponent } from './doc-gia/doc-gia.component';
import { PhieuMuonComponent } from './phieu-muon/phieu-muon.component';
import { PhieuPhatComponent } from './phieu-phat/phieu-phat.component';

const routes: Routes = [
  { path: '', redirectTo: 'the-loai', pathMatch: 'full' },
  { path: 'the-loai', component: TheLoaiComponent }, // /the-loai
  { path: 'sach', component: SachComponent }, // /sach
  { path: 'tac-gia', component: TacGiaComponent }, // /tac-gia
  { path: 'doc-gia', component: DocGiaComponent }, // /doc-gia
  { path: 'phieu-muon', component: PhieuMuonComponent }, // /phieu-muon
  { path: 'phieu-phat', component: PhieuPhatComponent }, // /phieu-phat
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
