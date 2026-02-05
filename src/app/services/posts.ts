// Import Injectable decorator to mark this class as a service that can be injected
import { Injectable } from '@angular/core';
// Import HttpClient to make HTTP requests
import { HttpClient } from '@angular/common/http';
// Import Observable for handling asynchronous data streams
import { Observable } from 'rxjs';
// Import Post interface to define the Post object structure
import { Post } from '../models/post';

// Decorator that marks this class as injectable and provides it at the root level
// This means it will be created as a singleton and available throughout the app
@Injectable({ providedIn: 'root' })
export class PostsService {
  // Private constant storing the base URL of the JSON Placeholder API for posts
  private readonly url = 'https://jsonplaceholder.typicode.com/posts';

  // Constructor that injects HttpClient dependency for making HTTP requests
  constructor(private http: HttpClient) {}

  /**
   * Fetches all posts from the API
   * @returns Observable<Post[]> - A stream of Post objects that can be subscribed to
   * This method makes a GET request to the posts endpoint and returns an Observable
   * that emits an array of Post objects when the request completes
   */
  getAll(): Observable<Post[]> {
    // Make a GET request to the URL and cast the response as an array of Posts
    return this.http.get<Post[]>(this.url);
  }

  /**
   * Fetches a single post by its ID
   * @param id - The unique identifier of the post to retrieve
   * @returns Observable<Post> - A stream containing a single Post object
   * This method makes a GET request to a specific post endpoint using the provided ID
   */
  getById(id: number) {
    // Make a GET request to the URL with the specific post ID appended and cast response as Post
    return this.http.get<Post>(`${this.url}/${id}`);
  }
  // Deletes a post by its ID
  delete(id: number) {
    // Make a DELETE request to the URL with the specific post ID appended
    return this.http.delete<void>(`${this.url}/${id}`);
  }
  // Creates a new post
  create(post: Post) {
    // Make a POST request to the URL with the post data in the request body
    return this.http.post<Post>(this.url, post);
  }
  // Updates an existing post by its ID
  update(id: number, post: Post) {
  return this.http.put<Post>(`${this.url}/${id}`, post);
}
}