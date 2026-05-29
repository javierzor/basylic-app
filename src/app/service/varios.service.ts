import { Injectable } from '@angular/core';
import { ToastController, LoadingController, ModalController } from "@ionic/angular";
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class VariosService {

  isLoading = false;
  isLoadingElMono: boolean = false;
  quereproducir : any;
  loadingmono: any;



  constructor(
    private modalController: ModalController,
    public toastController: ToastController,
    private loadingController: LoadingController,
    private http: HttpClient,
    private router: Router,
  ) {
  }

  async presentToast(msg) {
    const toast = await this.toastController.create({
      message: msg,
      duration: 2000
    });
    toast.present();
  }
  async loading2segundos(mensaje) {
    const actualizando = await this.loadingController.create({
      message: mensaje,
      duration: 1500,
      spinner: "lines",
      cssClass: 'custom-loader-class'
    });
    actualizando.present();
  }
  
  async loading1segundos(mensaje) {
    const loadingunsegundo = await this.loadingController.create({
      message: mensaje, duration: 1000, spinner: "lines",
      cssClass: 'custom-loader-class'
    });
    loadingunsegundo.present();
  }
  async quitarloading() {
    this.isLoading = false;
    return await this.loadingController.dismiss();
  }
  async quitarloadingElMono() {
    this.isLoadingElMono = false;
    return await this.loadingController.dismiss();
  }
  async loading18segundos(mensaje) {
    this.isLoading = true;
    return await this.loadingController
      .create({
        duration: 18000,
        spinner: "lines",
        message: mensaje,
        cssClass: 'custom-loader-class'
      })
      .then(a => {
        a.present().then(() => {
          if (!this.isLoading) {
            a.dismiss().then(() => { });
          }
        });
      });
  }


  async presentToastAdminNotificacion(message) {
    const toast = await this.toastController.create({
      message: message,
      duration: 2500,
      position: 'top',
      icon: 'notifications',
      cssClass: 'admin-custom-toast',
      buttons: [
        {
          text: 'Ok',
          role: 'cancel'
        }
      ],
    });

    await toast.present();
  }




}
