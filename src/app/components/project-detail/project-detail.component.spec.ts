import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ActivatedRoute, convertToParamMap } from '@angular/router';

import { ProjectDetailComponent } from './project-detail.component';

describe('ProjectDetailComponent', () => {
  let component: ProjectDetailComponent;
  let fixture: ComponentFixture<ProjectDetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProjectDetailComponent],
      providers: [
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: { pipe: () => ({ subscribe: () => undefined }) } },
        },
      ],
    }).compileComponents();

    TestBed.overrideProvider(ActivatedRoute, {
      useValue: {
        paramMap: {
          pipe: () => ({
            subscribe: (fn: (p: ReturnType<typeof convertToParamMap>) => void) =>
              fn(convertToParamMap({ projectId: 'conduit' })),
          }),
        },
      },
    });

    fixture = TestBed.createComponent(ProjectDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
