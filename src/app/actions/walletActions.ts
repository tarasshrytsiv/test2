import data from '../../../public/mockedAPI/mockedAPI.json' with { type: 'json' };

export async function getFullWalletData() {
    return data.wallet
}