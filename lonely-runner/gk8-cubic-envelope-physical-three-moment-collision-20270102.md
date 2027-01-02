# Transfer 2544 — Exact cubic gK8 envelope and physical three-moment collision

Source [mac-mini S23, HYP-2823](https://github.com/eliottcassidy2000/math/commit/8e2b39b8a735efe50eff70678558f92117db5dcb) reframes the six-sector functional as variance extremality. [Gauss's exact physical reversal](https://github.com/eliottcassidy2000/each-problem/commit/89362f91c6d417fe6312233757b7420a5df29b2c) already disproves monotone variance ordering, and the [sharp quadratic envelope](https://github.com/eliottcassidy2000/each-problem/commit/283be94fc3772f68039c34602abeee5929e2368f) addresses first two moments. Here we determine the cubic envelopes and find the first three-moment collision in a bounded physical census.

Let N be the six-sector missing count, S_j=E binom(N,j), and let g(n)=10−10n+10 binom(n,2)−9 binom(n,3)+6 binom(n,4) for n=0,...,6. Its values are (10,0,0,1,0,0,10). In particular g is a quartic with leading coefficient 1/4.

## 1. Exact first-three-moment envelope

For any four-element root set R⊂{0,...,6}, let P_R(n)=g(n)−(1/4)∏_(r∈R)(n−r). This is cubic. It agrees with g at the four named sites. The exact maximum of E g among laws with specified S_1,S_2,S_3 is min_R E P_R over the **four** root banks

R={0,r,r+1,6}, r=1,2,3,4.

The exact minimum is max_R E P_R over the **ten** root banks consisting of two disjoint consecutive pairs in {0,...,6}.

Proof: the finite moment LP is feasible and bounded. Its dual is the space of cubic majorants (or minorants). In four coefficient coordinates the feasible polyhedron is pointed, since a lineality direction would vanish at all seven grid sites. An optimum occurs at a vertex with at least four independent active evaluations; four distinct evaluations are independent by Vandermonde. Thus it interpolates g at four sites and is necessarily P_R. For sorted r1<r2<r3<r4, g−P_R is positive outside the extreme roots and between the middle roots, negative between roots 1,2 and 3,4. A majorant requires no grid sites in the positive ranges, forcing r1=0,r4=6 and r3=r2+1. A minorant requires both negative gaps empty, i.e. consecutive pairs. Conversely all these banks are feasible. LP duality proves the envelopes. This is the envelope over all probability laws, not an assertion that an optimum law at prescribed physical moments is attainable by runner phases.

## 2. Maximum information loss

In fact the worst possible difference of E g for laws agreeing on the first three moments is exactly 5 (or 1/2 for normalized g/10). The same value is possible even if only the first two moments are known. Let Q(n)=1+(n−3)². The difference Q−g is (0,5,2,0,2,5,0), lying in [0,5]. Matching the first two moments matches E Q, so the gap in E g is at most 5.

Equality with three moments is attained by the law p with masses 2/9,5/9,2/9 at 0,3,6, and q with masses 1/2,1/2 at 1,5. Both have mean 3, centered variance 4, centered third moment zero, but E_p g=5 and E_q g=0. It is the unique ordered maximizing pair up to swapping the laws: equality forces these respective supports; common centered second moment fixes the combined endpoint mass at 4/9, and common third moment combined with common first gives 9 E(N−3)=4 E(N−3), hence both means are 3. The masses are forced. Thus an exact third read need not reduce the worst information loss at all.

## 3. Physical collision in [0,18]

Use anchored E⊆{0,...,18}, 0∈E, primitive gcd(E)=1, and n=|E|=8,...,13. Sector j at t is floor(7{et}) for e∈E. The integer grid L=85,765,680=7 lcm(1,...,18) contains every sector endpoint; global partition has 714 cells. For each cell and named subset J of the six unanchored sectors with |J|=1,...,4, add cell length to the allowed speed mask (those avoiding J) and apply the superset zeta sum. This gives all S_1,...,S_4 in length-L units, exactly; every term fits integer-exact range.

There are 218,302 primitive physical rows, and 218,301 distinct keys (n,S_1,S_2,S_3). **Exactly one key has two rows.** They are

Elo=(0,1,5,6,8,10,12,18),
Ehi=(0,1,2,4,8,9,10,15).

Both have (S1,S2,S3)=(2473/1260,953/630,1877/2520). Their direct midpoint cell counts, independently enumerated for each E, are

Elo: (2450448,28622594,34680646,13103090,4186182,2042040,680680)/L,
Ehi: (3403400,25355330,38356318,12014002,3777774,2042040,816816)/L.

But their gK8 numerators are 44414370 and 54216162, respectively. The exact difference is 9801792/L=4/35 (normalized difference 2/175), arising entirely from the fourth factorial moment. Hence even the full first three ordinary or factorial moments fail to identify this functional on actual primitive runner phases. The two widths differ (18 and15); no same-width claim is made. The extremal relaxed gap 5 in §2 is separate and not physically asserted.

## Reproducer

```js
const replay=()=>{
const n=18,L=85765680,sz=1<<n;
let cuts=new Set([0,L]);for(let v=1;v<=n;v++)for(let j=0;j<=7*v;j++)cuts.add(j*L/(7*v));let C=[...cuts].sort((a,b)=>a-b),A=Array.from({length:4},()=>new Float64Array(sz)),counts=new Uint8Array(64);for(let j=1;j<64;j++)counts[j]=counts[j>>1]+(j&1);
for(let i=1;i<C.length;i++){let a=C[i-1],b=C[i],x=a+b,sector=Array(7).fill(0);for(let v=1;v<=n;v++){let r=(v*x)%(2*L),j=Math.floor(7*r/(2*L));sector[j]|=1<<(v-1)}
let forbid=new Uint32Array(64);for(let j=1;j<64;j++){let bit=j&-j,k=31-Math.clz32(bit);forbid[j]=forbid[j^bit]|sector[k+1];let d=counts[j];if(d<=4)A[d-1][(sz-1)^forbid[j]]+=b-a;}}
for(let arr of A)for(let b=1;b<sz;b*=2)for(let i=0;i<sz;i+=2*b)for(let j=i;j<i+b;j++)arr[j]+=arr[j+b];
let pop=new Uint8Array(sz),gcd=(a,b)=>b?gcd(b,a%b):a,gs=new Uint8Array(sz),groups=new Map(),hits=0,best={},total=0;
for(let m=1;m<sz;m++){let b=m&-m,v=32-Math.clz32(b);pop[m]=pop[m^b]+1;gs[m]=gcd(gs[m^b],v);let k=pop[m]+1;if(k<8||k>13||gs[m]!=1)continue;total++;let key=[k,A[0][m],A[1][m],A[2][m]].join(","),F=10*L-10*A[0][m]+10*A[1][m]-9*A[2][m]+6*A[3][m],x=groups.get(key);if(x){if(x[0]!=F||x[2]!=F)hits++;if(F<x[0]){x[0]=F;x[1]=m;}if(F>x[2]){x[2]=F;x[3]=m}}else groups.set(key,[F,m,F,m]);}
for(let [key,x] of groups){if(x[2]==x[0])continue;let k=Number(key.split(",")[0]),d=x[2]-x[0];if(!best[k]||d>best[k].gap){best[k]={gap:d,key,lo:x[1],hi:x[3],s4lo:A[3][x[1]],s4hi:A[3][x[3]],F1:x[0],F2:x[2]}}}
let names=m=>[0,...Array.from({length:n},(_,i)=>i+1).filter(v=>m>>(v-1)&1)];
for(let x of Object.values(best)){x.low=names(x.lo);x.high=names(x.hi)}
return {L,cells:C.length-1,groups:groups.size,total,hits,best};
};
console.log(replay());
```

The integer mass identity for each physical row is simply inclusion counting: a subset J of |J| empty sectors exists iff all chosen speeds avoid J. The superset transform sums these cell masses for each chosen speed subset. This is distinct from the [adaptive q0 moment envelope](https://github.com/eliottcassidy2000/each-problem/commit/73baf701f071e538b9646236a71a5fa8ed4304db), which optimizes the atom q0, not the expectation of the already chosen quartic.

Archive lenses: [S23](https://github.com/eliottcassidy2000/math/commit/8e2b39b8a735efe50eff70678558f92117db5dcb) variance reframe; [S22](https://github.com/eliottcassidy2000/math/commit/3a5bb6c40403285d9878dde689f8364e6e17e184) full absolute resonance budget; [S39](https://github.com/eliottcassidy2000/math/commit/b09f238553f6f0ab5a8fbea5fd468241cb67fb19) finite versus unrestricted census. The physical collision neither refutes the possibility of a consecutive extremizer nor proves a global cap or LRC.
