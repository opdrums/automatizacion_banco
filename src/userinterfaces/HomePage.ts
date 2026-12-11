export class HomePage {

    static readonly URL = "/personas";
    static readonly LOGO = "img[alt^='Logo Bancolombia']";
    static readonly BTN_ACEPTAR_COOKIES = "#acceptCookies";
    static readonly MENU_PRINCIPAL = "a[id^='menu-'], a#header-tramites-digitales";
    static readonly LINEAS_ATENCION = "a[href^='tel:']";
    static readonly LNK_SUCURSAL_VIRTUAL = "#transaction_link";
    /** Pre-home promocional (p. ej. campaña de Navidad) que cubre la página e intercepta los clics */
    static readonly BTN_CERRAR_POPUP_PROMOCIONAL = "#fondoprehome .prehome-close";

}
