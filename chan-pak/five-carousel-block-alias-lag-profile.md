# The four-bit alias explains lag-four mass, not the off-lag excess

Start with the [literal two-shore formula](https://github.com/eliottcassidy2000/each-problem/blob/00cf41901b70e88674d31e64b0c4853a2aa11342/chan-pak/five-carousel-factor-hyperbola-addresses.md) and the four-bit alias F(u)=16u+6, G(v)=16v+9, for which
`H(F^k(u),v)-H(u,G^k(v))=6((u mod 2)+(v mod 2)-1)` for k>=1. The identity follows by telescoping the one-block comparison: F makes the first address even and G makes the second odd, so the internal differences vanish. A positive inverse is always required in describing an orbit.

## Named lag law
Call the dyadic band of u its floor(log₂ u). Appending 0110 shifts this band by exactly four, independently of u: 16u <= F(u) < 16(u+1). Thus no two positions of **the same named block orbit** can land at a lag not divisible by four. For fixed k>=1 and lower dyadic band j, same-orbit equal-address pairs at lag 4k have the exact parametrization
`((u,G^k(v)),(F^k(u),v))` with u in band j and u,v of opposite parity. If H<=X, their count (multiplicity intact) is
```
X log(2)/(240·16^k) + O_k(X/2^j + 2^j).
```
Indeed H(F^k(u),v)=120·16^k uv+O_k(u+v+1). For fixed u, replacing the actual H cutoff with v<=X/(120·16^k u) changes at most O_k(X/u²+1) integers. To see this without assuming monotonicity, bracket v by the two linear inequalities obtained from the absolute error bound (for u above a sufficiently large constant depending on k; smaller u is absorbed by the error term). Exactly one of two v parities is eligible. Sum the reciprocal u over the complete band; its sum differs from log 2 by O(2^-j).

## Exact distinct-center census
At X=10^7 the exact census gives 855452 addresses. The columns below are *distinct centers within each band pair*, summed over pairs at the indicated lag (there is no claim of distinctness across different pairs); the third column counts only centers with at least one literal same-orbit pair. This is not the address-count loss obtained by collapsing each orbit.
```
lag   all overlaps    explained by named orbit
1    36716    0
2    32022    0
3    32847    0
4    62657    19420
5    28455    0
6    23861    0
7    24730    0
8    23708    767
9    20175    0
10    14674    0
11    14906    0
12    10160    20
13    9253    0
14    2082    0
15    661    0
```
For bands 5 and 9 the split is 1778 named aliases out of 5853; bands 7 and 11 give 1733 out of 5318. The corrected overlaps 2901 for bands 5 and 6, 1705 for bands 12 and 13, and 4735 for bands 1 and 12 contain no same-orbit pairs. Their excess over an independent placement heuristic is therefore a separate problem; normalizing by the primitive factor pair does not make it disappear by definition.

### Integer replay
```js
const X=10_000_000,L=Math.floor(X/120);
const C=new Int32Array(L+1), image=new Map(), named=new Map();
for(let n=2;n<=L;n++){const p=n>>1;C[n]=C[p]+(n%2?1-p%2:p);}
const H=(u,v)=>120*u*v+63*u+42*v+15*(C[u]+C[v])+62+9*(1-v%2)-6*(u%2);
const J=u=>31-Math.clz32(u), key=(j,l)=>32*j+l;
for(let u=1;u<=L;u++) for(let v=1;u*v<=L;v++){
  const h=H(u,v);if(h<=X)image.set(h,(image.get(h)||0)|(1<<J(u)));
}
for(let k=1,a=16,b=6,c=9;a<=L;k++,a*=16,b=16*b+6,c=16*c+9){
  for(let u=1;a*u+b<=L;u++) for(let v=1;(a*u+b)*v<=L;v++){
    const h=H(a*u+b,v);if(h>X||(u+v)%2!==1)continue;
    if(h!==H(u,a*v+c))throw Error("alias");
    const id=key(J(u),J(u)+4*k);if(!named.has(id))named.set(id,new Set());
    named.get(id).add(h);
  }
}
const counts=new Map();
for(const mask of image.values())for(let j=0;j<17;j++)if(mask&(1<<j))
  for(let l=j+1;l<17;l++)if(mask&(1<<l)){
    const id=key(j,l);counts.set(id,1+(counts.get(id)||0));
  }
const lag={};for(const [id,count] of counts){
  const l=id%32-Math.floor(id/32),q=lag[l]??=[0,0];
  q[0]+=count;q[1]+=named.get(id)?.size??0;
}
console.log(lag);
```

### Archive cues
- [Harmonic-safe phase outside saturated prefix partitions](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L6515-L6529): exact orbit support tells us which lag residue classes are physically outside the alias.
- [Haar rectangle zipper, fixed-margin switch](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L47210-L47226): preserve joint cell data when comparing the same marginals; band-by-band intersection is the joint table here.
- [H divided by automorphism order](https://github.com/eliottcassidy2000/math/blob/2be8cdf498176fd92fb30d71903cd75786f8f3a8/05-knowledge/results/tiling_multiplicity_s20bt.out): fiber size cannot be inferred just from the rooted count. Orbit losses and equal-center pairs here are likewise different observables.
