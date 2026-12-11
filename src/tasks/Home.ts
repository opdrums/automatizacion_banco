import { Page } from "@playwright/test";
import { HomePage } from "../userinterfaces/HomePage";

export class Home {
    private page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async open() {
        await this.closePromotionalPopupWhenItAppears();
        await this.page.goto(HomePage.URL, { waitUntil: "domcontentloaded" });
    }

    /**
     * El pre-home promocional es temporal (depende de la campaña vigente) y puede
     * aparecer en cualquier momento. Si se muestra, Playwright lo cierra antes de
     * la siguiente acción; si no aparece, las pruebas continúan sin cambios.
     */
    async closePromotionalPopupWhenItAppears() {
        await this.page.addLocatorHandler(
            this.page.locator(HomePage.BTN_CERRAR_POPUP_PROMOCIONAL),
            async (btnCerrar) => {
                await btnCerrar.click();
            },
        );
    }

    async acceptCookies() {
        const btnCookies = this.page.locator(HomePage.BTN_ACEPTAR_COOKIES);
        await btnCookies.waitFor({ state: "visible" });
        await btnCookies.click();
    }
}
