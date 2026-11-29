import { Component } from "@angular/core";
import { portfolio } from "./portfolio.config";
import { TypewriterComponent } from "./typewriter.component";
import { experienceSince } from "./experience.util";

@Component({
  selector: "app-hero",
  imports: [TypewriterComponent],
  template: `
    <section id="home" class="intro container" aria-labelledby="hero-title">
      <div class="intro__main">
        <p class="mono-label">Full Stack .NET Developer · Mumbai</p>
        <p class="intro__hello">Hello, I'm</p>
        <h1 id="hero-title">Wasim Khan<span class="heading-dot">.</span></h1>
        <app-typewriter />
        <p class="intro__lead">
          Backend-focused software engineer working with .NET Core, REST APIs,
          Angular and SQL Server.
        </p>
        <div class="intro__actions">
          <a class="button button-gold" href="#projects">Explore my work</a>
          @if (config.cvUrl) {
            <a class="text-link" [href]="config.cvUrl" download>Download CV</a>
          } @else {
            <button
              class="text-link"
              type="button"
              (click)="cvNotice = !cvNotice"
            >
              Download CV
            </button>
          }
        </div>
        @if (cvNotice) {
          <p class="inline-notice" role="status">
            My downloadable CV will be available here soon.
          </p>
        }
      </div>

      <aside class="spotlight" aria-label="At a glance">
        <div class="spotlight__row">
          <span class="mono-label">Works with</span>
          <ul class="spotlight__stack">
            <li>C#</li>
            <li>.NET Core</li>
            <li>Web APIs</li>
            <li>Angular</li>
            <li>SQL Server</li>
          </ul>
        </div>
        <div class="spotlight__row">
          <span class="mono-label">Experience</span>
          <p class="spotlight__since">
            <strong>{{ exp.short }}</strong> building business applications since {{ exp.sinceMonth }}
          </p>
        </div>
        <div class="spotlight__row">
          <span class="mono-label">Elsewhere</span>
          <p class="spotlight__links">
            <a [href]="'mailto:' + config.email">Email</a>
            <a
              [href]="config.linkedin"
              target="_blank"
              rel="noopener noreferrer"
              >LinkedIn</a
            >
            <a [href]="config.github" target="_blank" rel="noopener noreferrer"
              >GitHub</a
            >
          </p>
        </div>
      </aside>
    </section>
  `,
})
export class HeroComponent {
  config = portfolio;
  cvNotice = false;
  exp = experienceSince(portfolio.careerStart);
}
