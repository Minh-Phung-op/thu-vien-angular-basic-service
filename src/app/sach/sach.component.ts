import { Component, OnInit } from '@angular/core';
import { ConfirmationService, MessageService } from 'primeng/api';
import { forkJoin } from 'rxjs';
import { SachService } from '../services/sach.service';
import { TheLoaiService } from '../services/the-loai.service';
import { TacGiaService } from '../services/tac-gia.service';

export interface Sach {
  sachId: number;
  tenSach: string;
  namXuatBan: number;
  soLuongTon: number;
  giaThue: number;
  theLoaiId: number;
  tenTheLoai: string;
  danhSachTacGia?: { hoTen: string, tacGiaId: number }[];
}

@Component({
  selector: 'app-sach',
  templateUrl: './sach.component.html',
  styleUrls: ['./sach.component.scss'],
  providers: [ConfirmationService, MessageService]
})
export class SachComponent implements OnInit {
  sachs: Sach[] = [];
  loading = false;
  saving = false;
  displayDialog = false;
  submitted = false;
  isEditing = false;
  searchText = '';
  totalRecords = 0;
  filterTheLoai: number | null = null;

  theLoaiOptions: any[] = [];
  tacGiaOptions: any[] = [];
  selectedTacGiaIds: number[] = [];
  editItem: Partial<Sach> = {};

  get dialogTitle(): string {
    return this.isEditing ? 'Chỉnh sửa Sách' : 'Thêm Sách Mới';
  }

  constructor(
    private sachService: SachService,
    private theLoaiService: TheLoaiService,
    private tacGiaService: TacGiaService,
    private confirmationService: ConfirmationService,
    private messageService: MessageService
  ) { }

  ngOnInit(): void {
    forkJoin({
      theLoais: this.theLoaiService.getAll(),
      tacGias: this.tacGiaService.getAll()
    }).subscribe(({ theLoais, tacGias }) => {
      this.theLoaiOptions = theLoais;
      this.tacGiaOptions = tacGias;
      console.log('Thể loại:', this.theLoaiOptions);
      console.log('Tác giả:', this.tacGiaOptions);
      this.load();
    });
  }

  load(): void {
    this.loading = true;
    this.sachService.getAll().subscribe({
      next: data => {
        this.sachs = data;
        this.totalRecords = data.length;
        this.loading = false;
        this.applyFilter();
        console.log("sách: ", this.sachs);

      },
      error: () => { this.loading = false; }
    });
  }

  applyFilter(): void {
    let filtered = [...this.sachs];
    if (this.searchText.trim()) {
      const q = this.searchText.toLowerCase();
      filtered = filtered.filter(s => s.tenSach.toLowerCase().includes(q));
    }
    if (this.filterTheLoai) {
      filtered = filtered.filter(s => s.theLoaiId === this.filterTheLoai);
    }
    this.totalRecords = filtered.length;
  }

  onSearch(): void { this.applyFilter(); }

  openDialog(item?: Sach): void {
    console.log('Mở dialog với item:', item);
    this.submitted = false;
    this.isEditing = !!item;
    this.editItem = item ? { ...item } : {};
    this.selectedTacGiaIds = item?.danhSachTacGia?.map(tg => tg.tacGiaId) ?? [];
    if (item?.tenTheLoai) {
      const found = this.theLoaiOptions.find(
        tl => tl.tenTheLoai === item.tenTheLoai
      );

      this.editItem.theLoaiId = found?.theLoaiId;
    }
    this.displayDialog = true;
  }

  closeDialog(): void {
    this.displayDialog = false;
    this.editItem = {};
    this.selectedTacGiaIds = [];
  }

  save(): void {
    this.submitted = true;
    if (!this.editItem.tenSach?.trim() || !this.editItem.theLoaiId) return;

    this.saving = true;
    const payload = { ...this.editItem, TacGiaIds: this.selectedTacGiaIds };
    const obs = this.isEditing
      ? this.sachService.update(this.editItem.sachId!, payload as any)
      : this.sachService.create(payload as any);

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

  confirmDelete(item: Sach): void {
    this.confirmationService.confirm({
      message: `Xoá sách "<strong>${item.tenSach}</strong>"?`,
      header: 'Xác nhận xoá',
      accept: () => {
        this.sachService.delete(item.sachId).subscribe({
          next: () => {
            this.messageService.add({ severity: 'success', summary: 'Đã xoá', detail: 'Xoá thành công' });
            this.load();
          }
        });
      }
    });
  }
}