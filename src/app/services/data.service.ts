import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { Observable } from "rxjs";

@Injectable({
    providedIn:'root'
})
export class DataService{
      private http = inject(HttpClient);
      readonly url = "https://datasets-server.huggingface.co/rows?dataset=qgyd2021%2Fe_commerce_customer_service&config=faq&split=train&offset=0&length=100";
      getUsers(): Observable<any[]> {
        return this.http.get<any[]>(this.url);
    }
}