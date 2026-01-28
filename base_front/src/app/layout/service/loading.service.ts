import { Injectable, signal, WritableSignal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class LoadingService {
  isLoading: WritableSignal<boolean> = signal(false)

  setIsLoadingTrue(){
    this.isLoading.set(true)
  }

  setIsloadingFalse(){
    this.isLoading.set(false)
  }
  
}
