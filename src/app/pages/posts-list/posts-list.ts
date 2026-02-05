// Import Component decorator to define this as an Angular component
import { Component } from '@angular/core';
// Import RouterLink directive to enable navigation between routes
import { RouterLink } from '@angular/router';
// Import Observable for handling asynchronous data streams
import { Observable, combineLatest, map, startWith } from 'rxjs';
// Import Post interface to define the Post object structure
import { Post } from '../../models/post';
// Import PostsService to access post data from the API
import { PostsService } from '../../services/posts';
// Import AsyncPipe to handle Observable subscriptions in templates
import { AsyncPipe } from '@angular/common';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

// Decorator that marks this class as a component with configuration
@Component({
  // Selector used to reference this component in HTML (e.g., <app-posts-list></app-posts-list>)
  selector: 'app-posts-list',
  // Import modules and directives this component uses
  imports: [RouterLink, AsyncPipe, ReactiveFormsModule],
  // Path to the HTML template file for this component
  templateUrl: './posts-list.html',
  // Path to the CSS stylesheet for this component
  styleUrl: './posts-list.css',
})
export class PostsListComponent {
  // Observable property that holds a stream of Post objects
  // The ! (non-null assertion) indicates this will be initialized in the constructor
  posts$!: Observable<Post[]>;

  searchControl = new FormControl('', { nonNullable: true });
  userIdControl = new FormControl<number | null>(null);
  sortControl = new FormControl<'id-asc' | 'id-desc' | 'title-asc' | 'title-desc'>(
    'id-asc',
    { nonNullable: true }
  );

  filteredPosts$!: Observable<Post[]>;

  
  // Constructor that injects the PostsService dependency
  constructor(private postsService: PostsService) {
    // Initialize the posts$ Observable by calling the getAll() method from PostsService
    // This triggers the HTTP GET request to fetch all posts from the API
    this.posts$ = this.postsService.getAll();
    this.filteredPosts$ = combineLatest([
      this.posts$,
      this.searchControl.valueChanges.pipe(startWith(this.searchControl.value)),
      this.userIdControl.valueChanges.pipe(startWith(this.userIdControl.value)),
      this.sortControl.valueChanges.pipe(startWith(this.sortControl.value)),
    ]).pipe(
      map(([posts, term, userId, sort]) => {
        const q = term.trim().toLowerCase();

        const filtered = posts.filter(p => {
          const matchesText =
            !q || (p.title + ' ' + p.body).toLowerCase().includes(q);

          const matchesUser =
            userId === null || p.userId === userId;

          return matchesText && matchesUser;
        });

        const sorted = [...filtered];
        sorted.sort((a, b) => {
          switch (sort) {
            case 'title-asc':
              return a.title.localeCompare(b.title);
            case 'title-desc':
              return b.title.localeCompare(a.title);
            case 'id-desc':
              return b.id - a.id;
            default:
              return a.id - b.id;
          }
        });

        return sorted;
      })
    );
  }
  clear() {
    this.searchControl.setValue('');
    this.userIdControl.setValue(null);
    this.sortControl.setValue('id-asc');
  }
}