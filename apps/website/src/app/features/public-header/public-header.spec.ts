import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';

import { PublicHeader } from './public-header';
import { ActiveSite } from '../../../sites/active-site';
import { AMELIA_SITE_CONFIG } from '../../../sites/amelia/site.config';
import { LOGO_SRCSETS } from '../../shared/content/tour-web-images';

describe('PublicHeader', () => {
  let fixture: ComponentFixture<PublicHeader>;
  let component: PublicHeader;
  let router: Router;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PublicHeader],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(PublicHeader);
    component = fixture.componentInstance;
    router = TestBed.inject(Router);
  });

  it('renders approved primary navigation labels', () => {
    fixture.detectChanges();

    const text = fixture.nativeElement.textContent as string;

    expect(text).toContain('Destinations');
    expect(text).toContain('Tours');
    expect(text).toContain('About Us');
    expect(text).toContain('Inspiring Stories');
    expect(text).toContain('Enquire Now');
  });

  it('renders an image-ready logo from the media contract', () => {
    fixture.detectChanges();

    const logo = fixture.nativeElement.querySelector(
      '.public-header__logo img',
    ) as HTMLImageElement;

    expect(logo).toBeTruthy();
    expect(logo.getAttribute('src')).toBe(
      '/assets/images/home-page/company-logo/Omaya-Travel-Logo-e1780484928941.webp',
    );
    expect(logo.getAttribute('srcset')).toBe(
      LOGO_SRCSETS['/assets/images/home-page/company-logo/Omaya-Travel-Logo-e1780484928941.webp'],
    );
    expect(logo.getAttribute('sizes')).toBe('5.8rem');
    expect(logo.getAttribute('alt')).toBe('Omaya Travel');
    expect(logo.getAttribute('width')).toBe('400');
    expect(logo.getAttribute('height')).toBe('267');
  });

  it('renders the site search icon button', () => {
    fixture.detectChanges();

    const searchButton = fixture.nativeElement.querySelector(
      '.public-header__search-button',
    ) as HTMLButtonElement;
    const searchIcon = searchButton.querySelector('mat-icon');

    expect(searchButton.getAttribute('aria-label')).toBe('Open site search');
    expect(searchIcon).toBeTruthy();
    expect(searchIcon?.getAttribute('aria-hidden')).toBe('true');
  });

  it('switches to the dark current-site logo in the scrolled header state', () => {
    fixture.detectChanges();

    component['isScrolled'].set(true);
    fixture.detectChanges();

    const logo = fixture.nativeElement.querySelector(
      '.public-header__logo img',
    ) as HTMLImageElement;

    expect(logo.getAttribute('src')).toBe(
      '/assets/images/home-page/company-logo/Black_logo-e1781169999413.webp',
    );
  });

  it('closes the site search on empty submit', () => {
    component['openSearch']();
    fixture.detectChanges();

    component['submitSearch']();
    fixture.detectChanges();

    expect(component['isSearchOpen']()).toBe(false);
    expect(fixture.nativeElement.textContent).not.toContain('Type a search term.');
  });

  it('closes the mobile menu on a navigation it did not start, such as the Back button', async () => {
    component['toggleMobileMenu']();
    expect(component['isMobileMenuOpen']()).toBe(true);

    await router.navigateByUrl('/');

    expect(component['isMobileMenuOpen']()).toBe(false);
  });

  it('closes the mobile menu when the browser restores the page from its back/forward cache', () => {
    component['toggleMobileMenu']();

    window.dispatchEvent(new PageTransitionEvent('pageshow', { persisted: true }));

    expect(component['isMobileMenuOpen']()).toBe(false);
  });

  it('submits header search to the static search route', () => {
    const navigate = vi.spyOn(router, 'navigate').mockResolvedValue(true);

    component['updateSearchQuery']('  song kul  ');
    component['submitSearch']();

    expect(navigate).toHaveBeenCalledWith(['/search'], {
      queryParams: {
        s: 'song kul',
      },
    });
  });

  it('lets only the dropdowns without a flyout submenu scroll', () => {
    fixture.detectChanges();

    const panels = [...fixture.nativeElement.querySelectorAll('.public-header__group')].map(
      (group: HTMLElement) => ({
        label: group.querySelector('.public-header__link')?.textContent?.trim(),
        scrollable: group
          .querySelector('.public-header__dropdown')
          ?.classList.contains('public-header__dropdown--scrollable'),
      }),
    );

    expect(panels).toContainEqual({ label: 'Destinations', scrollable: true });
    expect(panels).toContainEqual({ label: 'Tours', scrollable: false });
  });

  it('keeps a hover-opened dropdown open when its label is clicked', async () => {
    fixture.detectChanges();

    const group = fixture.nativeElement.querySelector('.public-header__group') as HTMLElement;
    const button = group.querySelector('.public-header__link') as HTMLButtonElement;
    const states: (string | null)[] = [];
    const record = () => {
      fixture.detectChanges();
      states.push(button.getAttribute('aria-expanded'));
    };

    group.dispatchEvent(new PointerEvent('pointerenter', { pointerType: 'mouse' }));
    await new Promise((resolve) => setTimeout(resolve, 0));
    record();
    button.click();
    record();
    button.click();
    record();

    expect(states).toEqual(['true', 'true', 'false']);
  });

  describe('on Amelia, where destinations are grouped by continent', () => {
    const sections = () =>
      [
        ...(fixture.nativeElement as HTMLElement).querySelectorAll(
          '.public-header__section-button',
        ),
      ] as HTMLButtonElement[];
    const openSections = () =>
      sections()
        .filter((button) => button.getAttribute('aria-expanded') === 'true')
        .map((button) => button.textContent?.trim());
    const tap = (button: HTMLButtonElement) => {
      button.click();
      fixture.detectChanges();
    };
    const destinations = () =>
      fixture.nativeElement.querySelector('.public-header__link') as HTMLButtonElement;

    beforeEach(() => {
      vi.spyOn(TestBed.inject(ActiveSite), 'site').mockReturnValue(AMELIA_SITE_CONFIG);
      fixture = TestBed.createComponent(PublicHeader);
      component = fixture.componentInstance;
      fixture.detectChanges();
    });

    it('lists every destination once, under its continent', () => {
      expect(sections().map((button) => button.textContent?.trim())).toEqual([
        'Азия',
        'Африка',
        'Европа',
        'Южна Америка',
      ]);

      const group = AMELIA_SITE_CONFIG.content.navigationGroups[0];
      const listed = group.sections?.flatMap((section) => section.links.map(({ label }) => label));

      expect([...(listed ?? [])].sort()).toEqual(group.links.map(({ label }) => label).sort());
    });

    it('leads with the first continent on desktop and always keeps one open', () => {
      tap(destinations());
      expect(openSections()).toEqual(['Азия']);

      tap(sections()[1]);
      tap(sections()[1]);
      expect(openSections()).toEqual(['Африка']);
    });

    it('starts closed in the phone menu and toggles a continent on tap', () => {
      component['toggleMobileMenu']();
      fixture.detectChanges();
      tap(destinations());
      expect(openSections()).toEqual([]);

      tap(sections()[1]);
      expect(openSections()).toEqual(['Африка']);

      tap(sections()[1]);
      expect(openSections()).toEqual([]);
    });
  });

  it('still toggles a dropdown on tap, without a hover first', () => {
    fixture.detectChanges();

    const button = fixture.nativeElement.querySelector('.public-header__link') as HTMLButtonElement;
    const states: (string | null)[] = [];

    button.click();
    fixture.detectChanges();
    states.push(button.getAttribute('aria-expanded'));
    button.click();
    fixture.detectChanges();
    states.push(button.getAttribute('aria-expanded'));

    expect(states).toEqual(['true', 'false']);
  });
});
