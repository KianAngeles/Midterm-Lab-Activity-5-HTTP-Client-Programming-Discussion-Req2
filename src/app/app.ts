import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Httpclient } from './httpclient';
import { User } from './user.modal';
import { Post } from './post.modal';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('http-client-demo');

  httpusers: User[] = [];
  posts: Post[] = [];

  constructor(private httpClient: Httpclient) {}

  ngOnInit(): void {
    this.httpClient.getUsersRemotely().subscribe((data: User[]) => {
      this.httpusers = data;
    });

    this.httpClient.getPostsRemotely().subscribe((data: Post[]) => {
      this.posts = data.slice(0, 5);
    });
  }
}
