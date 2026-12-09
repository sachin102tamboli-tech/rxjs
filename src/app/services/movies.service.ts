import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Imovies, Root } from '../model/movies';

@Injectable({
  providedIn: 'root'
})
export class MoviesService {
  private readonly apiConfig = {
    baseUrl: 'https://api.themoviedb.org/3',
    apiKey: '1ab0b6ee06ec01c77561b6ad6e0c1901', // Should come from environment variables
    defaultLanguage: 'en-US'
  }

  private readonly headers = new HttpHeaders({
    "Accept" : "application/json"
  })
  constructor(
    private _http : HttpClient
  ) { }

  fetchMovies() : Observable<Root>{
    let MOVIE_URL = `${this.apiConfig.baseUrl}/movie/popular`
    let params = new HttpParams()
                    .set("api_key", this.apiConfig.apiKey)
                    .set("language", this.apiConfig.defaultLanguage)

    return this._http.get<Root>(MOVIE_URL, {
      params : params,
      headers : this.headers

    })
  }

  fetchSearchMovies(query : string) : Observable<Root>{
    let SEARCH_URL = `${this.apiConfig.baseUrl}/search/movie`
   
    let params = new HttpParams()
                .set("api_key", this.apiConfig.apiKey)
                .set("language", this.apiConfig.defaultLanguage)
                .set("query", query)

      return this._http.get<Root>(SEARCH_URL, {params, headers: this.headers  })          
  }
}

// ?api_key=${this.apiConfig.apiKey}&query=${query}&language=${this.apiConfig.defaultLanguage}