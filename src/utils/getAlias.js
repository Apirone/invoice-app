export const getAlias = (abbr = '', name = '') => {
  const [rawFirst, rawSecond] = abbr.split('@');
  const rawNetwork = rawSecond ?? rawFirst;
  const isTestnet = rawNetwork.startsWith('t') && rawNetwork.length > 3;

  const normalizedAbbr = abbr.replaceAll('gram', 'ton');
  const [first, second] = normalizedAbbr.split('@');
  const network = second ?? first;
  const token = second ? first : null;

  if (token) {
    const match = name.match(/\((.*?)\)/);
    let suffix = match ? match[1] : '';

    if (network.includes('ton')) {
      suffix = 'TON';
    }

    const result = isTestnet
      ? `${token} (${suffix} - testnet)`
      : `${token} (${suffix})`;

    return result.toUpperCase();
  }

  return abbr;
};