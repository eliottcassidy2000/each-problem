# S86c: four shifted grids restore the consecutive cover maximizer in the entire bounded primitive bank

Source [codex S86c](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L50523), actual [LRCEventMeasureBridge.lean](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lean/TournamentH7/TournamentH7/LRCEventMeasureBridge.lean). Source's event handoff is sound. The [shifted-probe observation](https://github.com/eliottcassidy2000/each-problem/commit/2da9c97fcfcc99a6344aec623547ae089a8ddbe5) gives a nested family of concrete measurable upper carriers for the dense event.

For an anchored primitive integer offset set E subset {0,...,14}, |E|=k=8,...,13, define D_L(E) as the intersection of the L equal-origin shifts of the seven-bin all-occupied event, shifts j/(7L). Then D_1 is the usual p0, D_1 superset D_2 superset D_4 superset D_8 superset D (actual dense set). Let G=G_P be the small-speed safe event. Exactly

    W = mu(G \ D)
      = mu(G)-mu(D_L)+mu(D_L\G)+mu(G intersect (D_L\D)).

The last two terms are nonnegative; this makes the abstract Bonferroni bridge a quantified nested approximation with explicit slack terms. The S84 event difference bound still applies.

## Full exact bounded census

All 9,892 primitive anchored shapes (gcd of their positive offsets one), no sampling. Common denominator 20,180,160 = 56 lcm(1,...,14), 3,585 grid endpoints. Every phase passes a grid boundary only at an endpoint of this grid; all the shifted cover flags are constant on each intervening open cell. The exact maxima are:

| k | shapes | L=1 | L=2 | L=4 | L=8 |
|---:|---:|---:|---:|---:|---:|
|8|3431|481/1470|577/2940|9/70|93/980|
|9|3003|2447/5880|293/980|5351/23520|1153/5880|
|10|2002|8899/17640|17/45|2327/7840|6131/23520|
|11|1001|3419/5880|1769/3528|31357/70560|28957/70560|
|12|364|11381/17640|215951/388080|99233/194040|6581/13860|
|13|91|12023/17640|6731/10780|230191/388080|10663/18480|

Every listed maximum has exactly one attaining shape in this anchored bank. For L=1, k=12 the maximizer is {0,...,10,12}; k=13 it is {0,...,10,12,14}. For L=2 the sole nonconsecutive maximizer is at k=13, {0,2,3,...,12,14}. For L=4 and L=8, **consecutive E={0,...,k-1} is the unique maximizer at every k**, including 12 and 13. This is a genuine marked observation transition, not an assertion that the complete unbounded wide-bank theorem is solved.

Combining the L=8 maxima with the archived exact safe-mass floors (independently replayed at S82), min G_P = cap_k for |P|=13-k, gives the following rigorous joint witness lower bounds for every bounded primitive E and all such P:

- k=8: W >= 337/1176.
- k=9: W >= 250711/840840.
- k=10: W >= 105097/305760.
- k=11: W >= 288839/917280.
- k=12: W >= 757/1980.
- k=13: W >= 7817/18480.

All clear the required 14249/252252 on these rows. This decoupled estimate is weaker than the earlier full bounded joint W census (S5); it supplies a much shorter event certificate that needs only shape maxima and the already computed safe floor. In particular it neither proves full unbounded extrema nor removes the physical finite-ruler hypothesis.

## Replay

The nested shifted cover flags are computed simultaneously for every positive-offset mask with bitset subset OR. The fixed anchor 0 is included in every shifted mask in its actual bin. Shift order (0,4,2,6,1,3,5,7) in units 1/56 makes each prefix of length 1,2,4,8 exactly the desired equally spaced bank. Every arithmetic operation is integer-exact at the chosen denominator.

```js

const gcd=(a,b)=>b?gcd(b,a%b):a;let L=1;for(let i=1;i<=14;i++)L=L*i/gcd(L,i);
const D=56*L;let cuts=new Set([0,D]);for(let e=1;e<=14;e++)for(let j=0;j<=56*e;j++)cuts.add(j*L/e);
let a=[...cuts].sort((a,b)=>a-b);const N=1<<14,pop=new Uint8Array(N),primitive=new Uint8Array(N),use=new Uint8Array(N),lsb=new Uint8Array(N),rest=new Uint16Array(N);let counts=Array(15).fill(0),gcds=new Uint8Array(N);
for(let m=1;m<N;m++){let b=m&-m,i=31-Math.clz32(b),r=m^b;lsb[m]=i;rest[m]=r;pop[m]=pop[r]+1;gcds[m]=gcd(gcds[r],i+1);if(gcds[m]===1&&pop[m]>=7&&pop[m]<=12){use[m]=1;counts[pop[m]+1]++}}
let all=Array.from({length:4},()=>new Int32Array(N));let P=new Uint8Array(N),still=new Uint8Array(N);
let levels=[1,2,4,8],shiftOrder=[0,4,2,6,1,3,5,7];
for(let j=1;j<a.length;j++){let t=a[j-1]+a[j],w=a[j]-a[j-1];still.fill(1);
for(let z=0;z<8;z++){let shift=shiftOrder[z],bins=new Uint8Array(14);for(let e=1;e<=14;e++){let ph=(e*t-shift*2*D/56+2*D)%(2*D);bins[e-1]=1<<Math.floor(ph*7/(2*D))}
let anchor=(2*D-shift*2*D/56)%(2*D);P[0]=1<<Math.floor(anchor*7/(2*D));
for(let m=1;m<N;m++)P[m]=P[rest[m]]|bins[lsb[m]];
for(let m=1;m<N;m++)if(P[m]!==127)still[m]=0;
let q=levels.indexOf(z+1);if(q>=0)for(let m=1;m<N;m++)if(use[m]&&still[m])all[q][m]+=w;
}
}
let out=[];for(let k=8;k<=13;k++){let ma=levels.map((_,i)=>{let best=-1,mask=0,ties=0;for(let m=1;m<N;m++)if(use[m]&&pop[m]===k-1){let u=all[i][m];if(u>best){best=u;mask=m;ties=1}else if(u===best)ties++}let g=gcd(best,D);return {num:best/g,den:D/g,mask:E(mask),ties}});out.push({k,count:counts[k],max:ma})}
function E(m){return [0,...Array.from({length:14},(_,i)=>i+1).filter(e=>m>>(e-1)&1)]}
console.log({D,breakpoints:a.length,out});
```

Three archive lenses: [generic versus exceptional detuned dispatch](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L17341-L17349), [equidecomposability versus scalar coverage](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L43921-L43929), [relative homology obstruction](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L67147-L67155). The actual interval intersection is the additional register; no Lean replay, unconditional wide-shape claim, or general LRC proof.
