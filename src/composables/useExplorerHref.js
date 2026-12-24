/**
 * @param {string} currency 
 * @param {string} type 
 * @param {string} value 
 * @param {string} abbr 
 * @returns 
 */
function getExplorerHref(currency, type, value, abbr = '') {
  if (!(currency && type && value && abbr)) {
      return
  }
  if (currency) {
    currency = currency.toLowerCase()
  }
  if (abbr) {
    abbr = abbr.toLowerCase()
  }

  let explorer = 'blockchair.com'
  let from = '?utm_source=apirone'

  const isTron = currency.includes('tron') || currency.includes('trc20')
  if (isTron) {
    const isTestnet = currency.includes('testnet') || abbr.includes('ttrx')
    explorer = (isTestnet ? 'shasta.' : '') + 'tronscan.org'
    currency = '#'
  }

  const isEth = abbr.includes('eth')
  if (isEth) {
    const isTestnet = abbr.includes('teth')
    explorer = (isTestnet ? 'sepolia.' : '') + 'etherscan.io'
  }

  const isTon = abbr.includes('ton') || abbr.includes('gram')
  if (isTon) {
    const isTestnet = abbr.includes('tton') || abbr.includes('tgram')
    explorer = (isTestnet ? 'testnet.' : '') + 'tonscan.org'
  }

  const isSol = abbr.includes('sol')
  if (isSol) {
    explorer = 'explorer.solana.com'
    const isTestnet = abbr.includes('tsol')
    if (isTestnet) {
      from += '&cluster=devnet'
    }

  }

  const isBnb = abbr.includes('bnb')
  if (isBnb) {
    const isTestnet = abbr.includes('tbnb')
    explorer = (isTestnet ? 'testnet.' : '') + 'bscscan.com'
  }

  const isBtc = abbr === 'btc'
  if (isBtc) {
    explorer = 'explorer.apirone.com'
  }
  else {
    const isTestnet = abbr.includes('tbtc')
    if (isTestnet) {
      currency = 'bitcoin/testnet'
    }
  }

  if (isEth || isTon || isBnb || isBtc || isSol) {
    currency = ''
  }
  else {
    currency = currency
      .replaceAll(' ', '-')
      .replaceAll('(', '/')
      .replaceAll(')', '')
  }

  if (type === 'transaction' && (isEth || isTon || isBnb || isBtc || isSol)) {
    type = 'tx'
  }

  const pathParts = [currency, type, value].filter(Boolean).join('/')

  const source = explorer == 'blockchair.com' ? '?from=apirone' : from

  return `https://${explorer}/${pathParts}${source}`
}

export default function() {
  return {
    getExplorerHref,
  }
}