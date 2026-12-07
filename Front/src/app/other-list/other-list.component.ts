import { Component, OnInit, Input } from '@angular/core';
import { Subscription } from 'rxjs';
import { Router } from '@angular/router';
import { MatTableDataSource } from '@angular/material/table';
import { DialogComponent } from '../dialog/dialog.component';
import { MatDialog } from '@angular/material/dialog';
import firebase from 'firebase/compat/app';
import { Other } from '../models/other.model';
import { OtherService } from '../other.service';

@Component({
    selector: 'app-other-list',
    templateUrl: './other-list.component.html',
    styleUrls: ['./other-list.component.css'],
    standalone: false
})
export class OtherListComponent implements OnInit {
  others: Other[];
  cats : String[];
  othersSubscription: Subscription;
  catSubscription : Subscription;
  displayedColumns: string[] = ['name', 'categories', 'actions'];
  dataSource ;
  onChange;
  user;
  private authUnsubscribe: () => void;
  @Input() selectedOption : any;
  constructor(private otherService: OtherService, private router: Router,public dialog: MatDialog) {
  }


  ngOnInit() {
    this.user = firebase.auth().currentUser;
    this.authUnsubscribe = firebase.auth().onAuthStateChanged((u) => { this.user = u; });
    this.othersSubscription = this.otherService.othersSubject.subscribe(
      (others: Other[]) => {
        this.others = others;
        this.dataSource = new MatTableDataSource(this.others);
      }
    );

    this.catSubscription = this.otherService.catSubject.subscribe(
      (cats: String[]) => {
        this.dataSource = new MatTableDataSource(this.others);
        this.cats = cats;
        this.cats.forEach(x => {
          this.dataSource.filter = x.trim().toLowerCase();
        })
        
      }
    );
   /* this.onChange = this.selectedOption.subscribe(() => {
      this.catFilter();
 })*/
    this.otherService.emitOthers();
  }

  onNewOther() {
    this.router.navigate(['/addPoem'], { queryParams: { prose: 'true' } });
  }

  onDeleteOther(other : Other){
    this.otherService.removeOther(other);
  }

  onViewOther(id: number) {
    this.router.navigate(['/singleOther', id]);
  }
  
  ngOnDestroy() {
    if (this.authUnsubscribe) { this.authUnsubscribe(); }
    this.othersSubscription?.unsubscribe();
    this.catSubscription?.unsubscribe();
  }

  applyFilter(filterValue: string) {
    this.dataSource = new MatTableDataSource(this.others);
    this.dataSource.filter = filterValue.trim().toLowerCase();

  }

  catFilter(){

    this.dataSource.filter = this.selectedOption.trim().toLowerCase();

  }

  openDialog(other : Other): void {
    const dialogRef = this.dialog.open(DialogComponent, {
      width: '350px',
      data: other
    });

    dialogRef.afterClosed().subscribe(result => {
      if(result==1){
        this.onDeleteOther(other);
      }
    });
  }

}