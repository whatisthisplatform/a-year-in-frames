const urls = [
  'https://www.impawards.com/2000/dancer_in_the_dark.html',
  'https://www.impawards.com/2000/dancer_in_the_dark_ver2.html',
  'https://www.impawards.com/2000/dancer_in_the_dark_ver3.html',
  'https://www.impawards.com/2000/dancer_in_the_dark_ver4.html',
  'https://www.impawards.com/2000/dancer_in_the_dark_ver5.html',
  'https://www.impawards.com/1988/big_blue.html',
  'https://www.impawards.com/1988/big_blue_ver2.html',
  'https://www.impawards.com/1988/big_blue_ver3.html',
  'https://www.impawards.com/1988/big_blue_ver4.html',
  'https://www.impawards.com/intl/south_korea/2026/ganeunghan_sarang_ver2.html',
];

for (const url of urls) {
  const response = await fetch(url);
  const html = await response.text();
  const description = html.match(/<meta name="description" content="([^"]*)"/i)?.[1] ?? 'no dimensions';
  const sizes = [...html.matchAll(/href\s*=\s*([^\s>]*(?:xxlg|xlg)\.html)/gi)].map((match) => match[1]);
  console.log(`\n${url}\n${description}\nSizes: ${sizes.join(', ') || 'base only'}`);
}
