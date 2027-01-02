# S85b: physical safe mass from the two-dimensional strip area

Actual [S85b source](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L50675) and [LRCWitnessPartA.lean](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lean/TournamentH7/TournamentH7/LRCWitnessPartA.lean) read. The latter proves arithmetic glue conditional on a finite-ruler error estimate for a witness statistic. Here is a concrete estimate for the actual physical safe-time mass, with a different normalization.

Let P be positive integer slow speeds, E nonempty integer offsets, M>0 integer and M+e>0. Write delta=1/14. On the slow-fast torus put

    F(x,y) = 1[||p x|| >= delta for all p in P]
             * 1[||y+e x|| >= delta for all e in E],
    A = integral over the 2-torus of F,
    A_M = integral_0^1 F(t,Mt) dt.

The latter is exactly the physical safe measure for P union {M+e:e in E}. For fixed y the horizontal section F_y is a finite union of circular intervals. Let c(y) be its number of proper interval components, zero for the empty or whole circle. Up to isolated endpoint conventions, one interval's count on a translated M-point regular grid differs from M times its length by at most 1. Splitting the physical integral into M blocks and using x=(j+y)/M proves

    A_M = (1/M) integral_0^1 sum_{j=0}^{M-1} F((j+y)/M,y) dy,
    |A_M-A| <= (1/M) integral_0^1 c(y) dy <= (sum_P p + sum_E |e|)/M.

Indeed the horizontal slice has at most 2 sum_P p + 2 sum_E |e| potential endpoints; proper components use two. Degenerate endpoint-only components can be counted with coincident boundary multiplicity, or discarded from the integral for a.e. y. Offset e=0 only restricts y. This proves a concrete finite-M result without equating A with witnessG2. When recentering the fast reference, the offset tariff sum |e| is minimized at a median (while the reference M itself also changes).

The sharper integral of c(y) charges only actual exposed boundaries; all irrelevant cuts cancel. A is exactly the mean total gap-excess length, not the measure of its positivity:

    A = integral_{x in G_P} sum_i (g_i(x)-1/7)_+ dx.

Here g_i are the circular gaps of E phases. Let W = mu{x in G_P:max gap>1/7}; let B count distinct signed nonzero differences of E. For B>0,

    A >= W^2/(2B).

Proof: for 0<=s<=W/B, the set maxgap in (1/7,1/7+s] has measure <=Bs, by the distinct difference strip argument of S84. The single coincident-phase case has maxgap 1 and does not lie in that strip (B>=2, W<=1). Integrate the lower bound W-Bs by layer cake. For B=0, A=(6/7)W. Consequently a quantitative actual-mass lower bound is

    A_M >= W^2/(2B) - (sum_P p + sum_E |e|)/M  (B>0).

This may be weaker as an existence threshold than S82's nearest phase argument, but controls the full physical mass. It does not prove the unrestricted large-cluster floor.

### Exact replay

Compute A by partitioning the slow circle at the rational small-speed boundaries and all difference phase crossings and gap=1/7 crossings. The sum of gap excesses is affine within each open cell; the exact midpoint therefore integrates it. Physical A_M is computed by direct intersection of the safe intervals. Twelve exact rational comparisons across four banks and M=15,27,44 all satisfy the bound; no floating tolerance.

