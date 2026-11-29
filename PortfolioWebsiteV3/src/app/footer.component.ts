import { Component } from "@angular/core";
import { portfolio } from "./portfolio.config";

@Component({
  selector: "app-footer",
  template: `
    <footer id="closing" class="site-foot" aria-labelledby="closing-title">
      <div class="container">
        <div class="site-foot__top">
          <div>
            <p class="site-foot__label">LET'S CONNECT</p>
            <h2 id="closing-title" class="site-foot__title">
              Let's build something <em>together.</em>
            </h2>
          </div>
          <nav class="site-foot__links" aria-label="Connect with Wasim">
            <a [href]="profile.linkedin" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
            @if (profile.github) {
              <a [href]="profile.github" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
            }
            @if (profile.email) {
              <a [href]="'mailto:' + profile.email">Email ↗</a>
            }
          </nav>
        </div>
        <div class="site-foot__bottom">
          <span>© 2022 – {{ year }} Wasim Khan · Full Stack .NET Developer · Mumbai</span>
          <span>Built with Angular · <a href="#home">Back to top ↑</a></span>
        </div>
      </div>
    </footer>
  `,
})
export class FooterComponent {
  readonly profile = portfolio;
  readonly year = new Date().getFullYear();
}
