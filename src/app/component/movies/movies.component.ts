import { Component, OnInit } from '@angular/core';
import { FormControl } from '@angular/forms';
import { debounceTime, distinctUntilChanged, switchMap } from 'rxjs';
import { Imovies, Root, } from 'src/app/model/movies';
import { MoviesService } from 'src/app/services/movies.service';

@Component({
  selector: 'app-movies',
  templateUrl: './movies.component.html',
  styleUrls: ['./movies.component.scss']
})
export class MoviesComponent implements OnInit {
  search : FormControl = new FormControl
  moviesArr : Imovies[] = []
movie: any;
  constructor(
    private _movies : MoviesService
  ) { }

  ngOnInit(): void {
    this.fetchMovies()
    this.getSearchMovies()
  }

  fetchMovies()  {
    this._movies.fetchMovies()
      .subscribe({
        next : res => {
          this.moviesArr = res.results
        }
      })
  }
  getSearchMovies(){
    this.search.valueChanges
      .pipe (
        debounceTime(500),
        distinctUntilChanged(),
        switchMap((val : string) => {
          return this._movies.fetchSearchMovies(val)
        })
      )
        .subscribe((res : Root) => {
          this.moviesArr = res.results
        })
       
    
    // .subscribe((val : string) => {
      //    this._movies.fetchSearchMovies(val)
      //    .subscribe ({
      //     next : res => {
      //       this.moviesArr = res.results
      //     }
      //    })
         
      // })
  }
}
