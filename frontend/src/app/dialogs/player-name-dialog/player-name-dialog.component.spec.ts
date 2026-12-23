import {provideHttpClient, withInterceptorsFromDi, withXhr} from '@angular/common/http';
import {provideHttpClientTesting} from '@angular/common/http/testing';
import {provideZonelessChangeDetection} from '@angular/core';
import {ComponentFixture, TestBed} from '@angular/core/testing';
import {MAT_DIALOG_DATA, MatDialogRef} from '@angular/material/dialog';
import {vi} from 'vitest';
import {translateTestingModule} from '../../testing/translate-testing-module';
import {PlayerNameDialogComponent, PlayerNameDialogData} from './player-name-dialog.component';

describe('PlayerNameDialogComponent', () => {
  let component: PlayerNameDialogComponent;
  let fixture: ComponentFixture<PlayerNameDialogComponent>;
  let closeDialog: ReturnType<typeof vi.fn<(result: unknown) => void>>;

  beforeEach(async () => {
    closeDialog = vi.fn<(result: unknown) => void>();
    TestBed.configureTestingModule({
      imports: [
        PlayerNameDialogComponent,
        translateTestingModule,
      ],
      providers: [
        provideZonelessChangeDetection(),
        {provide: MatDialogRef, useValue: {close: closeDialog}},
        {
          provide: MAT_DIALOG_DATA,
          useValue: {
            name: 'Player 1',
            isNew: false,
          } satisfies PlayerNameDialogData,
        },
        provideHttpClient(withXhr(), withInterceptorsFromDi()),
        provideHttpClientTesting(),
      ],
    });

    fixture = TestBed.createComponent(PlayerNameDialogComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PlayerNameDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('trims the player name when confirming', () => {
    component.name.setValue('  Player 2  ');
    fixture.detectChanges();

    fixture.nativeElement.querySelector('button[mat-flat-button]').click();

    expect(closeDialog).toHaveBeenCalledWith('Player 2');
  });
});
