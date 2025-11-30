package com.server.beans;

import java.io.Serializable;

import javax.faces.bean.ManagedBean;
import javax.faces.bean.SessionScoped;

@ManagedBean(name = "userStore")
@SessionScoped
public class UserStore implements Serializable {

    private boolean darkTheme = false;
    private boolean sidebarActive = true;

    public void toggleDarkTheme() {
        this.darkTheme = !this.darkTheme;
    }

    public boolean isDarkTheme() {
        return darkTheme;
    }

    public String getThemeIcon() {
        return darkTheme ? "pi pi-sun" : "pi pi-moon";
    }

    public String getLayoutClass() {
        StringBuilder sb = new StringBuilder("layout-wrapper ");
        if (!sidebarActive) {
            sb.append("sidebar-inactive ");
        }
        if (darkTheme) {
            sb.append("layout-theme-dark ");
        }
        return sb.toString();
    }

    public void toggleSidebar() {
        this.sidebarActive = !this.sidebarActive;
    }

    public boolean isSidebarActive() {
        return sidebarActive;
    }
}
