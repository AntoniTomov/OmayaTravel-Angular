import { Component, computed, inject } from '@angular/core';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { DomSanitizer } from '@angular/platform-browser';
import { MatIconModule, MatIconRegistry } from '@angular/material/icon';
import { filter, map, startWith } from 'rxjs';
import { ActiveSite } from '../../../sites/active-site';
import { isSiteRouteEnabled } from '../../../sites/site-routes';
import { OmayaAnalytics } from '../../shared/analytics/omaya-analytics';
import { LogoSrcsetPipe } from '../../shared/content/tour-web-image.pipe';
import { blogPostSummariesForSite } from '../../shared/content/blog-summary-content';
import { registerSocialIcons } from '../../shared/icons/social-icons';
import { CookieConsent } from '../../shared/cookie-consent/cookie-consent';
import { OmayaI18n } from '../../shared/i18n/omaya-i18n';

interface FooterPost {
  title: string;
  date: string;
  target: string;
}

interface PaymentProvider {
  name: string;
  src: string;
  // Intrinsic pixels. The stylesheet sizes these to `height: 60px; width: auto`, so without an
  // intrinsic ratio the browser reserves no width until each logo decodes and the whole footer
  // reflows — a production audit measured a layout shift of 1.000 against the footer from exactly
  // this. The attributes give the ratio up front; the CSS still decides the rendered size.
  width: number;
  height: number;
}

interface FooterLink {
  label: string;
  target: string;
}

@Component({
  selector: 'app-public-footer',
  imports: [LogoSrcsetPipe, MatIconModule, RouterLink],
  templateUrl: './public-footer.html',
  styleUrl: './public-footer.scss',
})
export class PublicFooter {
  private readonly router = inject(Router);
  private readonly iconRegistry = inject(MatIconRegistry);
  private readonly sanitizer = inject(DomSanitizer);
  private readonly analytics = inject(OmayaAnalytics);
  private readonly activeSite = inject(ActiveSite);
  private readonly cookieConsent = inject(CookieConsent);
  protected readonly i18n = inject(OmayaI18n);
  private readonly currentUrl = toSignal(
    this.router.events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd),
      map((event) => event.urlAfterRedirects),
      startWith(this.router.url),
    ),
  );
  protected readonly isHomepage = computed(() => this.currentUrl() === '/');
  protected readonly isAmelia = computed(() => this.activeSite.site().id === 'amelia');
  protected readonly brand = computed(() => this.activeSite.site().brand);
  protected readonly contact = computed(() => this.activeSite.site().contact);
  protected readonly socialLinks = computed(() => this.activeSite.site().socialLinks);
  protected readonly tagline = computed(() => this.activeSite.site().brand.tagline);
  protected readonly copyright = computed(
    () => `© 2026 ${this.activeSite.site().brand.name}, All Rights Reserved`,
  );

  protected readonly aboutLinks = computed<readonly FooterLink[]>(() =>
    [
      {
        label: this.linkLabel('/why-book-with-us/', 'footer.whyBook'),
        target: '/why-book-with-us/',
      },
      { label: this.linkLabel('/our-story/', 'footer.ourStory'), target: '/our-story/' },
      { label: this.linkLabel('/faq/', 'footer.faqs'), target: '/faq/' },
    ].filter((link) => this.isRouteEnabled(link.target)),
  );

  protected readonly legalLinks = computed<readonly FooterLink[]>(() =>
    [
      { label: this.i18n.t('footer.cookiePolicy'), target: '/cookie-policy/' },
      { label: this.i18n.t('footer.privacyPolicy'), target: '/privacy-policy/' },
      { label: this.i18n.t('footer.terms'), target: '/termsconditions/' },
      ...(this.activeSite.site().id === 'amelia'
        ? [{ label: 'Стандартен формуляр', target: '/standarten-formulyar/' }]
        : []),
      { label: this.i18n.t('footer.license'), target: '/omaya-travel-license/' },
    ].filter((link) => this.isRouteEnabled(link.target)),
  );

  protected readonly latestPosts = computed<readonly FooterPost[]>(() =>
    blogPostSummariesForSite(this.activeSite.site().id)
      .map((post) => ({
        title: post.title,
        date: post.date,
        target: '/' + post.slug + '/',
      }))
      .filter((post) => this.isRouteEnabled(post.target))
      .slice(0, 2),
  );

  protected readonly paymentProviders: readonly PaymentProvider[] = [
    {
      name: 'Mastercard',
      src: '/assets/images/home-page/payment-providers/MastercardLogo-2.png',
      width: 120,
      height: 74,
    },
    {
      name: 'Maestro',
      src: '/assets/images/home-page/payment-providers/MaestroLogo.png',
      width: 160,
      height: 100,
    },
    {
      name: 'Visa',
      src: '/assets/images/home-page/payment-providers/VisaLogo.png',
      width: 102,
      height: 44,
    },
    {
      name: 'Revolut',
      src: '/assets/images/home-page/payment-providers/RevolutLogo.png',
      width: 137,
      height: 160,
    },
    {
      name: 'Google Pay',
      src: '/assets/images/home-page/payment-providers/GPayLogo.png',
      width: 160,
      height: 160,
    },
    {
      name: 'Apple Pay',
      src: '/assets/images/home-page/payment-providers/ApplePayLogo.png',
      width: 160,
      height: 77,
    },
    {
      name: 'American Express',
      src: '/assets/images/home-page/payment-providers/AmricanExpressLogo.png',
      width: 89,
      height: 90,
    },
  ];

  constructor() {
    registerSocialIcons(this.iconRegistry, this.sanitizer);
  }

  protected openCookieSettings(): void {
    // Clearing the stored choice brings the banner back and switches analytics off until the
    // visitor decides again, which is how consent is withdrawn.
    this.cookieConsent.reopen();
  }

  protected scrollToTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  protected trackContactClick(type: 'phone' | 'email' | 'social', label: string): void {
    const eventName =
      type === 'phone' ? 'click_phone' : type === 'email' ? 'click_email' : 'click_social';

    this.analytics.trackEvent(eventName, {
      label,
      source: 'footer',
    });
  }

  private isRouteEnabled(target: string): boolean {
    return isSiteRouteEnabled(this.activeSite.site(), target);
  }

  /**
   * Prefer the active site's own page title so footer labels stay in step with the
   * page they link to (Amelia renames `/our-story/` to "За нас", for example).
   */
  private linkLabel(canonicalPath: string, translationKey: `footer.${string}`): string {
    const pageSeo = this.activeSite
      .site()
      .content.pageSeo?.find((entry) => entry.canonicalPath === canonicalPath);

    return pageSeo?.title ?? this.i18n.t(translationKey);
  }

  protected phoneHref(phoneNumber: string): string {
    return `tel:${phoneNumber.replace(/[^\d+]/g, '')}`;
  }
}
