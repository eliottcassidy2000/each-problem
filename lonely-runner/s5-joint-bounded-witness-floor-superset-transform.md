# S5 corrected universal bounded-E strict witness floor, seven-sector clock

Source [claude-sonnet 2026-06-22 S5](https://github.com/eliottcassidy2000/math/commit/942391a7f82165e70e3be272de50c96908426298), actual [witness floor code](https://github.com/eliottcassidy2000/math/blob/942391a7f82165e70e3be272de50c96908426298/04-computation/lrc14_witness_floor_all_bounded_claudeopus_0622s5.py). Its phase 1 finds the worst P for consecutive E, phase 2 holds that P fixed while scanning all E. This is not an exhaustive all-(P,E) proof as its session log suggests. It also contains the Lean minReach periodicity/compactness scaffold with nearInt_continuous still sorry; the present finite arithmetic replay is not a Lean build.

**Theorem (exact finite census).** For every k=8,...,13, every primitive E subset of {0,...,14} containing 0, |E|=k, and every P subset of {1,...,13} of size 13-k,
```
G2(P,E)=measure{x in [0,1] : for each p in P, ||p x|| >=1/14,
                          largest circular gap of {e x mod1:e in E}>1/7}
```
is at least the exact minimum for that k below. Consecutive E is indeed a minimizer for every k, even after taking all P jointly. This closes the original missing joint finite bank, and verifies the claimed minimum and the margin over 14249/252252. It is not a proof for arbitrary unbounded E or arbitrary P, nor a general Lonely Runner proof.

| k | E count | joint (P,E) count | min G2 | one minimizing P | total ties |
|---|---:|---:|---:|---|---:|
| 8 | 3431 | 4415697 | 8152/24255 | {1,4,5,9,11} | 1 |
| 9 | 3003 | 2147145 | 143/420 | {1,10,11,12} | 1 |
| 10 | 2002 | 572572 | 19/49 | {1,11,12} | 1 |
| 11 | 1001 | 78078 | 3193/8820 | {1,12} | 1 |
| 12 | 364 | 4732 | 10358/24255 | {1} | 3 |
| 13 | 91 | 91 | 477/1078 | {} | 1 |

Total 7,218,315 marked pairs, zero below the source floor; D=5,045,040, 813 breakpoints across all cases. The global ratio to the floor is 5.94994736.

## Common physical phase grid and subset transform

Let L=lcm(1,...,14)=360360, D=14L. The grid includes all e clock events j/(7e), e=1,...,14, and all odd j/(14p) spectator endpoints for p=1,...,13, including 0,1. The former grid covers every E phase collision at m/(e-e') and every threshold equality at (m+1/7)/(e-e'), because 1<=|e-e'|<=14. Thus each open interval has constant safety marks and constant gap predicate. At the exact midpoint x, mark the 13-bit set S of safe spectators. For each e in E, precompute the other 14 possible clocks within forward circular distance <=1/7. The strict gap is present exactly when one chosen e has no other chosen clock within that window. Phase collisions only occur on the event grid, which has zero measure. This reads the physical forward gap without unnecessary ordering or dropping the anchor.

For fixed E accumulate in array F[S] the integer interval lengths whose gap is strict and whose safe mask is S. The complete witness mass for spectator mask P is exactly D^(-1) sum_(S superset P) F[S]. A superset Boolean zeta transform computes all 8192 marks at once; no claim about a frozen worst P is needed. Integer products in this replay stay below 2^53, so every represented quantity is exact (the integer midpoint comparisons use doubled denominator). The common-grid replay:

```javascript

function gcd(a,b){return b?gcd(b,a%b):a}
let L=1;for(let i=1;i<=14;i++)L=L*i/gcd(L,i);let D=14*L;
let bp=new Set([0,D]);
for(let e=1;e<=14;e++){for(let j=0;j<=7*e;j++)bp.add(2*j*L/e);if(e<=13)for(let j=1;j<14*e;j+=2)bp.add(j*L/e)}
let points=[...bp].sort((a,b)=>a-b);
let rows=[];for(let i=1;i<points.length;i++){let x=points[i]+points[i-1],weight=points[i]-points[i-1],ph=Array.from({length:15},(_,e)=>e*x%(2*D)),safe=0;for(let p=1;p<=13;p++)if(Math.min(ph[p],2*D-ph[p])>=2*L)safe|=1<<(p-1);
let next=ph.map((v,j)=>{let mask=0;for(let k=0;k<15;k++)if(j!==k&&((ph[k]-v+2*D)%(2*D))<=4*L)mask|=1<<k;return mask});rows.push({weight,safe,next})}
const pop=Array.from({length:1<<15},(_,i)=>i?1+0:0);for(let i=1;i<pop.length;i++)pop[i]=pop[i>>1]+(i&1);
const sels=Array.from({length:14},(_,k)=>Array.from({length:8192},(_,i)=>i).filter(i=>pop[i]===k));let tab=[];
let arr=new Int32Array(8192);
for(let k=8;k<=13;k++){let min=D+1, arg=[],counts=0,pairs=0,below=0,ties=0,consecMin=D+1,consecP=0;
for(let E=1;E<32768;E+=2){if(pop[E]!==k)continue;let g=0,es=[];for(let e=0;e<15;e++)if(E>>e&1){g=gcd(e,g);es.push(e)}if(g!==1)continue;
counts++;arr.fill(0);for(let r of rows){let witness=false;for(let e of es){if(!(r.next[e]&E)){witness=true;break}}if(witness)arr[r.safe]+=r.weight}
for(let b=1;b<8192;b*=2)for(let i=0;i<8192;i+=2*b)for(let j=i;j<i+b;j++)arr[j]+=arr[j+b];
for(let P of sels[13-k]){pairs++;let a=arr[P];if(a*252252<14249*D)below++;if(a===min)ties++;if(a<min){min=a;arg=[E,P];ties=1}if(E===(1<<k)-1&&a<consecMin){consecMin=a;consecP=P}}
}
tab.push({k,counts,pairs,below,min,arg,ties,consecMin,consecP});}
return {D,points:points.length,tab};

```
This extends the prior [all bounded-base two-far result](https://github.com/eliottcassidy2000/each-problem/commit/3c8bfb90917ea1d8c690a44a4f43e84eaab03c14) and [spectator witness cap](https://github.com/eliottcassidy2000/each-problem/commit/6a12d99c32466b68a8c29e39b1624ef8fea35aac), but is a separate all-bounded E bank rather than an inference about far clocks.

Archive provenance: [blind versus structured coverage](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L27111-L27119), [summand fiber and automatic lacunary filter](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L46727-L46735), [named cycle occurrence rather than vertex-set quotient](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L61261-L61269). The [residue-tree precision atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/residue-tree-precision/README.md) motivates retaining the full safe mask before the sum. The first archive lens is a distinct analogy, not proof of the unbounded case.
