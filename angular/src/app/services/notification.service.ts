import { Injectable } from '@angular/core';
import { io, Socket } from 'socket.io-client';
import { Subject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class NotificationService {

  private socket?: Socket;
  private newNotificationSubject = new Subject<any>();

  newNotification$ = this.newNotificationSubject.asObservable();

  connect(parentId: string) {
    if (this.socket) return;

    this.socket = io('http://localhost:3007', {
      transports: ['websocket'],
      withCredentials: true
    });

    this.socket.on('connect', () => {
      console.log('🔌 Connected:', this.socket?.id);
      this.socket?.emit('registerParent', parentId);
    });

    this.socket.on('notification', (notif) => {
      console.log("📥 NEW realtime notification:", notif);
      this.newNotificationSubject.next(notif);
    });
  }

  disconnect() {
    this.socket?.disconnect();
    this.socket = undefined;
    this.socket = io('http://localhost:3007');

  }
}
