import { Component } from "@angular/core";
import { IconComponent } from "./shared.components";
import { portfolio } from "./portfolio.config";
import { experienceSince } from "./experience.util";

@Component({
  selector: "app-about",
  imports: [IconComponent],
  template: `
    <section id="about" class="section" aria-labelledby="about-title">
      <div class="container">
        <div class="about-card reveal">
          <div class="about-card__bar">
            <span class="mono-label">GET /about</span>
            <span class="status-pill"
              ><app-icon name="check-circle" /> HTTP/1.1 200 OK</span
            >
          </div>

          <div class="about-card__body">
            <div class="about-card__col">
              <div class="about-card__greeting">
                <h2 id="about-title">
                  <span class="greet">Hello, Internet!</span>
                  <span class="name">I'm Wasim.</span>
                </h2>
                <span class="outline-pill">200 OK · Developer found</span>
              </div>
              <p class="about-card__headline">
                <span>404:</span> Boring Developer Not Found.
              </p>

              <div class="roles">
                <span class="mono-label">Roles:</span>
                <span class="role"
                  ><app-icon name="code-slash" /> Full-time developer</span
                >
                <span class="role"
                  ><app-icon name="puzzle" /> Part-time problem solver</span
                >
                <span class="role"
                  ><app-icon name="chat-dots" /> Full-time bug negotiator</span
                >
              </div>

              <p class="exp-line">
                <span class="mono-label">Experience:</span>
                <strong>{{ exp.long }}</strong>
                <span class="exp-line__since">since {{ exp.sinceFull }}</span>
              </p>
            </div>

            <div class="about-card__col about-card__col--right">
              <p class="about-card__lead">
                A developer who spends most of his time making things work,
                figuring out why they stopped working, and pretending the fix
                was intentional.
              </p>
              <p class="about-card__text">
                You'll usually find me juggling <code>.NET APIs</code>
                <code>Angular components</code> <code>SQL queries</code> and a
                dozen browser tabs that were supposed to be closed yesterday.
              </p>

              <ul class="still">
                <li><app-icon name="book" /> Still learning.</li>
                <li><app-icon name="hammer" /> Still building.</li>
                <li><app-icon name="bug" /> Still debugging.</li>
              </ul>
              <p class="about-card__close">
                <app-icon name="rocket-takeoff" /> And definitely not done yet.
              </p>
            </div>
          </div>

          <div class="about-card__foot">
            <span>Response: Thanks for visiting my API (About Page)!</span>
            <span class="ok"
              ><app-icon name="check2" /> Response completed successfully.
              Thanks for calling my API!</span
            >
          </div>
        </div>
      </div>
    </section>
  `,
})
export class AboutComponent {
  exp = experienceSince(portfolio.careerStart);
}
