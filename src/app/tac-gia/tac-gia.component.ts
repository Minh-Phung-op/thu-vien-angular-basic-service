import { Component, OnInit } from '@angular/core';
import { ConfirmationService, MessageService } from 'primeng/api';
import { TacGiaService } from '../services/tac-gia.service';
import { formatDate } from '@angular/common';

export interface TacGia {
  tacGiaId: number;
  hoTen: string;
  quocTich?: string;
  ngaySinh?: Date;
}

@Component({
  selector: 'app-tac-gia',
  templateUrl: './tac-gia.component.html',
  styleUrls: ['./tac-gia.component.scss'],
  providers: [ConfirmationService, MessageService]
})
export class TacGiaComponent implements OnInit {
  tacGias: TacGia[] = [];
  allTacGias: TacGia[] = [];
  loading = false;
  saving = false;
  displayDialog = false;
  submitted = false;
  isEditing = false;
  searchText = '';
  totalRecords = 0;

  editItem: Partial<TacGia> = {};

  get dialogTitle(): string {
    return this.isEditing ? 'Chỉnh sửa Tác Giả' : 'Thêm Tác Giả Mới';
  }

  constructor(
    private tacGiaService: TacGiaService,
    private confirmationService: ConfirmationService,
    private messageService: MessageService
  ) { }

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading = true;
    this.tacGiaService.getAll().subscribe({
      next: data => {
        this.allTacGias = data;
        this.tacGias = data;
        this.totalRecords = data.length;
        this.loading = false;
      },
      error: () => {
        this.messageService.add({ severity: 'error', summary: 'Lỗi', detail: 'Không thể tải dữ liệu' });
        this.loading = false;
      }
    });
  }

  onSearch(): void {
    const q = this.searchText.toLowerCase().trim();
    if (!q) {
      this.tacGias = this.allTacGias;
      this.totalRecords = this.allTacGias.length;
      return;
    }
    this.tacGias = this.allTacGias.filter(t =>
      t.hoTen.toLowerCase().includes(q) ||
      t.quocTich?.toLowerCase().includes(q)
    );
    this.totalRecords = this.tacGias.length;
  }

  getInitials(name?: string): string {
    if (!name) return '?';
    return name.split(' ').map(w => w[0]).slice(-2).join('').toUpperCase();
  }

  openDialog(item?: TacGia): void {
    this.submitted = false;
    this.isEditing = !!item;
    this.editItem = item
      ? { ...item, ngaySinh: item.ngaySinh ? new Date(item.ngaySinh) : undefined }
      : {};
    this.displayDialog = true;
  }

  closeDialog(): void {
    this.displayDialog = false;
    this.editItem = {};
  }

  save(): void {
    this.submitted = true;
    if (!this.editItem.hoTen?.trim()) return;
    const payload = {
      ...this.editItem,
      ngaySinh: this.editItem.ngaySinh
        ? formatDate(this.editItem.ngaySinh, 'yyyy-MM-dd', 'en-US')
        : null
    };

    this.saving = true;
    const obs = this.isEditing
      ? this.tacGiaService.update(this.editItem.tacGiaId!, payload)
      : this.tacGiaService.create(payload);

    obs.subscribe({
      next: () => {
        this.messageService.add({
          severity: 'success',
          summary: 'Thành công',
          detail: this.isEditing ? 'Cập nhật thành công' : 'Thêm mới thành công'
        });
        this.saving = false;
        this.closeDialog();
        this.load();
      },
      error: (err) => {
        console.log('🔥 API Error full:', err);

        console.log('📌 Status:', err.status);
        console.log('📌 Message:', err.message);

        console.log('📌 Backend response body:', err.error);
        this.messageService.add({
          severity: 'error',
          summary: 'Lỗi',
          detail: err.error?.message || 'Thao tác thất bại'
        });
        this.saving = false;
      }
    });
  }

  confirmDelete(item: TacGia): void {
    this.confirmationService.confirm({
      message: `Bạn có chắc muốn xoá tác giả "<strong>${item.hoTen}</strong>" không?`,
      header: 'Xác nhận xoá',
      accept: () => this.delete(item)
    });
  }

  delete(item: TacGia): void {
    this.tacGiaService.delete(item.tacGiaId).subscribe({
      next: () => {
        this.messageService.add({ severity: 'success', summary: 'Đã xoá', detail: 'Xoá thành công' });
        this.load();
      },
      error: (err) => {
        console.log('🔥 API Error full:', err);

        console.log('📌 Status:', err.status);
        console.log('📌 Message:', err.message);

        console.log('📌 Backend response body:', err.error);
        this.messageService.add({ severity: 'error', summary: 'Lỗi', detail: 'Xoá thất bại' });
      }
    });
  }
}