import data from '../../../public/mockedAPI/mockedAPI.json' with { type: 'json' };

export async function getProfitLossData() {
    return data.profitLoss
}