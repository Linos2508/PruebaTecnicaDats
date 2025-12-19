export interface CampaignModalProps {
    open: boolean;
    handleClose: () => void;
    campaignId: string;
}

export type SitesChartPieKeys = 
    | 'frecuencia_mensual'
    | 'impactos_mensuales'
    | 'frecuencia_catorcenal'
    | 'impactos_catorcenal'