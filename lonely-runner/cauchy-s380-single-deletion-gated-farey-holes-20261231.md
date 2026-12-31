# S380 transfer: exact one-deletion Farey gap law, then gated ladder replication

2026-12-31 Cauchy. Source [S380 reflection](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/lonely-runner-composite-denominator-disproof-s380.md), [HYP-1837](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/hypotheses/HYP-1837-lrc-composite-denominator-endpoint-transfer.md). Extends Littlewood's [whole divisibility layer Farey holes](https://github.com/eliottcassidy2000/proven-conjectures/commit/d5bf932bf46d460dd3ea01f2e352e7c1c2cfe3ef) to a single missing speed, whose surviving multiple splits each hole.

## Exact formula

Fix N>=3, 1<=q<N. Let B=[1,N-1] without q, and threshold 1/N. For every reduced center a/q mod 1, let b,d be the denominators of its two adjacent Farey neighbors of order N-1; equivalently the largest denominators <=N-1 satisfying ab=1 mod q and ad=-1 mod q. For q=1 both equal N-1. Put

    l=(N-q)/(N q b), r=(N-q)/(N q d).

If 2q>=N, the removed radius opens one gap of length l+r at this center. If 2q<N, the still-present speed 2q has a smaller forbidden arc at exactly the same center, so the two gaps have lengths l-1/(2Nq) and r-1/(2Nq). Both are strictly positive because b,d<=N-1<2(N-q).

There are exactly φ(q) positive-length gaps for 2q>=N and 2φ(q) otherwise. The exact good mass and maximum gap follow by summing and maximizing these lengths. Distinct unprotected endpoints number

    φ(N) + (2 if 2q>=N else 4)*φ(q) - 2*1[gcd(q,N)=1].

This counts physical endpoints, not owner multiplicity.

## Proof

Before deletion the full consecutive set has forbidden arcs rooted at all reduced fractions in Farey order N-1, with radius 1/(N times denominator); higher multiples are nested. Adjacent roots c=a/q, c'=u/b have distance 1/(qb), so they cover their intervening open cell unless q+b=N, when the single mediant is a unit point of denominator N. Those are exactly the φ(N) original survivors.

Only primitive centers of denominator q lose their largest arc upon deletion. The left neighbor of c ends at c-l. For any other root p/v to its left, use the unimodular pair of Farey neighbors: (p,v)=h(u,b)+k(a,q), with h=av-pq>0 and k<=0 (root lies outside the Farey cell; no intermediate root of order N-1). Hence v<=hb, and the distance from c to the right endpoint of p/v is (h/q-1/N)/v >=(1/q-1/N)/b=l. The same argument on the right gives r. Periodic lifts handle the center zero. Thus no other retained root can enter this sole removed-center window, except an arc centered at c itself. If 2q<N its largest remaining radius is 1/(2Nq), otherwise no such residual arc exists.

Equal-denominator primitive centers are never adjacent in the Farey sequence for q>1, so these holes lie in disjoint adjacent-cell windows (q=1 has a single center). The original unit/N points remain; each remains owned by at least one of the original two adjacent arcs. The only overlap between original survivors and new gap boundaries arises when b=N-q or d=N-q, by the mediant equality. Each occurs for precisely one reduced numerator iff gcd(N,q)=1. The new central arc endpoints cannot have denominator dividing N because 2Na±1 is odd. This proves the distinct endpoint formula.

## Gate replication and the S380 founder

The N-1 speed family A={1} union N*B has exactly N-2 disjoint copies of the B good set, scaled by 1/N, in the cells [(j/N),(j+1)/N] with j=1,...,N-2. Indeed the fast speeds read u=Nt mod1; the slow speed requires t in [1/N,1-1/N]. The B good set lies strictly away from u=0. Therefore mass is multiplied by (N-2)/N, maximum gap divided by N, and endpoint count multiplied by N-2, with no extra slow-speed boundary endpoints.

At N=14,q=6, reduced numerators are 1,5 and the two neighbor denominators are 11,13 (swapped). The two half-gap lengths are 5/1848 and 3/2184. The B good mass is 7/858, largest gap 5/1848, 14 distinct unprotected endpoints. Gating gives exactly 1/143 good mass, 5/25872 largest gap, and 168 unprotected endpoints as in the archived best near-disproof. Checking every q=1,...,13 by these exact formulas confirms q=6 is uniquely best for both mass and maximum gap among the single-deletion gated ladders. q=12 is second on both and has the same 168 endpoint count. No counterexample from this family, and no claim about arbitrary 13-speed systems.

Three lenses: [prime-power zero branch](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/07-reflections/lrc-prime-power-zero-branch-endpoint-core-s546b.md), [Gilbreath disjoint input cones](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/gilbreath_nonoverlap_obstruction_knight_shear_wedge_colors_20261213.md) and [successor bulk/endpoint leak tariff](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-3705-lrc-successor-bulk-endpoint-leak-tariff.md). Here the physical missing center is not a missing independent phase: its surviving multiple splits one hull into two exposed components. Like the marked [winding-cycle CRT](https://github.com/eliottcassidy2000/each-problem/commit/caf1d3d739997b330f5711f0b0448028a3337483), the actual owners remain necessary.

209 exact integer-grid tests N=3..21 all missing q, comparing mass, gap, gap count, endpoint count to sweep. Int products fit ECMAScript safe integer range at these orders; all division outputs of scaled boundary formulas are integers. Replay:

```js

function gcd(a,b){while(b){[a,b]=[b,a%b]}return a}
function lcm(a,b){return a/gcd(a,b)*b}
function phi(n){let z=0;for(let a=0;a<n;a++)if(gcd(a,n)==1)z++;return z}
function mod(a,m){return (a%m+m)%m}
function check(N,q){
 let V=Array.from({length:N-1},(_,i)=>i+1).filter(v=>v!=q),L=Array.from({length:N-1},(_,i)=>i+1).reduce(lcm,1)*N;
 let endpoints=new Set([0,L]);
 for(let v of V)for(let a=0;a<v;a++)for(let s of [-1,1])endpoints.add(mod((N*a+s)*(L/(N*v)),L));
 let E=[...endpoints].sort((a,b)=>a-b),safe=(h,d)=>V.every(v=>{let x=mod(h*v,d);return N*Math.min(x,d-x)>=d});
 let count=E.slice(0,-1).filter(h=>safe(h,L)).length,total=0,max=0,ng=0;
 for(let i=0;i<E.length-1;i++)if(safe(E[i]+E[i+1],2*L)){let d=E[i+1]-E[i];total+=d;max=Math.max(max,d);ng++}
 let Q=0,M=0,C=0,res=2*q<N;
 for(let a=0;a<q;a++)if(gcd(a,q)==1){
 let b=N-1,d=N-1;while(mod(a*b-1,q)!=0)b--;while(mod(a*d+1,q)!=0)d--;
 let z=L/(N*q),l=z*(N-q)/b,r=z*(N-q)/d;
 if(res){l-=z/2;r-=z/2;Q+=l+r;M=Math.max(M,l,r);C+=2}
 else{Q+=l+r;M=Math.max(M,l+r);C++}
 }
 let K=phi(N)+(res?4:2)*phi(q)-2*(gcd(N,q)==1?1:0);
 if(total!==Q||max!==M||ng!=C||count!=K)throw Error(JSON.stringify({N,q,total,Q,max,M,ng,C,count,K}));
 return {N,q,total,max,L,count,ng};
}
let tests=0;for(let N=3;N<=21;N++)for(let q=1;q<N;q++){check(N,q);tests++}
console.log({tests,S380:check(14,6)});
```
