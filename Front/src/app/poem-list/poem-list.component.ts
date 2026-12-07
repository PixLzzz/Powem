import { Component, OnInit, Input } from '@angular/core';
import { Poem } from '../models/poem.model';
import { Subscription } from 'rxjs';
import { FirebaseService } from '../firebase.service';
import { Router } from '@angular/router';
import { MatTableDataSource } from '@angular/material/table';
import { DialogComponent } from '../dialog/dialog.component';
import { MatDialog } from '@angular/material/dialog';
import firebase from 'firebase/compat/app';

@Component({
    selector: 'app-poem-list',
    templateUrl: './poem-list.component.html',
    styleUrls: ['./poem-list.component.css'],
    standalone: false
})
export class PoemListComponent implements OnInit {
  poems: Poem[];
  cats : String[];
  poemsSubscription: Subscription;
  catSubscription : Subscription;
  displayedColumns: string[] = ['name', 'categories', 'actions'];
  dataSource ;
  onChange;
  user;
  private authUnsubscribe: () => void;
  @Input() selectedOption : any;
  constructor(private firebaseService: FirebaseService, private router: Router,public dialog: MatDialog) {
  }

  ngOnInit() {
    this.user = firebase.auth().currentUser;
    this.authUnsubscribe = firebase.auth().onAuthStateChanged((u) => { this.user = u; });
    this.poemsSubscription = this.firebaseService.poemsSubject.subscribe(
      (poems: Poem[]) => {
        this.poems = poems;
        this.dataSource = new MatTableDataSource(this.poems);
      }
    );

    this.catSubscription = this.firebaseService.catSubject.subscribe(
      (cats: String[]) => {
        this.dataSource = new MatTableDataSource(this.poems);
        this.cats = cats;
        this.cats.forEach(x => {
          this.dataSource.filter = x.trim().toLowerCase();
        })
        
      }
    );
   /* this.onChange = this.selectedOption.subscribe(() => {
      this.catFilter();
 })*/
    this.firebaseService.emitPoems();
  }

  onNewPoem() {
    this.router.navigate(['/addPoem']);
  }

  onDeletePoem(poem : Poem){
    this.firebaseService.removePoem(poem);
  }

  onViewPoem(id: number) {
    this.router.navigate(['/singlePoem', id]);
  }
  
  ngOnDestroy() {
    if (this.authUnsubscribe) { this.authUnsubscribe(); }
    this.poemsSubscription?.unsubscribe();
    this.catSubscription?.unsubscribe();
  }

  applyFilter(filterValue: string) {
    this.dataSource = new MatTableDataSource(this.poems);
    this.dataSource.filter = filterValue.trim().toLowerCase();

  }

  catFilter(){

    this.dataSource.filter = this.selectedOption.trim().toLowerCase();

  }

  openDialog(poem : Poem): void {
    const dialogRef = this.dialog.open(DialogComponent, {
      width: '350px',
      data: poem
    });

    dialogRef.afterClosed().subscribe(result => {
      if(result==1){
        this.onDeletePoem(poem);
      }
    });
  }

}