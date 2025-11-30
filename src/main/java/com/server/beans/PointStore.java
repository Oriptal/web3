package com.server.beans;

import java.io.Serializable;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import javax.annotation.PostConstruct;
import javax.faces.application.FacesMessage;
import javax.faces.bean.ManagedBean;
import javax.faces.bean.SessionScoped;
import javax.faces.context.FacesContext;
import javax.naming.InitialContext;
import javax.naming.NamingException;

import com.server.model.PointEntity;
import com.server.service.DataService;

@ManagedBean(name = "pointStore")
@SessionScoped
public class PointStore implements Serializable {
    private DataService dataService;

    private Double x;
    private String yStr;
    private String rStr;

    public String getyStr() {
        return yStr;
    }

    public void setyStr(String yStr) {
        this.yStr = yStr;
    }

    public String getrStr() {
        return rStr;
    }

    public void setrStr(String rStr) {
        this.rStr = rStr;
    }

    private List<PointEntity> points;

    private Map<Integer, Boolean> xValues = new HashMap<>();

    @PostConstruct
    public void init() {
        try {
            dataService = (DataService) new InitialContext()
                    .lookup("java:global/ROOT/DataService!com.server.service.DataService");
        } catch (NamingException e) {
            throw new RuntimeException("Не удалось получить DataService через JNDI", e);
        }

        points = dataService.getAllPoints();
        for (int i = -5; i <= 1; i++) {
            xValues.put(i, false);
        }
    }

    public Map<Integer, Boolean> getxValues() {
        return xValues;
    }

    public void setxValues(Map<Integer, Boolean> xValues) {
        this.xValues = xValues;
    }

    public Double getX() {
        return x;
    }

    public void setX(Double x) {
        this.x = x;
    }

    public List<PointEntity> getPoints() {
        return points;
    }

    public void setPoints(List<PointEntity> points) {
        this.points = points;
    }

    private boolean isHit(double x, double y, double r) {

        if (x > 0 && y > 0) {
            return false;
        }

        if (x <= 0 && y <= 0) {
            return x >= -r && y >= -r / 2.0;
        }

        if (x <= 0 && y <= 0) {
            return x * x + y * y <= (r * r) / 4.0;
        }

        if (x >= 0 && y <= 0) {
            return y >= (x - r) / 2.0;
        }

        return false;
    }

    private Double safeParseDouble(String value) {
        if (value == null || value.trim().isEmpty()) {
            return null;
        }
        try {
            return Double.parseDouble(value.trim());
        } catch (NumberFormatException e) {
            return null;
        }
    }

    public void addPointFromCanvas() {
        FacesContext fc = FacesContext.getCurrentInstance();
        Map<String, String> params = fc.getExternalContext().getRequestParameterMap();

        String xParam = params.get("x");
        String yParam = params.get("y");

        Double clickX = safeParseDouble(xParam);
        Double clickY = safeParseDouble(yParam);

        if (clickX == null || clickY == null) {
            FacesContext.getCurrentInstance().addMessage(null,
                    new FacesMessage(FacesMessage.SEVERITY_ERROR, "Ошибка", "Некорректные координаты с графика"));
            return;
        }

        Double currentR = safeParseDouble(this.rStr);
        if (currentR == null || currentR <= 0) {
            FacesContext.getCurrentInstance().addMessage(null,
                    new FacesMessage(FacesMessage.SEVERITY_WARN, "Внимание",
                            "Введите корректное значение R перед кликом по графику"));
            return;
        }

        if (clickY < -3 || clickY > 3 || currentR > 5) {
            FacesContext.getCurrentInstance().addMessage(null,
                    new FacesMessage(FacesMessage.SEVERITY_ERROR, "Ошибка", "Координаты вне допустимого диапазона"));
            return;
        }

        PointEntity point = new PointEntity();
        point.setX(clickX);
        point.setY(clickY);
        point.setR(currentR);
        point.setHit(isHit(clickX, clickY, currentR));

        dataService.save(point);

        points = dataService.getAllPoints();
    }

    public void addPointsFromForm() {
        Double y = safeParseDouble(yStr);
        Double r = safeParseDouble(rStr);

        if (y == null || r == null) {
            FacesContext.getCurrentInstance().addMessage(null,
                    new FacesMessage(FacesMessage.SEVERITY_ERROR, "Ошибка", "Y и R должны быть числами"));
            return;
        }

        if (y.isNaN() || y.isInfinite() || r.isNaN() || r.isInfinite()) {
            FacesContext.getCurrentInstance().addMessage(null,
                    new FacesMessage(FacesMessage.SEVERITY_ERROR, "Ошибка", "Некорректные числовые значения"));
            return;
        }

        if (y < -5 || y > 3 || r < 1 || r > 4) {
            FacesContext.getCurrentInstance().addMessage(null,
                    new FacesMessage(FacesMessage.SEVERITY_ERROR, "Ошибка", "Y или R вне допустимого диапазона"));
            return;
        }

        boolean anySelected = false;
        for (int i = -5; i <= 1; i++) {
            if (Boolean.TRUE.equals(xValues.get(i))) {
                anySelected = true;
                PointEntity p = new PointEntity();
                p.setX((double) i);
                p.setY(y);
                p.setR(r);
                p.setHit(isHit(i, y, r));
                dataService.save(p);
            }
        }

        if (!anySelected) {
            FacesContext.getCurrentInstance().addMessage(null,
                    new FacesMessage(FacesMessage.SEVERITY_ERROR, "Ошибка", "Выберите хотя бы одну координату X"));
            return;
        }

        points = dataService.getAllPoints();

        for (int i = -5; i <= 1; i++) {
            xValues.put(i, false);
        }
    }
}
