import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class MovieSevice {

  constructor(private httpClient: HttpClient) { }

  GetShrekMovieData(): Observable<any> {
    return this.httpClient.get('http://www.omdbapi.com/?apikey=2ee2ed84&s=%27shrek%27');
  }
  
}
