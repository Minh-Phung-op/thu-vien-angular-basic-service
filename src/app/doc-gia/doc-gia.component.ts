import { Component, OnInit } from '@angular/core';
import { ConfirmationService, MessageService } from 'primeng/api';
import { DocGiaService } from '../services/doc-gia.service';

export interface DocGia {
  docGiaId: number;
  hoTen: string;
  email?: string;
  soDienThoai?: string;
  ngayDangKy: Date;
}

@Component({
  selector: 'app-doc-gia',
  templateUrl: './doc-gia.component.html',
  styleUrls: ['./doc-gia.component.scss'],
  providers: [ConfirmationService, MessageService]
})
export class DocGiaComponent implements OnInit {
  docGias: DocGia[] = [];
  allDocGias: DocGia[] = [];
  loading = false;
  saving = false;
  displayDialog = false;
  submitted = false;
  isEditing = false;
  searchText = '';
  totalRecords = 0;
  editItem: Partial<DocGia> = {};

  get dialogTitle(): string {
    return this.isEditing ? 'Chỉnh sửa Độc Giả' : 'Thêm Độc Giả Mới';
  }

  constructor(
    private docGiaService: DocGiaService,
    private confirmationService: ConfirmationService,
    private messageService: MessageService
  ) {}

  ngOnInit(): void { this.load(); }

  load(): void {
    this.loading = true;
    this.docGiaService.getAll().subscribe({
      next: data => {
        this.allDocGias = data;
        this.docGias = data;
        this.totalRecords = data.length;
        this.loading = false;
      },
      error: () => { this.loading = false; }
    });
  }

  onSearch(): void {
    const q = this.searchText.toLowerCase();
    this.docGias = this.allDocGias.filter(d =>
      d.hoTen.toLowerCase().includes(q) ||
      d.email?.toLowerCase().includes(q) ||
      d.soDienThoai?.includes(q)
    );
    this.totalRecords = this.docGias.length;
  }

  getInitials(name?: string): string {
    if (!name) return '?';
    return name.split(' ').map(w => w[0]).slice(-2).join('').toUpperCase();
  }

  openDialog(item?: DocGia): void {
    this.submitted = false;
    this.isEditing = !!item;
    this.editItem = item
      ? { ...item, ngayDangKy: new Date(item.ngayDangKy) }
      : { ngayDangKy: new Date() };
    this.displayDialog = true;
  }

  closeDialog(): void {
    this.displayDialog = false;
    this.editItem = {};
  }

  save(): void {
    this.submitted = true;
    if (!this.editItem.hoTen?.trim()) return;

    this.saving = true;
    const obs = this.isEditing
      ? this.docGiaService.update(this.editItem.docGiaId!, this.editItem as DocGia)
      : this.docGiaService.create(this.editItem as DocGia);

    obs.subscribe({
      next: () => {
        this.messageService.add({ severity: 'success', summary: 'Thành công',
          detail: this.isEditing ? 'Cập nhật thành công' : 'Thêm mới thành công' });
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

  confirmDelete(item: DocGia): void {
    this.confirmationService.confirm({
      message: `Xoá độc giả "<strong>${item.hoTen}</strong>"?`,
      header: 'Xác nhận xoá',
      accept: () => {
        this.docGiaService.delete(item.docGiaId).subscribe({
          next: () => {
            this.messageService.add({ severity: 'success', summary: 'Đã xoá', detail: 'Xoá thành công' });
            this.load();
          }
        });
      }
    });
  }
}