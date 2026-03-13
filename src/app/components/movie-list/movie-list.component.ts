import { Component } from '@angular/core';
import { MovieService } from '../../services/movie.service';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { MovieModalComponent } from '../movie-modal/movie-modal.component';
import { MovieCardComponent } from '../movie-card/movie-card.component';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-movie-list',
  templateUrl: './movie-list.component.html',
  styleUrls: ['./movie-list.component.css'],
  standalone: true,
  imports: [MovieCardComponent, CommonModule, FormsModule, MatDialogModule]
})
export class MovieListComponent{
  movies: any[] = [];
  page = 1;
  totalResults = 0;
  totalPages = 0;
  searchText = '';

  constructor(private movieService: MovieService, private dialog: MatDialog) { }

  search() {
    if (!this.searchText || this.searchText.length < 3) {
      this.movies = [];
      return;
    }

    this.page = 1;

    this.movieService.searchMovies(this.searchText, this.page)
      .subscribe((res: any) => {
        if (res.Response === 'True') {
          this.totalResults = Number(res.totalResults);
          this.totalPages = Math.ceil(this.totalResults / 10);
          this.loadPage();
        } else {
          this.movies = [];
        }
      });
  }

  next() {
    if (this.page >= this.totalPages) return;
    this.page++
    this.loadPage()
  }

  prev() {
    if (this.page <= 1) return
    this.page--
    this.loadPage()
  }

  firstPage() {
    if (this.page === 1) {
      return;
    }

    this.page = 1;
    this.loadPage();
  }

  openMovie(id: string) {
    this.movieService.getMovieDetail(id).subscribe((movie: any) => {
      this.dialog.open(MovieModalComponent, {
        width: '500px',
        data: movie,
        panelClass:"movie-dialog"
      });

    });
  }

  loadPage() {

    this.movieService.searchMovies(this.searchText, this.page)
      .subscribe((res: any) => {

        if (res.Response === "True") {

          const filtered = res.Search.filter((movie: any) =>
            movie.Poster &&
            movie.Poster !== "N/A" &&
            movie.Poster !== ""
          );

          if (filtered.length === 0 && this.page < this.totalPages) {
            this.page++;
            this.loadPage();
            return;
          }

          this.movies = filtered;

        } else {
          this.movies = [];
        }

      });

  }


}