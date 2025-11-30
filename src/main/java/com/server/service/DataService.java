package com.server.service;

import java.util.List;

import javax.ejb.Stateless;
import javax.persistence.EntityManager;
import javax.persistence.PersistenceContext;

import com.server.model.PointEntity;

@Stateless
public class DataService {

    @PersistenceContext(unitName = "MyPU")
    private EntityManager em;

    public void save(PointEntity point) {
        em.persist(point);
    }

    public List<PointEntity> getAllPoints() {
        return em.createQuery("SELECT p FROM PointEntity p", PointEntity.class).getResultList();
    }
}
