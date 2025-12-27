import DataTable from '@/components/DataTable'
import { headers } from 'next/headers'
import Link from 'next/link'
import Image from 'next/image'
import { cn } from '@/lib/utils'
import { TrendingDown, TrendingUp } from 'lucide-react'


const columns : DataTableColumn<TrendingCoin>[] = [
  {
    header:'Name',
    cellClassName: 'name-cell',
    cell: (coin)=>{
      const item = coin.item;

      return(
        <Link href={`/coins/${item.id}`}>
          <Image src={item.large} alt={item.name} width={36} height={36}/>
          <p>{item.name}</p>
        </Link>
      )
      },
  },
  {
    header: '24h Change',
    cellClassName: 'name-cell',
    cell: (coin) =>{ 
      const item = coin.item;
      const isTrendingUP = item.data.price_change_percentage_24h.usd > 0;
      return(
        <div className={cn('price-change', isTrendingUP ? 'text-green-500': 'text-red-500')}>
          <p>
            {isTrendingUP? (
              <TrendingUp width={16} height={16}/>
            ): <TrendingDown width={16} height={16}/>}
          </p>
        </div>
      );
    },
  },
  {
    header: 'Price',
    cellClassName: 'price-cell',
    cell: (coin) => coin.item.data.price
  }
]

const page = () => {
  return (
    <main className='main-container'>
      <section className='home-grid'>
        <div id='coin-overview'>
          <div className='header'>
              <Image src="https://assets.coingecko.com/coins/images/1/large/bitcoin.png" width={56} height={56} alt="bitcoin"></Image>
              <div className='info'>
                <p>Bitcoin/ BTC</p>
                <h1>$89,113.00</h1>
              </div>
          </div>
        </div>
        <p>
          Trending Coins
          <DataTable data={[]} columns={[{header: 'Title'}, {header: 'Price'}]}></DataTable>
        </p>
      </section>
      <section className='w-full mt-7 space-y-4'>
        <p>
          Categories
        </p>
      </section>
    </main>
  )
}

export default page