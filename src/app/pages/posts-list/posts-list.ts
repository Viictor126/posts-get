// Import Component decorator to define this as an Angular component
import { Component } from '@angular/core';
// Import RouterLink directive to enable navigation between routes
import { RouterLink } from '@angular/router';
// Import Observable for handling asynchronous data streams
import { Observable } from 'rxjs';
// Import Post interface to define the Post object structure
import { Post } from '../../models/post';
// Import PostsService to access post data from the API
import { PostsService } from '../../services/posts';
// Import AsyncPipe to handle Observable subscriptions in templates
import { AsyncPipe } from '@angular/common';

// Decorator that marks this class as a component with configuration
@Component({
  // Selector used to reference this component in HTML (e.g., <app-posts-list></app-posts-list>)
  selector: 'app-posts-list',
  // Import modules and directives this component uses
  imports: [RouterLink, AsyncPipe],
  // Path to the HTML template file for this component
  templateUrl: './posts-list.html',
  // Path to the CSS stylesheet for this component
  styleUrl: './posts-list.css',
})
export class PostsListComponent {
  // Observable property that holds a stream of Post objects
  // The ! (non-null assertion) indicates this will be initialized in the constructor
  posts$!: Observable<Post[]>;

  // Constructor that injects the PostsService dependency
  constructor(private postsService: PostsService) {
    // Initialize the posts$ Observable by calling the getAll() method from PostsService
    // This triggers the HTTP GET request to fetch all posts from the API
    this.posts$ = this.postsService.getAll();
  }
}