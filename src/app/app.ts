import { AfterViewInit, Component, HostListener, OnDestroy, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface Slide {
  image: string;
  kicker: string;
  title: string;
  text: string;
}

interface Service {
  number: string;
  name: string;
  summary: string;
}

@Component({
  imports: [FormsModule],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App implements OnInit, AfterViewInit, OnDestroy {
  readonly company = 'LOKAH Technologies Private Limited';
  readonly email = 'kmanigopinath@gmail.com';
  readonly phoneDisplay = '+91 88858 83358';
  readonly whatsappUrl =
    'https://wa.me/918885883358?text=' +
    encodeURIComponent('Hello LOKAH, I would like to discuss a project.');

  readonly slides: Slide[] = [
    {
      image: 'assets/slide-design.jpg',
      kicker: 'Design',
      title: 'Interfaces that feel inevitable.',
      text: 'We study the people, the task, and the quiet friction between them — then draw a product that belongs in their day.',
    },
    {
      image: 'assets/slide-develop.jpg',
      kicker: 'Develop',
      title: 'Software with a spine.',
      text: 'Clean architecture, careful code, and systems that stay understandable long after the first release.',
    },
    {
      image: 'assets/slide-deploy.jpg',
      kicker: 'Deploy',
      title: 'From workshop to the world.',
      text: 'We take working software into production with release discipline, observability, and a calm go-live.',
    },
    {
      image: 'assets/slide-ai.jpg',
      kicker: 'AI and analysis',
      title: 'Intelligence that stays accountable.',
      text: 'Models, insight, and automation that help teams decide faster without hiding how the decision was made.',
    },
    {
      image: 'assets/slide-product.jpg',
      kicker: 'Product and marketing',
      title: 'A product people can find, trust, and keep.',
      text: 'Positioning, launch craft, and growth loops that carry the work beyond the engineering room.',
    },
  ];

  readonly services: Service[] = [
    {
      number: '01',
      name: 'Design',
      summary:
        'Research, journeys, interface systems, and visual language that make complex software feel simple.',
    },
    {
      number: '02',
      name: 'Develop',
      summary:
        'Web platforms, applications, APIs, and internal tools built for reliability, speed, and change.',
    },
    {
      number: '03',
      name: 'Deploy',
      summary:
        'Cloud setup, release pipelines, monitoring, and production care so launches stay uneventful.',
    },
    {
      number: '04',
      name: 'Analysis',
      summary:
        'Product analytics, performance reviews, and operational insight that show what to improve next.',
    },
    {
      number: '05',
      name: 'Product',
      summary:
        'Discovery, roadmaps, MVPs, and the long craft of turning a useful idea into a living product.',
    },
    {
      number: '06',
      name: 'Marketing',
      summary:
        'Positioning, launch stories, campaign systems, and growth work that help the right people arrive.',
    },
    {
      number: '07',
      name: 'AI',
      summary:
        'Assistants, document intelligence, workflow automation, and applied models with human review.',
    },
    {
      number: '08',
      name: 'Solutions',
      summary:
        'End-to-end programs that join design, engineering, deployment, analysis, and growth into one path.',
    },
  ];

  readonly activeSlide = signal(0);
  readonly menuOpen = signal(false);
  readonly formSent = signal(false);

  name = '';
  visitorEmail = '';
  organisation = '';
  message = '';

  private timer: ReturnType<typeof setInterval> | null = null;
  private observer: IntersectionObserver | null = null;

  ngOnInit(): void {
    this.startSlider();
  }

  ngAfterViewInit(): void {
    this.bindScrollAnimations();
    this.updateHeroParallax();
  }

  ngOnDestroy(): void {
    this.stopSlider();
    this.observer?.disconnect();
  }

  @HostListener('window:scroll')
  onWindowScroll(): void {
    this.updateHeroParallax();
  }

  goTo(index: number): void {
    this.activeSlide.set(index);
    this.restartSlider();
  }

  next(): void {
    this.activeSlide.update((value) => (value + 1) % this.slides.length);
  }

  prev(): void {
    this.activeSlide.update((value) => (value - 1 + this.slides.length) % this.slides.length);
    this.restartSlider();
  }

  toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  closeMenu(): void {
    this.menuOpen.set(false);
  }

  pauseSlider(): void {
    this.stopSlider();
  }

  resumeSlider(): void {
    this.startSlider();
  }

  sendEnquiry(): void {
    const subject = encodeURIComponent(`LOKAH enquiry from ${this.name || 'a visitor'}`);
    const body = encodeURIComponent(
      [
        `Name: ${this.name}`,
        `Email: ${this.visitorEmail}`,
        `Organisation: ${this.organisation || '—'}`,
        '',
        this.message,
      ].join('\n'),
    );

    window.location.href = `mailto:${this.email}?subject=${subject}&body=${body}`;
    this.formSent.set(true);
  }

  private startSlider(): void {
    if (this.timer) {
      return;
    }
    this.timer = setInterval(() => this.next(), 5600);
  }

  private stopSlider(): void {
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
  }

  private restartSlider(): void {
    this.stopSlider();
    this.startSlider();
  }

  private bindScrollAnimations(): void {
    const sections = Array.from(document.querySelectorAll<HTMLElement>('[data-animate]'));

    if (typeof IntersectionObserver === 'undefined') {
      sections.forEach((section) => section.classList.add('in-view'));
      return;
    }

    this.observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          entry.target.classList.toggle('in-view', entry.isIntersecting);
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
    );

    sections.forEach((section) => this.observer?.observe(section));
  }

  private updateHeroParallax(): void {
    if (typeof window === 'undefined') {
      return;
    }

    const shift = Math.min(window.scrollY * 0.28, 120);
    document.documentElement.style.setProperty('--hero-shift', `${shift}px`);
  }
}
