import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Services {
  http = inject(HttpClient)

  getAboutMe(): Observable<any> {
    return this.http.get<any>('http://localhost:5008/about/get')
  }
  addAboutMe(data : any): Observable<any> {
    return this.http.post<any>('http://localhost:5008/about/add', data)
  }
  updateAboutMe(id:string, data:any): Observable<any> {
    return this.http.put<any>(`http://localhost:5008/about/update/${id}`, data);
  }


  getMessage():Observable<any>{
    return this.http.get('http://localhost:5008/message/get')
  }
  addMessage(data: any): Observable<any> {
    return this.http.post<any>('http://localhost:5008/message/add', data)
  }


  getProjects(): Observable<any> {
    return this.http.get<any>('http://localhost:5008/projects/get');
  }
  addProject(data: any): Observable<any> {
    return this.http.post<any>('http://localhost:5008/projects/add', data);
  }
  updateProject(id: string, data: any): Observable<any> {
    return this.http.put<any>(`http://localhost:5008/projects/update/${id}`, data);
  }
  deleteProject(id: string): Observable<any> {
    return this.http.delete<any>(`http://localhost:5008/projects/delete/${id}`);
  }





}
