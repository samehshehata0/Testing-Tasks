import { TestBed } from '@angular/core/testing';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';
import { HeroServiceForLab } from './hero.lab.service';
import { IHero } from '../../models/ihero';

describe('hero service (for lab) http testing:', () => {
  let service: HeroServiceForLab;
  let httpTesting: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });

    service = TestBed.inject(HeroServiceForLab);
    httpTesting = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpTesting.verify();
  });

  it('should make a GET request to fetch hero by id and emit the returned hero', () => {
    const mockHero: IHero = { id: 1, name: 'Superman', strength: 100 };

    service.getHero(1).subscribe((hero) => {
      expect(hero).toEqual(mockHero);
    });

    const req = httpTesting.expectOne('http://localhost:3000/heroes/1');
    expect(req.request.method).toBe('GET');
    req.flush(mockHero);
  });

  it('should make a PUT request to update a hero and emit the updated hero', () => {
    const updatedHero: IHero = { id: 1, name: 'Superman Updated', strength: 150 };

    service.updateHero(updatedHero).subscribe((hero) => {
      expect(hero).toEqual(updatedHero);
    });

    const req = httpTesting.expectOne('http://localhost:3000/heroes/1');
    expect(req.request.method).toBe('PUT');
    expect(req.request.body).toEqual(updatedHero);
    expect(req.request.headers.get('Content-Type')).toBe('application/json');
    req.flush(updatedHero);
  });
});
