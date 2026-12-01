import { Component, computed, inject } from '@angular/core';
import { RecordListItem } from '../record-list-item/record-list-item';
import { RecordEvent } from '../shared/models/record-event';
import { RecordService } from '../services/record';
import { SavedService } from '../services/saved';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RecordListItem, RouterLink],
  selector: 'app-record-list',
  styleUrl: './record-list.css',
  templateUrl: './record-list.html',
})
export class RecordList {
  private recordService = inject(RecordService);
  private savedService = inject(SavedService);

  protected recordList = this.recordService.recordList;

  protected savedRecords = computed(() =>
    this.recordList().filter((record) => this.savedService.isSaved(record.collectionId)),
  );

  protected rockRecordCount = this.recordService.rockRecordCount;
  protected recordsWithYear = this.recordService.recordsWithYear;
  protected isLoading = this.recordService.isLoading;
  protected error = this.recordService.error;

  handleRecordEvent(event: RecordEvent): void {
    if (event.action === 'deleted') {
      this.recordService.removeRecord(event.id);
    }
  }
}
