import { Component } from '@angular/core';
import { ToolbarModule } from 'primeng/toolbar';
import { ButtonModule } from 'primeng/button';
import { MenubarModule } from 'primeng/menubar';
import { SidebarModule } from 'primeng/sidebar';
import { MenuModule } from 'primeng/menu';
import { MenuItem } from 'primeng/api';

@Component({
  selector: 'app-preview-screen',
  imports: [ToolbarModule, ButtonModule, MenubarModule, SidebarModule, MenuModule],
  templateUrl: './preview-screen.component.html',
  styleUrl: './preview-screen.component.scss'
})
export class PreviewScreenComponent {

  // sidebarVisible = false;

  // showSidebar() {
  //   this.sidebarVisible = true;
  // }

  // closeSidebar() {
  //   this.sidebarVisible = false;
  // }
  isMenuOpen = false;
  menuItems: MenuItem[] = [
    { label: 'Home', icon: 'pi pi-home' },
    { label: 'About', icon: 'pi pi-info-circle' },
    { label: 'Services', icon: 'pi pi-cog' }
  ];

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }
}
