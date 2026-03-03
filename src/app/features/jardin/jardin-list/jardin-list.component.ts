import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { JardinService } from '../../../services/jardin.service';
import { Jardin } from '../../../models/jardin';

@Component({
  selector: 'app-jardin-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './jardin-list.component.html',
  styleUrls: ['./jardin-list.component.css']
})
export class JardinListComponent implements OnInit {
  jardins: Jardin[] = [];

  constructor(private jardinService: JardinService) {}

  ngOnInit(): void {
    this.jardins = this.jardinService.getAll();
  }

  delete(id: string) {
    this.jardinService.delete(id);
    this.jardins = this.jardinService.getAll();
  }

}
