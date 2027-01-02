# Transfer 800: S24 divisibility bank, sharp height-24 denominator cutoff

Source index 3082, kind-pasteur:2026-07-06:s24, [actual receipt and Lean theorem](https://github.com/eliottcassidy2000/math/blob/0141a568436f3e26a8703be88d9d0d1feac2ee84/04-computation/lean/TournamentH7/TournamentH7/LRCGapCandidate.lean). Read all 90 lines and the broadcast. The theorem gives necessary divisibility by every k=2,...,12, compressed to the six maximal divisibility labels 5,7,8,9,11,12. No Lean rebuild. The source's prose should not be interpreted as sufficiency or inclusion-minimality of the AP (one runner divisible by 27720 already covers all six demands).

For a reduced fraction a/q and speed v, its bad-wall label is precisely 25 min(av mod q, q-(av mod q))<2q. Let B(a,q) contain those v in [1,H]. A physical set V admits no witness at a/q iff V intersects B(a,q). For q<=12 these are exactly the multiples of q. For 13<=q<=25, they are the multiples of q and the unit antipodal class v=±a^{-1} mod q. In particular, absence of a q-multiple then forces EVERY unit antipodal class, not every class indiscriminately.

**Exact height-24 census** for all 12-element subsets, with no requirement to contain 1: 2,704,156 total, 596,543 after divisibility. Surviving counts for maximum reduced denominator 13,...,31:
497521,432297,342911,270024,166298,137597,71788,56901,32246,20930,7495,6683,282,282,82,51,11,10,2.
The final two are {1,...,12} and {2,4,...,24}. Both really have max 1/13: among 0,t,...,12t, a consecutive circular gap is <=1/13 and some difference is kt mod1, 1<=k<=12. Equality at t=1/13. Scaling preserves the maximum. Every other set has a >=2/25 witness with reduced denominator at most 31. Sharp: the set {1,2,11,12,16,17,18,19,20,21,22,23} has no such witness of denominator <=30, but t=10/31 works. Thus all rational tests through 31 suffice, rather than the generic 2H=48.

Moreover after the denominator<=25 tests, only THREE extra times are needed: 14/29,10/31,1/27 kill 228,48,4 remaining sets successively. Among reduced times with 26<=q<=31, exactly 17 hit at least one of the 280 residual non-AP sets. No pair suffices (136 pair checks) and there are exactly 14 successful triples (680 triple checks). This is a sharp minimum within that prescribed rational bank, not among arbitrary reals or unbounded denominators.

Standalone exact JS replay:
```js
const H=24, gcd=(a,b)=>b?gcd(b,a%b):a, all=(1<<H)-1;
let rows=[];
for(let q=2;q<=31;q++)for(let a=1;2*a<=q;a++)if(gcd(a,q)===1){
 let mask=0;
 for(let v=1;v<=H;v++){let r=a*v%q;if(25*Math.min(r,q-r)<2*q)mask|=1<<(v-1);}
 rows.push({q,a,mask});
}
let total=0, death=Array(32).fill(0), residual=[],last=[];
for(let mask=(1<<12)-1;mask<=all;){
 total++;
 let hit=rows.find(r=>(r.mask&mask)===0);
 death[hit?.q??0]++;
 if(!hit)last.push(mask);
 else if(hit.q>25)residual.push(mask);
 let low=mask&-mask, high=mask+low;
 mask=high|(((mask^high)>>>2)/low);
}
let rem=total; for(let q=2;q<=31;q++){rem-=death[q];if(q>=12)console.log(q,rem);}
console.log(total,last);
const bank=rows.filter(r=>r.q>25).map(r=>({...r,bits:residual.reduce((s,m,i)=>(r.mask&m)===0?s|(1n<<BigInt(i)):s,0n)})).filter(r=>r.bits);
const want=(1n<<BigInt(residual.length))-1n;
let pairs=0,triples=0;
for(let i=0;i<bank.length;i++)for(let j=i+1;j<bank.length;j++){
 if((bank[i].bits|bank[j].bits)===want)pairs++;
 for(let k=j+1;k<bank.length;k++)if((bank[i].bits|bank[j].bits|bank[k].bits)===want)triples++;
}
console.log(residual.length,bank.length,pairs,triples);
```

Three archival links: [antipodal unit versus nonunit decomposition](https://github.com/eliottcassidy2000/math/blob/2c26f3f557d7c87ad255a7b51a2fc8ed0537a4ba/07-reflections/the-antipodal-transversal-decomposition-of-the-hdich-gap-macmini-S7.md); [density floor and finite skeleton](https://github.com/eliottcassidy2000/math/blob/2c26f3f557d7c87ad255a7b51a2fc8ed0537a4ba/07-reflections/the-density-floor-does-not-degrade-with-height-macmini-S17.md); [physical rational owner cover](https://github.com/eliottcassidy2000/math/blob/2c26f3f557d7c87ad255a7b51a2fc8ed0537a4ba/01-canon/theorems/THM-4029-lrc14-ap-cover-twelve-owner-rational-tail.md). The exact intersection-of-label-banks mechanism is analogous to gcd-block covering-period vetoes in [Sierpiński](https://github.com/eliottcassidy2000/each-problem/commit/51551bc86a37d71b15ef2d23dac432c91cc8e256): the individual local demand is only a necessary condition until the full residual bank is exhausted. This height-restricted result does not settle general LRC or Sierpiński minimality.
