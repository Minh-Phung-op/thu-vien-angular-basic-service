import { Component, OnInit } from '@angular/core';
import { ConfirmationService, MessageService } from 'primeng/api';
import { PhieuPhatService } from '../services/phieu-phat.service';
import { PhieuMuonService } from '../services/phieu-muon.service';

export interface PhieuMuonInfo {
  phieuMuonId: number;
  tenDocGia: string ;
  tenSach: string;
}

export interface PhieuPhat {
  phieuPhatId: number;
  phieuMuonId: number;
  soTienPhat: number;
  lyDo?: string;
  daThanhToan: boolean;
  phieuMuon?: PhieuMuonInfo;
}

@Component({
  selector: 'app-phieu-phat',
  templateUrl: './phieu-phat.component.html',
  styleUrls: ['./phieu-phat.component.scss'],
  providers: [ConfirmationService, MessageService]
})
export class PhieuPhatComponent implements OnInit {
  allPhieuPhats: PhieuPhat[] = [];
  phieuPhats: PhieuPhat[] = [];
  loading = false;
  saving = false;
  displayDialog = false;
  submitted = false;
  isEditing = false;
  searchText = '';
  filterThanhToan: boolean | null = null;

  phieuMuonOptions: { label: string; value: number }[] = [];

  thanhToanOptions = [
    { label: 'Đã thanh toán', value: true },
    { label: 'Chưa thanh toán', value: false }
  ];

  editItem: Partial<PhieuPhat> = {};

  get dialogTitle(): string {
    return this.isEditing ? 'Chỉnh sửa Phiếu Phạt' : 'Tạo Phiếu Phạt Mới';
  }

  constructor(
    private phieuPhatService: PhieuPhatService,
    private phieuMuonService: PhieuMuonService,
    private confirmationService: ConfirmationService,
    private messageService: MessageService
  ) {}

  ngOnInit(): void {
    this.loadPhieuMuonOptions();
    this.load();
  }

  loadPhieuMuonOptions(): void {
    this.phieuMuonService.getAll().subscribe({
      next: data => {
        
        this.phieuMuonOptions = data.map(pm => ({
          value: pm.phieuMuonId,
          label: `#${pm.phieuMuonId} — ${pm.tenDocGia ?? '?'} — ${pm.tenSach ?? '?'}`
        }));
        console.log("phieu muon: ", data);
      }
    });
  }

  load(): void {
    this.loading = true;
    this.phieuPhatService.getAll().subscribe({
      next: data => {
        console.log("phieu phat: ", data);
        
        this.allPhieuPhats = data;
        this.loading = false;
        this.applyFilter();
      },
      error: () => {
        this.messageService.add({ severity: 'error', summary: 'Lỗi', detail: 'Không thể tải dữ liệu' });
        this.loading = false;
      }
    });
  }

  applyFilter(): void {
    let filtered = [...this.allPhieuPhats];

    if (this.searchText.trim()) {
      const q = this.searchText.toLowerCase();
      filtered = filtered.filter(p =>
        p.phieuMuonId.toString().includes(q) ||
        p.lyDo?.toLowerCase().includes(q) ||
        p.phieuMuon?.tenDocGia.toLowerCase().includes(q) ||
        p.phieuMuon?.tenSach.toLowerCase().includes(q)
      );
    }

    if (this.filterThanhToan !== null && this.filterThanhToan !== undefined) {
      filtered = filtered.filter(p => p.daThanhToan === this.filterThanhToan);
    }

    this.phieuPhats = filtered;
  }

  onSearch(): void {
    this.applyFilter();
  }

  // Stats
  countUnpaid(): number {
    return this.allPhieuPhats.filter(p => !p.daThanhToan).length;
  }

  countPaid(): number {
    return this.allPhieuPhats.filter(p => p.daThanhToan).length;
  }

  totalFine(): number {
    return this.allPhieuPhats.reduce((sum, p) => sum + (p.soTienPhat ?? 0), 0);
  }

  openDialog(item?: PhieuPhat): void {
    this.submitted = false;
    this.isEditing = !!item;
    this.editItem = item ? { ...item } : { daThanhToan: false };
    this.displayDialog = true;
  }

  closeDialog(): void {
    this.displayDialog = false;
    this.editItem = {};
  }

  save(): void {
    this.submitted = true;
    if (!this.editItem.phieuMuonId || !this.editItem.soTienPhat) return;

    console.log("payload gửi lên:", this.editItem);
    console.log("FINAL PAYLOAD:", JSON.stringify(this.editItem));
    this.saving = true;
    const obs = this.isEditing
      ? this.phieuPhatService.update(this.editItem.phieuPhatId!, this.editItem as PhieuPhat)
      : this.phieuPhatService.create(this.editItem as PhieuPhat);

    obs.subscribe({
      next: () => {
        this.messageService.add({
          severity: 'success',
          summary: 'Thành công',
          detail: this.isEditing ? 'Cập nhật thành công' : 'Tạo phiếu phạt thành công'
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

  markPaid(item: PhieuPhat): void {
    this.confirmationService.confirm({
      message: `Xác nhận phiếu phạt <strong>#${item.phieuPhatId}</strong> đã được thanh toán?`,
      header: 'Xác nhận thanh toán',
      icon: 'pi pi-check-circle',
      accept: () => {
        const updated: PhieuPhat = { ...item, daThanhToan: true };
        this.phieuPhatService.update(item.phieuPhatId, updated).subscribe({
          next: () => {
            this.messageService.add({
              severity: 'success',
              summary: 'Đã ghi nhận',
              detail: 'Thanh toán thành công'
            });
            this.load();
          },
          error: () => {
            this.messageService.add({ severity: 'error', summary: 'Lỗi', detail: 'Cập nhật thất bại' });
          }
        });
      }
    });
  }

  viewPhieuMuon(phieuMuonId: number): void {
    // Điều hướng sang trang PhieuMuon nếu có Router
    // this.router.navigate(['/phieu-muon'], { queryParams: { id: phieuMuonId } });
    this.messageService.add({
      severity: 'info',
      summary: 'Phiếu Mượn',
      detail: `Xem phiếu mượn #${phieuMuonId}`
    });
  }

  confirmDelete(item: PhieuPhat): void {
    this.confirmationService.confirm({
      message: `Bạn có chắc muốn xoá phiếu phạt <strong>#${item.phieuPhatId}</strong> không?`,
      header: 'Xác nhận xoá',
      accept: () => this.delete(item)
    });
  }

  delete(item: PhieuPhat): void {
    this.phieuPhatService.delete(item.phieuPhatId).subscribe({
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