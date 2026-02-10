import { getFullWalletData } from './actions/walletActions'
import WalletCard from '../components/WalletCard'
import PnLCard from '../components/PnLCard'

export default async function Home() {
    const data = await getFullWalletData()

    return (
        <main className="
            min-h-screen
            bg-orange-700
            flex
            flex-col
            md:flex-row
            items-center
            justify-center
            p-6
            gap-8
        ">
            <WalletCard data={data} />
            <PnLCard initialPnl={data.pnl} />
        </main>
    )
}