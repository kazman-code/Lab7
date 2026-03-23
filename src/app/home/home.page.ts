import { Component } from '@angular/core';
import { IonCard, IonCardContent, IonCardHeader, IonCardSubtitle, IonCardTitle, IonHeader, IonToolbar, IonTitle, IonContent } from '@ionic/angular/standalone';
import { MovieSevice } from '../movie-sevice';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [IonCard, IonCardContent, IonCardHeader, IonCardSubtitle, IonCardTitle,IonHeader, IonToolbar, IonTitle, IonContent],
})
export class HomePage {
  movies: any[] = [];
  constructor(private service: MovieSevice) {}

  ionViewWillEnter(){
    this.service.GetShrekMovieData().subscribe(
      (data) => {
        this.movies = data.search;
        console.log(this.movies)
      }
    );
  }
}