- P={1,2,3}, E={-2,0,3}, M=15: A=817/1960, A_M=1688/4095, W=29/42, absolute error 1061/229320 <= 11/15.
- P={1,2,3}, E={-2,0,3}, M=27: A=817/1960, A_M=1301/3150, W=29/42, absolute error 337/88200 <= 11/27.
- P={1,2,3}, E={-2,0,3}, M=44: A=817/1960, A_M=31882/75999, W=29/42, absolute error 1159/434280 <= 1/4.
- P={1,3,5}, E={-3,-1,1,4}, M=15: A=34253/102900, A_M=2581/7980, W=68/105, absolute error 3077/325850 <= 6/5.
- P={1,3,5}, E={-3,-1,1,4}, M=27: A=34253/102900, A_M=95789/296205, W=68/105, absolute error 393499/41468700 <= 2/3.
- P={1,3,5}, E={-3,-1,1,4}, M=44: A=34253/102900, A_M=73847/216720, W=68/105, absolute error 417967/53096400 <= 9/22.
- P={1,2,4,7,9}, E={-4,-2,0,1,3,5,6,7}, M=15: A=25217/259308, A_M=10937/120120, W=23/49, absolute error 2297791/370810440 <= 17/5.
- P={1,2,4,7,9}, E={-4,-2,0,1,3,5,6,7}, M=27: A=25217/259308, A_M=406704679/4552178400, W=23/49, absolute error 1763134129/223056741600 <= 17/9.
- P={1,2,4,7,9}, E={-4,-2,0,1,3,5,6,7}, M=44: A=25217/259308, A_M=7094641/63839160, W=23/49, absolute error 18615571/1340622360 <= 51/44.
- P={1,2,3,5,7,9}, E={-3,-2,-1,0,1,2,3}, M=15: A=349397/4321800, A_M=180667/1949220, W=1601/4410, absolute error 1256677/106124200 <= 13/5.
- P={1,2,3,5,7,9}, E={-3,-2,-1,0,1,2,3}, M=27: A=349397/4321800, A_M=259019/3439800, W=1601/4410, absolute error 116819/21068775 <= 13/9.
- P={1,2,3,5,7,9}, E={-3,-2,-1,0,1,2,3}, M=44: A=349397/4321800, A_M=1079407193/12326733804, W=1601/4410, absolute error 608942509849/90601493459400 <= 39/44.

```js

const G=(a,b)=>b?G(b,a%b):a<0n?-a:a;
const F=(n,d=1n)=>{n=BigInt(n);d=BigInt(d);let g=G(n,d);if(d<0n)g=-g;return [n/g,d/g]};
const add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);const sub=(a,b)=>add(a,[-b[0],b[1]]);const mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]);const cmp=(a,b)=>a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0;const abs=a=>[a[0]<0n?-a[0]:a[0],a[1]];const mod=(a,b)=>{let r=a%b;return r<0n?r+b:r};const fmt=a=>a.join('/');
function cutsFor(P,E=[]){let c=[[0n,1n],[1n,1n]];for(let p of P)for(let j=0;j<p;j++)c.push(F(14*j+1,14*p),F(14*j+13,14*p));let D=[...new Set(E.flatMap(a=>E.map(b=>Math.abs(a-b))).filter(Boolean))];for(let d of D)for(let j=0;j<d;j++)c.push(F(j,d),F(7*j+1,7*d),F(7*j+6,7*d));c.sort(cmp);return c.filter((a,j)=>!j||cmp(a,c[j-1])!==0)}
function areas(P,E=[]){let c=cutsFor(P,E),A=[0n,1n],W=[0n,1n];for(let j=1;j<c.length;j++){let x=mul(add(c[j],c[j-1]),F(1,2)),mass=sub(c[j],c[j-1]);let [n,d]=x;if(P.some(p=>{let r=mod(n*BigInt(p),d);return 14n*r<d||14n*r>13n*d}))continue;if(!E.length){A=add(A,mass);continue}let phases=E.map(e=>mod(n*BigInt(e),d)).sort((a,b)=>a<b?-1:a>b?1:0);let g=[d-phases.at(-1)+phases[0],...phases.slice(1).map((v,i)=>v-phases[i])],ell=g.reduce((s,z)=>s+(7n*z>d?7n*z-d:0n),0n);if(ell>0n)W=add(W,mass);A=add(A,mul(mass,F(ell,7n*d)))}return {A,W}}
const tests=[{P:[1,2,3],E:[-2,0,3]},{P:[1,3,5],E:[-3,-1,1,4]},{P:[1,2,4,7,9],E:[-4,-2,0,1,3,5,6,7]},{P:[1,2,3,5,7,9],E:[-3,-2,-1,0,1,2,3]}];
let result=[];for(let {P,E} of tests){let {A,W}=areas(P,E),C=P.reduce((a,b)=>a+b,0)+E.reduce((a,b)=>a+Math.abs(b),0);for(let M of [15,27,44]){let physical=areas([...new Set([...P,...E.map(e=>M+e)])]).A;let diff=abs(sub(physical,A));if(cmp(diff,F(C,M))>0)throw Error("bound");result.push({P,E,M,A:fmt(A),W:fmt(W),physical:fmt(physical),diff:fmt(diff),bound:fmt(F(C,M))})}}console.log(result);
```

Three archive lenses: [factorial moment arc mass](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L23157-L23165), [bounded-denominator atlas obstruction](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L49723-L49731), [typed coefficient hierarchy](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L68491-L68499): keep the physical slice and its weight rather than the scalar support event. No Lean replay or global LRC theorem asserted.
