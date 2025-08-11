import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DragonBallService } from '../../services/dragon-ball/dragon-ball.service';
import { DragonballCharacterModel } from '../../models/dragonball-character.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './detail.component.html',
  styleUrl: './detail.component.scss',
})
export class DetailComponent implements OnInit {
  detailCharacter!: DragonballCharacterModel;
  loading = true;
  errorMessage = '';

  constructor(
    private activatedRoute: ActivatedRoute,
    private dragonBallService: DragonBallService
  ) {}

  ngOnInit(): void {
    const id = this.activatedRoute.snapshot.paramMap.get('id');

    if (id) {
      this.dragonBallService.getCharacterById(id).subscribe({
        next: (res) => {
          this.detailCharacter = res;
          this.loading = false;
        },
        error: (err) => {
          console.error('Lỗi khi tải dữ liệu nhân vật:', err);
          this.errorMessage = 'Không thể tải dữ liệu nhân vật.';
          this.loading = false;
        },
      });
    } else {
      this.errorMessage = 'Không tìm thấy ID nhân vật.';
      this.loading = false;
    }
  }
}
