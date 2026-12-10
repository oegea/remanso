import { expect, test } from '@playwright/test';
import { firstUse, go } from './helpers';

// El idioma sale de la lista de idiomas del navegador (ADR-028). Playwright fija uno por
// contexto; navigator.languages se completa con un script para simular una lista.
const withLanguages = (langs: string[]) => async ({ page }: { page: import('@playwright/test').Page }) => {
  await page.addInitScript((l) => { Object.defineProperty(navigator, 'languages', { get: () => l }); Object.defineProperty(navigator, 'language', { get: () => l[0] }); }, langs);
};

test.describe('idioma de la interfaz', () => {
  test('un navegador en francés ve Remanso en francés', async ({ page }) => {
    await withLanguages(['fr-FR', 'en-US'])({ page });
    await page.goto('/');
    await expect(page.getByRole('heading', { name: 'Bonjour' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Suivant' })).toBeVisible();
    await expect(page.locator('html')).toHaveAttribute('lang', 'fr');
  });

  test('se recorre la lista en orden: catalán antes que español', async ({ page }) => {
    await withLanguages(['ca-ES', 'es-ES'])({ page });
    await page.goto('/');
    await expect(page.getByRole('button', { name: 'Següent' })).toBeVisible();
  });

  test('sin ningún idioma disponible, español', async ({ page }) => {
    await withLanguages(['nl-NL', 'ar'])({ page });
    await page.goto('/');
    await expect(page.getByRole('heading', { name: 'Hola' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Siguiente' })).toBeVisible();
  });

  test('desde la bienvenida se puede elegir otro idioma, y se recuerda', async ({ page }) => {
    await withLanguages(['es-ES'])({ page });
    await page.goto('/');
    await page.getByRole('combobox', { name: 'Idioma' }).selectOption('de');
    await expect(page.getByRole('button', { name: 'Weiter' })).toBeVisible();
    await page.reload();
    await expect(page.getByRole('button', { name: 'Weiter' })).toBeVisible();
  });
});

test('ninguna pantalla desborda a lo ancho (la barra inferior no se sale)', async ({ page }) => {
  await firstUse(page);
  const check = async () => {
    await page.waitForTimeout(450); // la transición de entrada desplaza la página 16 px
    const [sw, iw] = await page.evaluate(() => [document.documentElement.scrollWidth, innerWidth]);
    expect(sw).toBeLessThanOrEqual(iw);
  };
  for (const s of ['Impulsos', 'Ajustes', 'Meditar', 'Objetivos', 'Hoy']) { await go(page, s); await check(); }
});
