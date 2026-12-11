/* Saudi official-product reference snapshots, checked 11/12/2026.
 * These are price/size observations; not live quotes, not guessed prices.
 * Keep the original fragrance IDs, concentration, source notes and personal data.
 */
const h119PriceEvidence={
 'chanel-bleu-edp':[769,100],
 'chanel-allure-extreme':[769,100],
 'chanel-allure-sport-edt':[479,50],
 'chanel-platinum-egoiste':[666,100],
 'dior-sauvage-edt':[475,60],
 'dior-homme-intense':[765,100],
 'versace-eros-edp':[460,50,'https://www.versace.com/sa/en/men/accessories/fragrances-body-care/eros/eros-edp-50-ml/R740108-R050MLS_RNUL.html'],
 'versace-dylan-blue':[530,100],
 'prada-carbon-edt':[590,100],
 'amouage-reflection':[1550,100],
 'amouage-interlude':[1550,100,'https://amouage.com/en-ksa/products/interlude-man-100ml'],
 'xerjoff-naxos':[830,100],
 'chanel-bleu-parfum':[914,100],
 'chanel-edition-blanche':[769,100],
 'prada-ocean-edp':[690,100],
 'xerjoff-renaissance':[833,100],
 'dior-homme-sport':[730,125],
 'dior-sauvage-elixir':[1275,100],
 'dior-sauvage-edp':[765,100],
 'dior-fahrenheit':[1000,200],
 'dior-homme-cologne':[485,75],
 'bvlgari-tygar':[1995,125],
 'armani-swy-intensely':[669,100],
 'armani-profondo-edp':[764,100],
 'ysl-myslf-edp':[766,100]
};
for(const x of scentAll()){
 const p=h119PriceEvidence[x[0]];
 if(p&&(!Number.isFinite(x[10])||!Number.isFinite(x[11])||x[11]<=0)){
  x[10]=p[0];x[11]=p[1];x[12]=p[2]||x[8];x[13]='11/12/2026';
 }
}
