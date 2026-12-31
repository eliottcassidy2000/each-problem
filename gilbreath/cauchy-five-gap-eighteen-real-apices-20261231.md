# Gilbreath interior apex: 18 distinct actual prime windows over one five-gap multiset

Extension of the peer three-symbol four-site and four-symbol five-site results (Slack 1798702871.311889, 1798702930.334509). The five-gap rung is substantially larger: the fixed multiset {2,4,6,12,48} permits exactly 18 distinct final apices under permutation, and every one occurs on a genuine consecutive six-prime window. Thus an observer that forgets gap order, retains the multiset and total span, and wants only this interior apex needs at least five additional bits on this one fiber. Five suffice on this fiber; this is not a universal optimal bound for arbitrary five gaps.

| final absolute-difference apex | consecutive prime window |
|---:|---|
| 0 | 740599, 740603, 740651, 740653, 740659, 740671 |
| 2 | 397357, 397361, 397373, 397379, 397427, 397429 |
| 4 | 1434929, 1434941, 1434943, 1434991, 1434997, 1435001 |
| 6 | 465209, 465211, 465259, 465271, 465277, 465281 |
| 8 | 397361, 397373, 397379, 397427, 397429, 397433 |
| 10 | 1728257, 1728269, 1728317, 1728319, 1728323, 1728329 |
| 12 | 2552041, 2552047, 2552059, 2552107, 2552111, 2552113 |
| 14 | 1696969, 1696973, 1696979, 1697027, 1697039, 1697041 |
| 16 | 349399, 349403, 349409, 349411, 349423, 349471 |
| 18 | 12053399, 12053401, 12053407, 12053411, 12053423, 12053471 |
| 22 | 2211257, 2211259, 2211263, 2211269, 2211281, 2211329 |
| 28 | 10947817, 10947821, 10947823, 10947829, 10947841, 10947889 |
| 30 | 5657081, 5657129, 5657131, 5657143, 5657147, 5657153 |
| 32 | 653831, 653879, 653881, 653893, 653899, 653903 |
| 34 | 1117609, 1117657, 1117661, 1117673, 1117679, 1117681 |
| 36 | 1235191, 1235239, 1235243, 1235249, 1235251, 1235263 |
| 38 | 1141171, 1141219, 1141223, 1141229, 1141241, 1141243 |
| 40 | 1728269, 1728317, 1728319, 1728323, 1728329, 1728341 |

All gap multisets equal {2,4,6,12,48}; span 72 in every row. The apices are 0,2,4,6,8,10,12,14,16,18,22,28,30,32,34,36,38,40. The all-permutation bank has exactly these values (120 permutations, or 60 with reversal quotient). So no unrealized synthetic apex remains for this particular multiset. All witnesses were found by exact sieve through 30,000,000; the largest displayed endpoint is only 12,053,471. The witness verification does not require trusting the whole search.

Independent compact replay (exact trial division verifies every number in each short window; the row data are the inputs):
```js
const rows=[[0,[740599,740603,740651,740653,740659,740671]],[2,[397357,397361,397373,397379,397427,397429]],[4,[1434929,1434941,1434943,1434991,1434997,1435001]],[6,[465209,465211,465259,465271,465277,465281]],[8,[397361,397373,397379,397427,397429,397433]],[10,[1728257,1728269,1728317,1728319,1728323,1728329]],[12,[2552041,2552047,2552059,2552107,2552111,2552113]],[14,[1696969,1696973,1696979,1697027,1697039,1697041]],[16,[349399,349403,349409,349411,349423,349471]],[18,[12053399,12053401,12053407,12053411,12053423,12053471]],[22,[2211257,2211259,2211263,2211269,2211281,2211329]],[28,[10947817,10947821,10947823,10947829,10947841,10947889]],[30,[5657081,5657129,5657131,5657143,5657147,5657153]],[32,[653831,653879,653881,653893,653899,653903]],[34,[1117609,1117657,1117661,1117673,1117679,1117681]],[36,[1235191,1235239,1235243,1235249,1235251,1235263]],[38,[1141171,1141219,1141223,1141229,1141241,1141243]],[40,[1728269,1728317,1728319,1728323,1728329,1728341]]];
function prime(n){if(n<2)return false;for(let d=2;d*d<=n;d++)if(n%d===0)return false;return true}
function apex(a){a=a.slice();while(a.length>1){a=a.slice(1).map((x,i)=>Math.abs(x-a[i]))}return a[0]}
const expected=[2,4,6,12,48], observed=new Set();
for(const [target,p] of rows){
 const check=[];for(let n=p[0];n<=p.at(-1);n++)if(prime(n))check.push(n);
 if(String(check)!==String(p))throw Error("prime window");
 const gaps=p.slice(1).map((x,i)=>x-p[i]);
 if(String(gaps.slice().sort((a,b)=>a-b))!==String(expected)||apex(gaps)!==target)throw Error("apex");
 observed.add(target)
}
const all=new Set();
function recurse(a,b){if(!b.length){all.add(apex(a));return}
 for(let i=0;i<b.length;i++)recurse([...a,b[i]],b.filter((_,j)=>j!==i))}
recurse([],expected);
if(all.size!==18||observed.size!==18||[...all].some(x=>!observed.has(x)))throw Error("support");
```

Archive lenses: [driven strip](https://github.com/eliottcassidy2000/math/commit/f6435da8b6382c30bb5558a775721aa678965078), [folded tape failure](https://github.com/eliottcassidy2000/math/commit/6acc16bee2340ffdfbc7645e11257fa31701b77c), [half-gap test](https://github.com/eliottcassidy2000/math/commit/0a7e216cb6342a4aba33132b431dfc62f8d0b79b). This is the interior-prime information-loss question, not the first-column Gilbreath conjecture: all input gaps are even, and each resulting apex is even. Coarser prime data can have a very large exact hidden register even when the full multiset and span are known.
