import {provideHttpClient, withInterceptorsFromDi, withXhr} from '@angular/common/http';
import {provideHttpClientTesting} from '@angular/common/http/testing';
import {provideZonelessChangeDetection} from '@angular/core';
import {ComponentFixture, TestBed} from '@angular/core/testing';
import {MAT_DIALOG_DATA, MatDialogRef} from '@angular/material/dialog';
import {vi} from 'vitest';
import {translateTestingModule} from '../../testing/translate-testing-module';
import {GameNameDialogComponent, GameNameDialogData} from './game-name-dialog.component';

describe('GameNameDialogComponent', () => {
  let component: GameNameDialogComponent;
  let fixture: ComponentFixture<GameNameDialogComponent>;
  let closeDialog: ReturnType<typeof vi.fn<(result: unknown) => void>>;

  beforeEach(async () => {
    closeDialog = vi.fn<(result: unknown) => void>();
    TestBed.configureTestingModule({
      imports: [
        translateTestingModule,
        GameNameDialogComponent,
      ],
      providers: [
        provideZonelessChangeDetection(),
        {provide: MatDialogRef, useValue: {close: closeDialog}},
        {
          provide: MAT_DIALOG_DATA,
          useValue: {
            name: 'My Awesome Game',
          } satisfies GameNameDialogData,
        },
        provideHttpClient(withXhr(), withInterceptorsFromDi()),
        provideHttpClientTesting(),
      ],
    });

    fixture = TestBed.createComponent(GameNameDialogComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(GameNameDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('trims the game name when confirming', () => {
    component.name.setValue('  My Game  ');
    fixture.detectChanges();

    fixture.nativeElement.querySelector('button[mat-flat-button]').click();

    expect(closeDialog).toHaveBeenCalledWith('My Game');
  });
});
