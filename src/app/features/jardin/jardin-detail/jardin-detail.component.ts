import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { JardinService } from '../../../services/jardin.service';
import { Jardin } from '../../../models/jardin';

@Component({
  selector: 'app-jardin-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './jardin-detail.component.html',
  styleUrls: ['./jardin-detail.component.css']
})
export class JardinDetailComponent implements OnInit {
  jardin: Jardin | undefined;

  constructor(
    private route: ActivatedRoute,
    private jardinService: JardinService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.jardin = this.jardinService.getById(id);
    }
  }

}
