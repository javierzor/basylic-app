
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable()
export class WordpressService {

  public wp_org: boolean = true;

  mainUrl: string = 'https://basylic.com/wp-json/wp/v2/';

  constructor(private http: HttpClient) {}

  public getPosts(page: number): any {

    return this.http.get(
      this.mainUrl +
      'posts?_embed&status=publish&page=' +
      page
    );
  }

  public getPostsByCat(
    categoryName: string,
    page: number
  ): any {

    return this.http.get(
      this.mainUrl +
      'posts?_embed&status=publish&categories=' +
      categoryName +
      '&page=' +
      page
    );
  }

  public getCategories(): any {

    return this.http.get(
      this.mainUrl +
      'categories?orderby=count&order=desc'
    );
  }

  public search(
    searchStr: string,
    page: number
  ): any {

    return this.http.get(
      this.mainUrl +
      'posts?_embed&status=publish&search=' +
      searchStr +
      '&page=' +
      page
    );
  }

  public getPost(postId: string): any {

    return this.http.get(
      this.mainUrl +
      'posts/' +
      postId +
      '?_embed'
    );
  }
}

