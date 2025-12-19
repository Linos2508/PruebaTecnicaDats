from sqlalchemy.orm import Session
from sqlalchemy import and_
from datetime import datetime
from typing import Optional
from . import models, schemas

def get_campaigns(
    db: Session,
    skip: int = 0,
    limit: int = 10,
    tipo_campania: Optional[str] = None,
    start_date: Optional[datetime] = None,
    end_date: Optional[datetime] = None,
):
    query = db.query(models.Campaign)
    if tipo_campania:
        query = query.filter(models.Campaign.tipo_campania == tipo_campania)
    if start_date and end_date:
        query = query.filter(
            models.Campaign.fecha_inicio <= end_date,
            models.Campaign.fecha_fin >= start_date
        )

    return {
        "data": query.offset(skip).limit(limit).all(), 
        "total": query.count()
    }

def get_campaign(db: Session, campaign_id: str):
    return db.query(models.Campaign).filter(models.Campaign.name == campaign_id).first()

def search_campaigns_by_date(
    db: Session,
    start_date: datetime,
    end_date: datetime
):
    return db.query(models.Campaign).filter(
        and_(
            models.Campaign.fecha_inicio <= end_date,
            models.Campaign.fecha_fin >= start_date
        )
    ).all()

def get_campaign_sites(db: Session, campaign_id: str):
    query = db.query(models.CampaignSite)
    return query.filter(models.CampaignSite.campaign_name == campaign_id).all()

def get_campaign_periods(db: Session, campaign_id: str):
    query = db.query(models.CampaignPeriod)
    return query.filter(models.CampaignPeriod.campaign_name == campaign_id).all()