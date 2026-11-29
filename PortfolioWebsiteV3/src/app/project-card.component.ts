import { Component, input } from "@angular/core";
import { Project } from "./portfolio.config";

@Component({
  selector: "app-project-card",
  template: `
    <article class="work-row">
      <div class="work-row__title">
        <h3>{{ project().name }}</h3>
        <span class="mono-label">{{ project().tags.join(" · ") }}</span>
      </div>
      <p>{{ project().description }}</p>
      <div class="work-row__links">
        @if (project().demo) {
          <a [href]="project().demo" target="_blank" rel="noopener noreferrer">Live demo</a>
        }
        @if (project().github) {
          <a [href]="project().github" target="_blank" rel="noopener noreferrer">Source</a>
        } @else {
          <span class="muted">Source: coming soon</span>
        }
      </div>
    </article>
  `,
})
export class ProjectCardComponent {
  project = input.required<Project>();
}
