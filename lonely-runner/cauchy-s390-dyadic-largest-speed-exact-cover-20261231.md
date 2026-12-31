# S390: the exact lower-speed cover threshold at every dyadic gate

Input: [S390 actual sedenion-row proof attempt](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/lrc-sixteen-sedenion-proof-search-s390.md). It reports the local fact that v=16 needs precisely nine lower residues, and v=2,4,8 cannot be covered by smaller protectors. We prove the exact infinite extension. It is a local cover budget, not a proof of the unrestricted n=16 conjecture.

**Theorem.** Fix threshold 1/N where N>=4 is dyadic, and a dyadic gate speed v. If v<N, all strict lower protectors p<v together cannot cover its endpoints. If v=N d with d dyadic, the minimum number of distinct positive p<v that strictly cover every endpoint of v is exactly N/2+1, independent of d. The bound is attained by d times the odd integers 1 through N-1 together with d N/2.

Proof. By reflection it suffices to cover the plus endpoints t_m=(Nm+1)/(Nv), 0<=m<v. Put k=pm modulo v and take signed integer representatives as needed. The protection condition is that some representative k satisfy |Nk+p|<v. If v<N then N>=2v; since 0<p<v, the only possible k is 0. For odd m, a unit modulo v, k=0 would force v|p, impossible. Thus every odd-index endpoint is private against all lower protectors.

Now v=Nd. The condition becomes
[
 -d-p/N< k<d-p/N.
]
This interval of length 2d lies strictly inside (-2d,d) because p<v. Let g=gcd(p,v), a power of 2. The odd m map exactly to the odd multiples of g modulo v, each with g odd preimages (if g<v, which holds for p<v). If g>=2d, no such signed multiple lies in this interval. If g<=d, the spacing of odd multiples is 2g, dividing 2d, so at most d/g of them lie in the open interval. Thus any individual protector covers at most d odd m. Moreover every protector that covers an odd m has g<=d, and its total plus-endpoint count, using all multiples of g, is at most 2d.

There are v/2=Nd/2 odd m. Covering them needs at least N/2 protectors. If exactly N/2 are used, each has to cover d odd m and hence at most 2d total, giving at most v total incidences. But all p<v strictly cover m=0, so the common m=0 creates redundant incidences. A full cover is impossible. At least N/2+1 protectors are needed; this lower bound uses the additional common-row mark, not only a Hall cardinality inequality.

For v=N, each odd p has g=1 and covers exactly m=0 and m=-p^{-1} modulo N. Thus all odd m are covered by the odd p's, while the protector N/2 covers every even m. For v=Nd, scale these p by d: the observed product p*t_m reduces to p0*(Nm+1)/N^2 and depends only on m mod N. The same bank covers all copies. This also proves uniqueness at d=1: every odd p is mandatory for its own odd m; covering m=2 requires N/2. At greater d we do not claim uniqueness.

At N=16, every maximal dyadic speed v>=16 needs nine lower speeds to protect its own endpoints; v=2,4,8 cannot be repaired from below. This establishes an exact local capacity obstruction for any set with fewer available protectors, not the global positive-divergence or private-leaf claim when fourteen protectors are available. In particular a local gate can be fully protected by its lower bank even when the entire system has a positive gap.

## Exact replay

3819 protector rows across 25 boards, N=4,8,16,32,64 and d=1,2,4,8,16. Direct integer inequalities verified the odd and total budgets and scaled explicit cover. 

```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
for(let N of [4,8,16,32,64])for(let d of [1,2,4,8,16]){
 const v=N*d,Q=N*v;let mx=0,mask=new Uint8Array(v);
 for(let p=1;p<v;p++){
  let odd=0,tot=0;
  for(let m=0;m<v;m++){
   let x=p*(N*m+1)%Q;
   if(Math.min(x,Q-x)<v){tot++;if(m%2)odd++;if(p%d===0&&((p/d)%2||p/d===N/2))mask[m]=1}
  }
  if(odd){if(gcd(p,v)>d||odd>d||tot>2*d)throw Error("bound");mx=Math.max(mx,odd)}
  if(!tot)throw Error("zero");
 }
 if(mask.some(x=>!x)||mx!==d)throw Error("cover");
}
```

Connections: [S389 all-dyadic debt formula](https://github.com/eliottcassidy2000/each-problem/commit/542742884d815bbcce46983b1c6eb3b5e20b6e1c), [S387 coset partition](https://github.com/eliottcassidy2000/each-problem/commit/8173fcb999656c45bf6d30d36f5d3572cd4e6946) (different marked layer and gate restrictions), [adaptive pivot charging](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/adaptive-pivot-charging/README.md). Heraclitus's original M49862 weighted filtration barcode isolates cardinality deficiency; here the common endpoint forces a further obstruction even when total capacity exactly matches.
