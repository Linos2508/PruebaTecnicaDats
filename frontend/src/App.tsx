import { useState, useEffect } from 'react';
import { CampaignTable } from './components/CampaignTable';
import { DateRangeForm } from './components/DateRangeForm';
import { Campaign } from './types/campaign';
import { getCampaigns } from './api/campaigns';
import CampaignModal from './components/CampaignModal';

function App() {
    const [campaigns, setCampaigns] = useState<Campaign[]>([]);
    const [totalRows, setTotalRows] = useState<number>(0);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [page, setPage] = useState(0);
    const [pageSize] = useState(5);
    const [startDate, setStartDate] = useState<string | undefined>(undefined);
    const [endDate, setEndDate] = useState<string | undefined>(undefined);
    const [selectedCampaign, setSelectedCampaign] = useState<Campaign | undefined>(undefined);
    const [tipoCampania, setTipoCampania] = useState<string | undefined>();
    const [open, setOpen] = useState<boolean>(false);
    

    useEffect(() => {
        loadCampaigns();
    }, [page, pageSize, tipoCampania, startDate, endDate]);

    const loadCampaigns = async () => {
        try {
            setLoading(true);
            setError(null);
            const response = await getCampaigns(page, pageSize, tipoCampania, startDate, endDate);
            if (Array.isArray(response.data)) {
                setCampaigns(response.data);
                setTotalRows(response.total);
            } else {
                console.error('Invalid response format:', response);
                setError('Invalid data format received from server');
            }
        } catch (err) {
            console.error('Error in loadCampaigns:', err);
            setError(err instanceof Error ? err.message : 'Error loading campaigns');
            setCampaigns([]); // Reset campaigns on error
        } finally {
            setLoading(false);
        }
    };

    const handleDateRangeSubmit = async (startDate: string, endDate: string) => {
        setStartDate(startDate);
        setEndDate(endDate);
        setPage(0);
    };

    const handleTipoCampaniaChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
        const value = event.target.value;
        setTipoCampania(value === '' ? undefined : value);
        setPage(0);
    };

    const handleCampaignSelection = (campaign: Campaign) => {
        setSelectedCampaign(campaign);
        setOpen(true);
    }

    const handleClose = () => {
        setOpen(false);
        setSelectedCampaign(undefined);
    }

    if (error) {
        return <div className="text-red-600">{error}</div>;
    }

    return (
        <div className="app-container">
            <h1 className="app-title">Campaign Analytics</h1>

            <div className="section">
                <h2 className="section-title">Search by Date Range</h2>
                <DateRangeForm onSubmit={handleDateRangeSubmit} />
            </div>

            <div className="form-group">
                <label htmlFor="tipoCampania">
                    Campaign Type
                </label>
                <select
                    id="tipoCampania"
                    value={tipoCampania || ''}
                    onChange={handleTipoCampaniaChange}
                >
                    <option value="">All Types</option>
                    <option value="mensual">Mensual</option>
                    <option value="catorcenal">Catorcenal</option>
                </select>
            </div>

            {loading ? (
                <div>Loading...</div>
            ) : (
                <>
                    <CampaignTable
                        data={campaigns}
                        onRowClick={handleCampaignSelection}
                    />
                    <div className="mt-4 flex justify-between">
                        <button
                            onClick={() => setPage(p => Math.max(0, p - 1))}
                            disabled={page === 0}
                            className="px-4 py-2 border rounded disabled:opacity-50"
                        >
                            Previous
                        </button>
                        <button
                            onClick={() => setPage(p => p + 1)}
                            disabled={(page * pageSize) + campaigns.length == totalRows }
                            className="px-4 py-2 border rounded disabled:opacity-50"
                        >
                            Next
                        </button>
                        {selectedCampaign && <CampaignModal open={open} handleClose={handleClose} campaignId={selectedCampaign.name} />}
                    </div>
                </>
            )} 
        </div>
    );
}

export default App;
