import { Component, computed, inject, signal } from '@angular/core';
import { RecordListItem } from '../record-list-item/record-list-item';
import { RecordEvent } from '../shared/models/record-event';
import { RecordService } from '../services/record';
import { SavedService } from '../services/saved';
import { RouterLink } from '@angular/router';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  imports: [RecordListItem, RouterLink, MatPaginatorModule],
  selector: 'app-record-list',
  styleUrl: './record-list.css',
  templateUrl: './record-list.html',
})
export class RecordList {
  private recordService = inject(RecordService);
  private savedService = inject(SavedService);
  private snackBar = inject(MatSnackBar);

  protected pageIndex = signal(0);
  protected pageSize = signal(5);

  protected recordList = this.recordService.recordList;

  protected total = computed(() => this.recordList().length);

  protected paginatedRecords = computed(() => {
    const start = this.pageIndex() * this.pageSize();

    return this.recordList().slice(start, start + this.pageSize());
  });

  protected savedRecords = computed(() =>
    this.recordList().filter((record) => this.savedService.isSaved(record.collectionId)),
  );

  protected rockRecordCount = this.recordService.rockRecordCount;
  protected recordsWithYear = this.recordService.recordsWithYear;
  protected isLoading = this.recordService.isLoading;
  protected error = this.recordService.error;

  protected onPage(e: PageEvent): void {
    this.pageIndex.set(e.pageIndex);
    this.pageSize.set(e.pageSize);
  }

  handleRecordEvent(event: RecordEvent): void {
    if (event.action === 'deleted') {
      this.recordService.removeRecord(event.id);
      this.snackBar.open('Record deleted', 'OK', { duration: 2000 });
    }
  }
}
