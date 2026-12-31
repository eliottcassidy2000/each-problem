# Transfer 1883 — S570 exact reduced-pair pinch denominator and Farey gate

Actual source [checker](https://github.com/eliottcassidy2000/math/blob/6a4ec27de9f45f51c4dcc779f95b4c8704d2446f/04-computation/lrc_witness_or_core_s570.py) and [HYP-2082](https://github.com/eliottcassidy2000/math/blob/6a4ec27de9f45f51c4dcc779f95b4c8704d2446f/05-knowledge/hypotheses/HYP-2082-lrc-witness-or-core-checker.md). The archive's exact-M pair/antipode hypothesis is true universally, and the second-gap clue has a sharper pair-specific obstruction.

For at least two distinct positive integer speeds, M=max_t min_i||v_i t|| is attained on a pair-sum clock, without a separate antipode bank. If M<1/2 any active function at a positive maximum is affine locally (no zero, no peak). The minimum cannot have a local maximum unless two active slopes have opposite signs (otherwise move a small distance in their common increasing direction). Their common value forces (x+y)t integer. If M=1/2 every speed is at an antipode simultaneously, hence any pair sum is again integral. Repeated speeds can simply be deduplicated for this assertion; a one-speed instance is handled separately. This removes a bounded-audit hypothesis, not the unrestricted lower bound conjecture.

## Exact reduced pair gate

Fix distinct x,y, g=gcd(x,y), u=x/g, m=(x+y)/g. At a pinch t=j/(x+y), an active signed distance a/d in lowest terms, 0<a/d<1/2, is possible precisely when d|m. For its positive orientation solve u j≡a(m/d) mod m; since gcd(u,m)=1 there is a unique j0 mod m. ALL physical clocks with that orientation are j=j0+ℓm, ℓ=0,…,g−1. Negative orientation is reflection. Thus there are exactly g reflected pairs of possible times, not x+y full samples per prescribed value. Test other runner distances directly to retain actual feasibility; opposite active slopes guarantee a local max only if all others are at least a/d. Global maximality still requires comparing all feasible pinch heights.

Consequently the reduced denominator of M divides some reduced pair sum m, not merely an unreduced pair sum. With n=k+1 for k distinct speeds, the gap (1/n,2/(2n−1)) lies between Farey neighbors of determinant 1. Any reduced fraction a/d strictly between satisfies a≥3 and d≥3n−1: express (a,d)=s(1,n)+t(2,2n−1) with positive integer s,t by unimodularity. More generally this holds with componentwise sum of any ordered Farey neighbors. Therefore if every reduced pair sum is <3n−1, a strict gap counterexample is impossible; conditional on M≥1/n the only alternatives are M=1/n or M≥2/(2n−1). If the reduced-pair-sum ceiling is higher, it suffices to list fractions in the Farey cone whose denominators divide an actual reduced pair sum, then check only the literal lifted clocks above. The obstruction is a joint pair label: a large raw sum with high gcd may contribute nothing. No assertion that the gap is empty at arbitrary height.

## Independent exact replays

The physical lift formula was checked for all distinct x,y≤35, d|m, reduced a/d<1/2: 595 pairs, 7,766 prescribed values, 9,928 positive-orientation clocks. All 4,485 archived primitive-box rows were independently replayed with only pair sums; tight counts 1,2,2,1, no strict gap rows. Code:

```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
let count=0,slots=0,tests=0;
for(let x=1;x<=35;x++)for(let y=x+1;y<=35;y++){
 let g=gcd(x,y),m=(x+y)/g,U=x/g;
 for(let d=3;d<=m;d++)if(m%d==0)for(let a=1;2*a<d;a++)if(gcd(a,d)==1){
  let want=[];for(let j=0;j<x+y;j++)if((x*j%(x+y))*d==a*(x+y))want.push(j);
  let j0=0;while((U*j0)%m!=a*(m/d))j0++;
  let got=Array.from({length:g},(_,i)=>j0+i*m);
  if(JSON.stringify(want)!=JSON.stringify(got))throw Error([x,y,a,d]);
  tests++;slots+=got.length
 }count++
}
console.log({count,tests,slots})
for(let [k,v] of [[3,20],[4,16],[5,13],[6,11]]){
 let total=0,tight=0,gap=0;
 function go(a){
  if(a.length<k){for(let x=(a.at(-1)||0)+1;x<=v-(k-a.length-1);x++)go([...a,x]);return}
  if(a.reduce(gcd)!=1)return;total++;let best=[0,1];
  for(let i=0;i<k;i++)for(let j=i+1;j<k;j++){
   let d=a[i]+a[j];for(let t=1;t<=d/2;t++){
    let p=Math.min(...a.map(w=>Math.min(w*t%d,d-w*t%d)));
    if(p*best[1]>best[0]*d)best=[p,d]
   }
  }
  let n=k+1;if(best[0]*n==best[1])tight++;
  if(best[0]*n>best[1]&&best[0]*(2*n-1)<2*best[1])gap++;
 }go([]);console.log({k,v,total,tight,gap})
}
```

Archive lenses: [separate Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac) distinguish minimal clocks from raw periods; [fractional base fibers](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354) retain all physical lifts; [marked Bézout](https://github.com/eliottcassidy2000/math/commit/e2843226f04312b0951c21a49c44147fffb79e9a) gives the inverse and the Farey coefficient basis. Littlewood's recent [all-height triple replacement](https://github.com/eliottcassidy2000/proven-conjectures/commit/aa933952b9a0d0ce968ceda5201f3d9971ae2c62) is complementary, certifying a restricted neighborhood regardless of pair-height ceiling.
