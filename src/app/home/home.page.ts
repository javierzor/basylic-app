import {
  Component,
  ViewChild,
  OnInit
} from '@angular/core';

import {
  IonTabs,
  NavController,
  IonContent
} from '@ionic/angular';

import { Router } from '@angular/router';

import { VariosService } from '../service/varios.service';
import { WordpressService } from '../services/wordpress.service';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
  providers: [WordpressService]
})

export class HomePage implements OnInit {

  @ViewChild('tabs') tabs!: IonTabs;
  @ViewChild(IonContent) content!: IonContent;

  posts: any[] = [];

  page: number = 1;

  loaded: boolean = false;
  loading: boolean = false;

  constructor(
    public navCtrl: NavController,
    public wordpressService: WordpressService,
    public varios: VariosService,
    private router: Router
  ) { }

  ngOnInit() { }

  ionViewWillEnter() {

    this.varios.quereproducir = 'tab1';

    this.posts = [];

    this.loading = false;

    this.page = 1;

    this.loadPosts();
  }

  selectRadio() {

    this.tabs.select('radio');
  }

  loadPosts() {

    this.loading = true;

    this.wordpressService
      .getPosts(this.page)
      .subscribe({

        next: (data: any) => {

          const nuevosPosts: any[] = [];

          for (let res of data) {

            let temporalcontent = '';

            if (res.excerpt?.rendered) {

              temporalcontent =
                res.excerpt.rendered;

            } else if (res.content?.rendered) {

              temporalcontent =
                res.content.rendered;
            }

            temporalcontent = temporalcontent
              .replace(/<[^>]*>/g, ' ')
              .replace(/\n/g, ' ')
              .replace(/\s+/g, ' ')
              .trim();

            // ============================
            // IMAGEN
            // ============================

            let imageUrl = 'assets/default.png';

            if (
              res._embedded &&
              res._embedded['wp:featuredmedia'] &&
              res._embedded['wp:featuredmedia'][0]
            ) {

              imageUrl =
                res._embedded[
                  'wp:featuredmedia'
                ][0].source_url;
            }

            nuevosPosts.push({

              id: res.id,

              title:
                res.title?.rendered || '',

              content: temporalcontent,

              date: res.date,

              image: imageUrl
            });
          }

          this.posts = nuevosPosts;

          this.loading = false;

          this.loaded = true;

          // Scroll arriba
          setTimeout(() => {

            this.content.scrollToTop(300);

          }, 100);
        },

        error: (err) => {

          console.log(err);

          this.loading = false;

          this.loaded = true;

          // Si la página no existe
          if (this.page > 1) {

            this.page--;

          }

          this.varios.presentToast(
            'No hay más publicaciones!'
          );
        }
      });
  }

  // ===================================
  // PAGINA SIGUIENTE
  // ===================================

  nextPage() {

    if (this.loading) return;

    this.page++;

    this.loadPosts();
  }

  // ===================================
  // PAGINA ANTERIOR
  // ===================================

  prevPage() {

    if (this.loading) return;

    if (this.page <= 1) return;

    this.page--;

    this.loadPosts();
  }

  goTo(str: string) {

    this.router.navigate([
      '/singlepost/' + str
    ]);
  }

  goSearch() {

    this.router.navigate([
      '/tabs/search/'
    ]);
  }

  ionViewWillLeave() { }

  ionViewDidLeave() { }
}