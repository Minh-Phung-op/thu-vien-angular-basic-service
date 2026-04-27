import { Component, OnInit } from '@angular/core';
import { ConfirmationService, MessageService } from 'primeng/api';
import { TheLoaiService } from '../services/the-loai.service';

export interface TheLoai {
  theLoaiId: number;
  tenTheLoai: string;
  moTa?: string;
}

@Component({
  selector: 'app-the-loai',
  templateUrl: './the-loai.component.html',
  styleUrls: ['./the-loai.component.scss'],
  providers: [ConfirmationService, MessageService]
})
export class TheLoaiComponent implements OnInit {
  theLoais: TheLoai[] = [];
  loading = false;
  saving = false;
  displayDialog = false;
  submitted = false;
  isEditing = false;
  searchText = '';
  totalRecords = 0;

  editItem: Partial<TheLoai> = {};

  get dialogTitle(): string {
    return this.isEditing ? 'Chỉnh sửa Thể Loại' : 'Thêm Thể Loại Mới';
  }

  constructor(
    private theLoaiService: TheLoaiService,
    private confirmationService: ConfirmationService,
    private messageService: MessageService
  ) {}

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading = true;
    this.theLoaiService.getAll().subscribe({
      next: data => {
        this.theLoais = data;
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
    if (!this.searchText.trim()) {
      this.load();
      return;
    }
    const q = this.searchText.toLowerCase();
    this.theLoaiService.getAll().subscribe(data => {
      this.theLoais = data.filter(x =>
        x.tenTheLoai.toLowerCase().includes(q) || x.moTa?.toLowerCase().includes(q)
      );
      this.totalRecords = this.theLoais.length;
    });
  }

  openDialog(item?: TheLoai): void {
    this.submitted = false;
    this.isEditing = !!item;
    this.editItem = item ? { ...item } : {};
    this.displayDialog = true;
  }

  closeDialog(): void {
    this.displayDialog = false;
    this.editItem = {};
  }

  save(): void {
    this.submitted = true;
    if (!this.editItem.tenTheLoai?.trim()) return;

    this.saving = true;
    const obs = this.isEditing
      ? this.theLoaiService.update(this.editItem.theLoaiId!, this.editItem as TheLoai)
      : this.theLoaiService.create(this.editItem as TheLoai);

    obs.subscribe({
      next: () => {
        this.messageService.add({
          severity: 'success', summary: 'Thành công',
          detail: this.isEditing ? 'Cập nhật thành công' : 'Thêm mới thành công'
        });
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

  confirmDelete(item: TheLoai): void {
    this.confirmationService.confirm({
      message: `Bạn có chắc muốn xoá thể loại "<strong>${item.tenTheLoai}</strong>" không?`,
      header: 'Xác nhận xoá',
      accept: () => this.delete(item)
    });
  }

  delete(item: TheLoai): void {
    this.theLoaiService.delete(item.theLoaiId).subscribe({
      next: () => {
        this.messageService.add({ severity: 'success', summary: 'Đã xoá', detail: 'Xoá thành công' });
        this.load();
      },
      error: () => {
        this.messageService.add({ severity: 'error', summary: 'Lỗi', detail: 'Xoá thất bại' });
      }
    });
  }
}