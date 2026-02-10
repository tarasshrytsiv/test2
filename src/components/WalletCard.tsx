'use client'

import { motion } from 'framer-motion'
import NumberFlow from '@number-flow/react'

export default function WalletCard({ data }: { data: any }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="
                bg-white
                p-8
                rounded-[24px]
                shadow-2xl
                w-full
                max-w-[450px]
                text-black
            "
        >
            <div className="flex justify-between items-start mb-10">
                <div className="flex items-center gap-3">
                    <div className="
                        w-10 h-10
                        bg-brand-orange/10
                        rounded-lg
                        flex items-center justify-center
                        text-xl
                    ">
                        🍊
                    </div>
                    <div>
                        <h2 className="font-bold text-lg leading-tight">
                            My Wallet
                        </h2>
                        <p className="text-brand-gray text-xs">
                            Joined Nov 2025
                        </p>
                    </div>
                </div>

                <div className="text-right">
                    <p className="text-brand-gray text-[10px] uppercase font-bold tracking-wider">
                        Portfolio
                    </p>
                    <p className="font-black text-lg">
                        $3,361.42
                    </p>
                </div>
            </div>

            <div className="mb-8">
                <div className="flex items-baseline gap-2">
                    <h1 className="text-5xl font-black tracking-tight">
                        <NumberFlow
                            value={Number(data.usdcBalance)}
                            format={{ minimumFractionDigits: 2, maximumFractionDigits: 2 }}
                        />
                    </h1>
                    <span className="text-2xl font-bold text-brand-gray">
                        USDC
                    </span>
                </div>

                <div className="flex items-center gap-2 mt-1">
                    <span className="text-green-600 font-bold">
                        +$23.43 (5.2%)
                    </span>
                    <span className="text-brand-gray text-sm font-medium">
                        Today
                    </span>
                </div>
            </div>

            <div className="flex gap-4">
                <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    className="
                        flex-1
                        bg-orange-700
                        hover:bg-brand-orange/90
                        text-white
                        py-4
                        rounded-2xl
                        font-bold
                        transition-colors
                    "
                >
                    Deposit
                </motion.button>

                <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    className="
                        flex-1
                        bg-white
                        text-black
                        py-4
                        rounded-2xl
                        font-bold
                        border
                        border-brand-gray
                        transition-colors
                        hover:bg-brand-gray/20
                    "
                >
                    Withdraw
                </motion.button>
            </div>
        </motion.div>
    )
}