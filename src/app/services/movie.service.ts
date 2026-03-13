import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})

export class MovieService {
  
  private api = 'https://www.omdbapi.com/'
  private apiKey = '8a5888ac'

  constructor(private http: HttpClient) {}

  searchMovies(title: string, page:number) {
    return this.http.get(`${this.api}?apikey=${this.apiKey}&s=${title}&page=${page}`);
  }

  getMovieDetail(id:string){
    return this.http.get(`${this.api}?apikey=${this.apiKey}&i=${id}`)
  }
}
 