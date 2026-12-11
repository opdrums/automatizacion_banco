import { Page, expect } from "@playwright/test";
import { HomePage } from "../userinterfaces/HomePage";

export class HomeQuestion {

    private page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async titleIs(title: string) {
        await expect(this.page).toHaveTitle(title);
    }

    async logoIsVisible() {
        await expect(this.page.locator(HomePage.LOGO).first()).toBeVisible();
    }

    async cookiesBannerIsHidden() {
        await expect(this.page.locator(HomePage.BTN_ACEPTAR_COOKIES)).toBeHidden();
    }

    async menuOptionIsVisible(option: string) {
        // Se filtra por texto y no por rol: mientras el aviso de cookies está abierto
        // la página marca el <main> con aria-hidden y getByRole no encuentra los enlaces
        const menuOption = this.page
            .locator(HomePage.MENU_PRINCIPAL)
            .filter({ hasText: new RegExp(`^\\s*${option.split(" ").join("\\s+")}\\s*$`) });
        await expect(menuOption).toBeVisible();
    }

    async attentionLinesAreVisible(lines: string[]) {
        for (const line of lines) {
            await expect(this.page.locator(HomePage.LINEAS_ATENCION).filter({ hasText: line })).toBeVisible();
        }
    }

    async virtualBranchLinkIs(url: string) {
        await expect(this.page.locator(HomePage.LNK_SUCURSAL_VIRTUAL)).toHaveAttribute("href", url);
    }

    async virtualBranchLinkUsesHttps() {
        await expect(this.page.locator(HomePage.LNK_SUCURSAL_VIRTUAL)).toHaveAttribute("href", /^https:\/\//);
    }
}
