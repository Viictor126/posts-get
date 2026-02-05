// Import AsyncPipe to handle Observable subscriptions in templates
import { AsyncPipe } from '@angular/common';
// Import Component decorator to define this as an Angular component
import { Component } from '@angular/core';
// Import ActivatedRoute to access route parameters and RouterLink for navigation
import { ActivatedRoute, RouterLink, Router } from '@angular/router';
// Import Observable and switchMap operator for handling asynchronous operations
import { Observable, switchMap } from 'rxjs';
// Import Post interface to define the Post object structure
import { Post } from '../../models/post';
// Import PostsService to fetch individual post data
import { PostsService } from '../../services/posts';
// Import PostsListComponent for potential reuse in this component
import { PostsListComponent } from "../posts-list/posts-list";

// Decorator that marks this class as a component with configuration
@Component({
  // Selector used to reference this component in HTML
  selector: 'app-post-detail',
  // Import modules and directives this component uses
  imports: [RouterLink, AsyncPipe],
  // Path to the HTML template file for this component
  templateUrl: './post-detail.html',
  // Path to the CSS stylesheet for this component
  styleUrl: './post-detail.css',
})
export class PostDetailComponent {
  // Observable property that holds a stream containing a single Post object
  // The ! (non-null assertion) indicates this will be initialized in the constructor
  post$!: Observable<Post>;

  // Constructor that injects ActivatedRoute and PostsService dependencies
  constructor(
    // ActivatedRoute provides access to the current route's parameters
    private route: ActivatedRoute,
    // PostsService provides methods to fetch post data from the API
    private postsService: PostsService
    // Router to navigate programmatically
    , private router: Router
  ) {
    // Initialize post$ Observable by extracting the ID from route parameters and fetching the post
    this.post$ = this.route.paramMap.pipe(
      // switchMap operator: extracts route parameters and switches to a new Observable
      // It cancels the previous request if a new parameter change occurs
      switchMap(params => {
        // Extract the 'id' parameter from the route URL and convert it to a number
        const id = Number(params.get('id'));
        // Call PostsService.getById() to fetch the post with this specific ID from the API
        // This returns an Observable<Post> that will emit the post data
        return this.postsService.getById(id);
      })
    );
  }

  deletePost(id: number) {
    const ok = confirm('¿Seguro que quieres borrar este post?');
    if (!ok) return;

    this.postsService.delete(id).subscribe({
      next: () => this.router.navigate(['/posts']),
      error: (e) => console.error('Error borrando:', e),
    });
  }
}
