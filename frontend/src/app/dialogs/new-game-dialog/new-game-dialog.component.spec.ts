import {provideHttpClient, withInterceptorsFromDi, withXhr} from '@angular/common/http';
import {provideHttpClientTesting} from '@angular/common/http/testing';
import {provideZonelessChangeDetection} from '@angular/core';
import {ComponentFixture, TestBed} from '@angular/core/testing';
import {MAT_DIALOG_DATA, MatDialogRef} from '@angular/material/dialog';
import {vi} from 'vitest';
import {ConfigTestingModule} from '../../testing/config-testing.module';
import {translateTestingModule} from '../../testing/translate-testing-module';
import {NewGameDialogComponent} from './new-game-dialog.component';

describe('NewGameDialogComponent', () => {
  let component: NewGameDialogComponent;
  let fixture: ComponentFixture<NewGameDialogComponent>;
  let closeDialog: ReturnType<typeof vi.fn<(result: unknown) => void>>;

  beforeEach(async () => {
    closeDialog = vi.fn<(result: unknown) => void>();
    TestBed.configureTestingModule({
      declarations: [],
      imports: [
        NewGameDialogComponent,
        translateTestingModule,
        ConfigTestingModule,
      ],
      providers: [
        provideZonelessChangeDetection(),
        {
          provide: MAT_DIALOG_DATA,
          useValue: {
            recentPlayers: [],
          },
        },
        {provide: MatDialogRef, useValue: {close: closeDialog}},
        provideHttpClient(withXhr(), withInterceptorsFromDi()),
        provideHttpClientTesting(),
      ],
    });

    fixture = TestBed.createComponent(NewGameDialogComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(NewGameDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('trims a newly entered player name', () => {
    const gameInput = fixture.nativeElement.querySelector('input[name="game"]') as HTMLInputElement;
    gameInput.value = '  Game  ';
    gameInput.dispatchEvent(new Event('input'));
    const playerInput = fixture.nativeElement.querySelector('form input') as HTMLInputElement;
    playerInput.value = '  Alice  ';
    playerInput.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    fixture.nativeElement.querySelector('button[aria-label="Add player"]').click();
    fixture.detectChanges();
    fixture.nativeElement.querySelector('button[mat-flat-button]').click();

    expect(closeDialog).toHaveBeenCalledWith(expect.objectContaining({
      game: expect.objectContaining({
        name: 'Game',
        players: [{name: 'Alice', scores: []}],
      }),
    }));
  });
});
