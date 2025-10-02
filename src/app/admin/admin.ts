import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from "./header/header";
import { Certfication } from "./certfication/certfication";

@Component({
  selector: 'app-admin',
  imports: [RouterOutlet, Header],
  templateUrl: './admin.html',
  styleUrl: './admin.css'
})
export class Admin {

}
