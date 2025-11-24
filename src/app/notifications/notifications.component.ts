import { Component, inject, OnInit } from '@angular/core';
import {IonHeader, IonItem,IonContent,IonList,IonIcon,IonLabel,IonBadge } from '@ionic/angular/standalone';
import {ModalController} from '@ionic/angular';
import { NgFor, NgIf } from '@angular/common';


export interface NotificationItem {
id: string | number;
icon?: string; // ionicon name
title: string;
message?: string;
time?: string; // e.g. '2h', 'Nov 20'
unread?: boolean;
count?: number; // for badges
}
@Component({
  selector: 'app-notifications',
  templateUrl: './notifications.component.html',
  styleUrls: ['./notifications.component.scss'],
  imports:[IonHeader,IonItem,IonContent,IonList,IonIcon,IonLabel,IonBadge,NgFor,NgIf],
  providers:[ModalController ]
})
export class NotificationsComponent  implements OnInit {
  modalController=inject(ModalController);
  notifications: NotificationItem[] = [
{ id: 1, icon: 'pi-envelope', title: 'New message from Asha', message: 'Hey — check the details', time: '2h', unread: true, count: 1 },
{ id: 2, icon: 'pi-comments', title: 'Group: Project X', message: 'Standup at 10 AM', time: 'Yesterday', unread: false },
{ id: 3, icon: 'pi-star', title: 'Achievement unlocked', message: 'You hit 100% on tests', time: 'Nov 20', unread: true, count: 3 }
];
  constructor() { }

  ngOnInit() {}
  back(){
    this.modalController.dismiss();
  }
  openNotification(n: NotificationItem, index: number) {
// simple default behaviour: mark read and emit
if (n.unread) {
n.unread = false;
if (n.count) n.count = 0;
}
}
}
