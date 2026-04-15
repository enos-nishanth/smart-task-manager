import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, interval } from 'rxjs';
import { switchMap } from 'rxjs/operators';
import { ApiService } from './api.service';
import { Notification } from '../models/notification.model';

@Injectable({
  providedIn: 'root',
})
export class NotificationService {
  private notificationsSubject = new BehaviorSubject<Notification[]>([]);
  public notifications$ = this.notificationsSubject.asObservable();

  constructor(private api: ApiService) {
    this.startPolling();
  }

  private startPolling(): void {
    interval(60000)
      .pipe(
        switchMap(() => this.api.get<Notification[]>('/notifications'))
      )
      .subscribe((notifications) => {
        this.notificationsSubject.next(notifications);
      });
  }

  getNotifications(): Observable<Notification[]> {
    return this.api.get<Notification[]>('/notifications');
  }

  markAsRead(id: string): Observable<void> {
    return this.api.patch<void>(`/notifications/${id}/read`, {});
  }

  deleteNotification(id: string): Observable<void> {
    return this.api.delete<void>(`/notifications/${id}`);
  }
}