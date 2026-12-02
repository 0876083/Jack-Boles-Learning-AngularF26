import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { GuardService } from './services/guard';
import { LoadingService } from './services/loading';
import { ErrorService } from './services/error';
import { PreferencesService } from './services/preferences';
import { MatToolbarModule } from '@angular/material/toolbar';

@Component({
  imports: [RouterOutlet, RouterLink, RouterLinkActive, MatToolbarModule ],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected title = 'Record Collection';

  private guardService = inject(GuardService);
  protected loadingService = inject(LoadingService);
  protected errorService = inject(ErrorService);
  protected preferencesService = inject(PreferencesService);

  protected guardEnabled = this.guardService.guardEnabled;

  protected toggleGuard(): void {
    this.guardService.toggleGuard();
  }
}

