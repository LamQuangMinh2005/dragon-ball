import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { DragonballCharacterModel } from '../../models/dragonball-character.model';

@Injectable({
  providedIn: 'root'
})
export class DragonBallService {

  private baseUrl = 'https://dragonball-api.com/api/characters';

  constructor(private httpClient: HttpClient) {}

  
  getAllCharacters(page = 1, limit = 20): Observable<{ items: DragonballCharacterModel[] }> {
    return this.httpClient.get<{ items: DragonballCharacterModel[] }>(
      `${this.baseUrl}?page=${page}&limit=${limit}`
    );
  }

  
  getCharacterById(id: string): Observable<DragonballCharacterModel> {
    return this.httpClient.get<DragonballCharacterModel>(
      `${this.baseUrl}/${id}`
    );
  }
}
