import React from 'react';
import {
  Box,
  Card,
  IconButton,
  Modal,
  Tab,
  Tabs,
  Typography,
  useTheme,
} from "@mui/material";
import { ModalContainer } from '../styles';
import CloseIcon from "@mui/icons-material/Close";
import { CampaignModalProps, SitesChartPieKeys } from '../types/modal';
import { CampaignDetail } from '../types/campaign';
import Highcharts from 'highcharts'
import HighchartsReact from 'highcharts-react-official';
import { getCampaignDetail } from '../api/campaigns';

const CampaignModal: React.FC<CampaignModalProps> = ({open, handleClose, campaignId}) => {
    const theme = useTheme();
    const [selectedTab, setSelectedTab] = React.useState<string>('sites');
    const handleChange = (_: React.SyntheticEvent, newValue: string) => {
        setSelectedTab(newValue);
    };
    const [campaign, setCampaign] = React.useState<CampaignDetail | undefined>(undefined);

    const loadCampaign = async () => {
        try {
            const response = await getCampaignDetail(campaignId);
            const sumEdades = Object.entries(response)
                .filter(([key]) => key.startsWith("edad")) 
            setCampaign(response)
        } catch (err) {
            console.error('Error in loadCampaigns:', err);
        }
    };

    React.useEffect(() => {
        loadCampaign();
    },[]);

    const SitesChartPie = React.useCallback((key: SitesChartPieKeys) => ({
        chart: {
            type: "pie",
        },
        credits: {
            enabled: false,
        },
        title: {
            text: key,
            align: "center",
            style: {
                fontSize: "15px",
            },
        },
        legend: {
            enabled: false,
        },
        plotOptions: {
            series: {
                colorByPoint: true,
                type: "pie",
                size: "100%",
                dataLabels: {
                    style: {
                        fontWeight: "normal",
                        fontSize: "10px",
                    },
                },
            },
        },
        series: [
            {
                type: "pie",
                name: "",
                data: campaign?.sites.map((item) => ({name: item.codigo_del_sitio, y: item[key]})) 
            },
        ],
    }),[campaign]);

    const PeriodChartBar = React.useMemo(() => ({
        chart: {
            type: "bar",
            width: null
        },
        credits: {
            enabled: false,
        },
        title: {
            text: "Impact by Period",
            align: "center",
            style: {
                fontSize: "15px",
            },
        },
        xAxis: {
            categories: campaign?.periods.map((item) => item.period),
            title: {
                text: null
            },
            gridLineWidth: 1,
            lineWidth: 0
        },
        yAxis: {
            min: 0,
            title: {
                text: 'Impacted Amount'
            }
        },
        plotOptions: {
            bar: {
                borderRadius: '50%',
                dataLabels: {
                    enabled: true
                },
                groupPadding: 0.1
            }
        },
        legend: {
            enabled: false,
        },
        series: [
            {
                name: 'Impacted People',
                data: campaign?.periods.map((item) => item.impactos_periodo_personas)
            },
            {
                name: 'Impacted Vehicles',
                data: campaign?.periods.map((item) => item.impactos_periodo_vehiculos)
            }
        ]
    }),[campaign]);

    const CampaignChartDonut = React.useCallback((key: string) => ({
      chart: {
        type: "pie",
      },
      credits: {
        enabled: false,
      },
      title: {
        text: key.charAt(0).toUpperCase() + key.slice(1),
        align: "center",
        style: {
          fontSize: "15px",
        },
      },
      legend: {
        enabled: false,
      },
      plotOptions: {
        series: {
          borderWidth: 0,
          colorByPoint: true,
          type: "pie",
          size: "100%",
          innerSize: "70%",
          dataLabels: {
            enabled: false,
            crop: false,
            distance: "-10%",
            style: {
              fontWeight: "normal",
              fontSize: "10px",
            },
            connectorWidth: 0,
          },
        },
      },
      subtitle: {
        text: campaign?.alcance,
        floating: true,
        verticalAlign: "middle",
        style: {
          fontSize: "18px",
          fontWeight: "normal",
          color: "black",
        },
        y: 35,
      },
      series: [
        {
          type: "pie",
          name: "Personas",
          data:  campaign && Object.entries(campaign).filter(([objKey]) =>  key === "gender" ? objKey.startsWith('hombres') || objKey.startsWith('mujeres') : objKey.startsWith(key)).map(item => [item[0],Math.round(item[1] * campaign.alcance)]),
        },
      ],
    }),
    [campaign]
    );

    return (
        <Modal
            open={open}
            onClose={handleClose}
            aria-labelledby="Create-Edit-Offer"
        >
            <ModalContainer theme={theme}>
                <Box display={"flex"} flexDirection="row-reverse">
                    <IconButton onClick={handleClose}>
                        <CloseIcon />
                    </IconButton>
                </Box>
                <Box p={4} pt={0} maxHeight={"600px"} overflow={"auto"}>
                    <Typography mb={2} variant="h5" fontWeight="bold">
                        Campaign Details
                    </Typography>
                    <Tabs
                        value={selectedTab}
                        onChange={handleChange}
                        aria-label="Tabs"
                        >
                        <Tab value="sites" label="Sites" />
                        <Tab value="periods" label="Periods" />
                        <Tab value="campaign" label="Campaign" />
                    </Tabs>
                    <Card>
                        {selectedTab === "sites" ? 
                            <Box display="grid" gridTemplateColumns="1fr 1fr" gap="40px">
                                <HighchartsReact
                                    highcharts={Highcharts}
                                    options={SitesChartPie('frecuencia_mensual')}
                                />
                                <HighchartsReact
                                    highcharts={Highcharts}
                                    options={SitesChartPie('impactos_mensuales')}
                                />
                                <HighchartsReact
                                    highcharts={Highcharts}
                                    options={SitesChartPie('frecuencia_catorcenal')}
                                />
                                <HighchartsReact
                                    highcharts={Highcharts}
                                    options={SitesChartPie('impactos_catorcenal')}
                                />
                            </Box>
                        : selectedTab === "periods" ? 
                            <HighchartsReact
                                highcharts={Highcharts}
                                options={PeriodChartBar}
                            />: 
                             <Box display="grid" gridTemplateColumns="1fr 1fr" gap="40px">
                                <HighchartsReact
                                    highcharts={Highcharts}
                                    options={CampaignChartDonut('edad')}
                                />
                                <HighchartsReact
                                    highcharts={Highcharts}
                                    options={CampaignChartDonut('nse')}
                                />
                                <HighchartsReact
                                    highcharts={Highcharts}
                                    options={CampaignChartDonut('gender')}
                                />
                            </Box>}
                    </Card>
                </Box>
            </ModalContainer>
        </Modal> 
    )
}

export default CampaignModal;