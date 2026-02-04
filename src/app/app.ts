// Import Component decorator to define this as an Angular component
import { Component } from '@angular/core';
// Import CommonModule for common Angular directives (ngIf, ngFor, etc.)
import { CommonModule } from '@angular/common';
// Import Observable for handling asynchronous data streams
import { Observable } from 'rxjs';
// Import AsyncPipe to handle Observable subscriptions in templates
import { AsyncPipe } from '@angular/common';
// Import PostsService to access post data from the API
import { PostsService } from './services/posts';
// Import Post interface to define the Post object structure
import { Post } from './models/post';
// Import RouterOutlet to display routed components in the template
import { RouterOutlet } from '@angular/router';

// Decorator that marks this class as a component with configuration
@Component({
  // Selector used as the root component in the HTML (e.g., <app-root></app-root>)
  selector: 'app-root',
  // Set to true to indicate this component is standalone (doesn't need NgModule)
  standalone: true,
  // Import modules and directives this component uses
  imports: [CommonModule, AsyncPipe, RouterOutlet],
  // Path to the HTML template file for this component
  templateUrl: 'app.html',
})
// Export the AppComponent class as the main root component of the application
export class AppComponent {
  // Observable property that holds a stream of Post objects
  // This is used for subscribing to post data from the API
  posts$: Observable<Post[]>;

  // Constructor that injects the PostsService dependency
  constructor(private postsService: PostsService) {
    // Initialize the posts$ Observable by calling the getAll() method from PostsService
    // This triggers the HTTP GET request to fetch all posts from the API
    this.posts$ = this.postsService.getAll();
  }
}