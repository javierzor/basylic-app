import {
  Component,
  OnInit
} from '@angular/core';

import {
  ActivatedRoute
} from '@angular/router';

import {
  NavController
} from '@ionic/angular';

import {
  WordpressService
} from '../services/wordpress.service';

@Component({
  selector: 'app-singlepost',
  templateUrl: './singlepost.page.html',
  styleUrls: ['./singlepost.page.scss'],
  standalone: false
})

export class SinglepostPage
implements OnInit {

  post: any = null;

  loading: boolean = true;

  constructor(

    private route: ActivatedRoute,

    private wordpressService:
    WordpressService,

    private navCtrl: NavController

  ) {}

  ngOnInit() {

    const postId =
      this.route.snapshot.paramMap
      .get('id');

    if (postId) {

      this.loadPost(postId);
    }
  }

  loadPost(postId: string) {

    this.loading = true;

    this.wordpressService
    .getPost(postId)
    .subscribe({

      next: (res: any) => {

        let imageUrl =
          'assets/default.png';

        if (
          res._embedded &&
          res._embedded[
            'wp:featuredmedia'
          ] &&
          res._embedded[
            'wp:featuredmedia'
          ][0]
        ) {

          imageUrl =
            res._embedded[
              'wp:featuredmedia'
            ][0].source_url;
        }

        this.post = {

          id: res.id,

          title:
            res.title?.rendered || '',

         content:
  (
    res.content?.rendered || ''
  )

  // ELIMINAR TODAS LAS IMAGENES
  .replace(/<img[^>]*>/gi, '')

  // ELIMINAR FIGURES VACIOS
  .replace(/<figure[^>]*>[\s\S]*?<\/figure>/gi, ''),

          date: res.date,

          image: imageUrl
        };

        this.loading = false;
      },

      error: (err) => {

        console.log(err);

        this.loading = false;
      }
    });
  }

  back() {

    this.navCtrl.back();
  }
}