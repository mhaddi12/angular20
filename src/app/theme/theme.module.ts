import { NgModule } from '@angular/core';
import { ThemeService } from './theme.service';

@NgModule({
  providers: [ThemeService]
})
export class ThemeModule {
  constructor(theme: ThemeService) {
    // Apply initial theme values to document on module load
    theme.applyToDocument();
  }
}
