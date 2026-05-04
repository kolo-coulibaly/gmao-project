import { Component, effect, inject, signal } from "@angular/core";
import { KEYCLOAK_EVENT_SIGNAL, KeycloakEventType, ReadyArgs, typeEventArgs } from "keycloak-angular";
import Keycloak from "keycloak-js";

@Component({
  selector: "app-menu",
  template: `
    menu
    <div>
      <!-- Displayes both when RenderMode.Server, with RenderMode.Client only one button is displayed -->
      @if (authenticated()) {
      <button (click)="logout()">Logout</button>
      } @else {
      <button (click)="login()">Login</button>
      }
    </div>
  `,
})
export class MenuComponent {
  private keycloak = inject(Keycloak);
  private readonly keycloakSignal = inject(KEYCLOAK_EVENT_SIGNAL);

  authenticated = signal(false);

  constructor() {

    this.authenticated.set(this.keycloak.authenticated ?? false);

    effect(() => {
      const keycloakEvent = this.keycloakSignal();

      if (keycloakEvent.type === KeycloakEventType.Ready) {
        this.authenticated.set(typeEventArgs<ReadyArgs>(keycloakEvent.args));
      }

      if (keycloakEvent.type === KeycloakEventType.AuthLogout) {
        this.authenticated.set(false);
      }
    });
  }

   login() {
    this.keycloak.login({
      redirectUri: window.location.origin
    });
  }

  logout() {
    this.keycloak.logout({
      redirectUri: window.location.origin
    });
  }
}