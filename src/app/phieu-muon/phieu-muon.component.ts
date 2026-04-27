import { Component, OnInit } from '@angular/core';
import { ConfirmationService, MessageService } from 'primeng/api';
import { forkJoin } from 'rxjs';
import { PhieuMuonService } from '../services/phieu-muon.service';
import { DocGiaService } from '../services/doc-gia.service';
import { SachService } from '../services/sach.service';

export interface PhieuMuon {
  phieuMuonId: number;
  docGiaId: number;
  sachId: number;
  ngayMuon: Date;
  ngayHenTra: Date;
  ngayTraThuc?: Date;
  trangThai: 'DangMuon' | 'DaTraDung' | 'QuaHan';
  docGia?: { hoTen: string };
  sach?: { tenSach: string };
}

@Component({
  selector: 'app-phieu-muon',
  templateUrl: './phieu-muon.component.html',
  styleUrls: ['./phieu-muon.component.scss'],
  providers: [ConfirmationService, MessageService]
})
export class PhieuMuonComponent implements OnInit {
  allPhieuMuons: PhieuMuon[] = [];
  phieuMuons: PhieuMuon[] = [];
  loading = false;
  saving = false;
  displayDialog = false;
  submitted = false;
  isEditing = false;
  searchText = '';
  filterTrangThai: string | null = null;

  docGiaOptions: any[] = [];
  sachOptions: any[] = [];

  trangThaiOptions = [
    { label: 'Đang mượn', value: 'DangMuon' },
    { label: 'Đã trả đúng hạn', value: 'DaTraDung' },
    { label: 'Quá hạn', value: 'QuaHan' }
  ];

  editItem: Partial<PhieuMuon> = {};

  get dialogTitle(): string {
    return this.isEditing ? 'Chỉnh sửa Phiếu Mượn' : 'Tạo Phiếu Mượn Mới';
  }

  constructor(
    private phieuMuonService: PhieuMuonService,
    private docGiaService: DocGiaService,
    private sachService: SachService,
    private confirmationService: ConfirmationService,
    private messageService: MessageService
  ) {}

  ngOnInit(): void {
    forkJoin({
      docGias: this.docGiaService.getAll(),
      sachs: this.sachService.getAll()
    }).subscribe(({ docGias, sachs }) => {
      this.docGiaOptions = docGias;
      this.sachOptions = sachs;
      this.load();
    });
  }

  load(): void {
    this.loading = true;
    this.phieuMuonService.getAll().subscribe({
      next: data => {
        this.allPhieuMuons = data;
        this.loading = false;
        console.log("Phieu mươn: ", data);
        
        this.applyFilter();
      },
      error: () => { this.loading = false; }
    });
  }

  applyFilter(): void {
    let filtered = [...this.allPhieuMuons];
    if (this.searchText.trim()) {
      const q = this.searchText.toLowerCase();
      filtered = filtered.filter(p =>
        p.docGia?.hoTen.toLowerCase().includes(q) ||
        p.sach?.tenSach.toLowerCase().includes(q)
      );
    }
    if (this.filterTrangThai) {
      filtered = filtered.filter(p => p.trangThai === this.filterTrangThai);
    }
    this.phieuMuons = filtered;
  }

  onSearch(): void { this.applyFilter(); }

  countByStatus(status: string): number {
    return this.allPhieuMuons.filter(p => p.trangThai === status).length;
  }

  getTrangThaiLabel(status: string): string {
    return this.trangThaiOptions.find(o => o.value === status)?.label ?? status;
  }

  getTrangThaiSeverity(status: string): string {
    const map: Record<string, string> = { DangMuon: 'info', DaTraDung: 'success', QuaHan: 'danger' };
    return map[status] ?? 'info';
  }

  isOverdue(item: PhieuMuon): boolean {
    return !item.ngayTraThuc && new Date() > new Date(item.ngayHenTra);
  }

  getInitials(name?: string): string {
    if (!name) return '?';
    return name.split(' ').map(w => w[0]).slice(-2).join('').toUpperCase();
  }

  openDialog(item?: PhieuMuon): void {
    this.submitted = false;
    this.isEditing = !!item;
    this.editItem = item
      ? {
          ...item,
          ngayMuon: new Date(item.ngayMuon),
          ngayHenTra: new Date(item.ngayHenTra),
          ngayTraThuc: item.ngayTraThuc ? new Date(item.ngayTraThuc) : undefined
        }
      : { ngayMuon: new Date(), trangThai: 'DangMuon' };
    this.displayDialog = true;
  }

  closeDialog(): void {
    this.displayDialog = false;
    this.editItem = {};
  }

  save(): void {
    this.submitted = true;
    if (!this.editItem.docGiaId || !this.editItem.sachId || !this.editItem.ngayMuon || !this.editItem.ngayHenTra) return;

    this.saving = true;
    const obs = this.phieuMuonService.create(this.editItem as PhieuMuon);

    obs.subscribe({
      next: () => {
        this.messageService.add({ severity: 'success', summary: 'Thành công',
          detail: this.isEditing ? 'Cập nhật thành công' : 'Tạo phiếu thành công' });
        this.saving = false;
        this.closeDialog();
        this.load();
      },
      error: () => {
        this.messageService.add({ severity: 'error', summary: 'Lỗi', detail: 'Thao tác thất bại' });
        this.saving = false;
      }
    });
  }

  // confirmReturn(item: PhieuMuon): void {
  //   this.confirmationService.confirm({
  //     message: `Xác nhận <strong>${item.docGia?.hoTen}</strong> đã trả sách "<strong>${item.sach?.tenSach}</strong>"?`,
  //     header: 'Xác nhận trả sách',
  //     icon: 'pi pi-replay',
  //     accept: () => {
  //       const updated = { ...item, ngayTraThuc: new Date(), trangThai: 'DaTraDung' as const };
  //       this.phieuMuonService.update(item.phieuMuonId, updated).subscribe({
  //         next: () => {
  //           this.messageService.add({ severity: 'success', summary: 'Đã ghi nhận', detail: 'Trả sách thành công' });
  //           this.load();
  //         }
  //       });
  //     }
  //   });
  // }

  confirmDelete(item: PhieuMuon): void {
    this.confirmationService.confirm({
      message: `Xoá phiếu mượn #${item.phieuMuonId}?`,
      header: 'Xác nhận xoá',
      accept: () => {
        this.phieuMuonService.delete(item.phieuMuonId).subscribe({
          next: () => {
            this.messageService.add({ severity: 'success', summary: 'Đã xoá', detail: 'Xoá thành công' });
            this.load();
          }
        });
      }
    });
  }
}