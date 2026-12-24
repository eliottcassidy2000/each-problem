# S20bs audited: exact q-weight and reflection-fixed anti-diagonal tilings

Read the full chronological source [S20bs ea6bdc7](https://github.com/eliottcassidy2000/math/commit/ea6bdc7ecb61c43b920c30295bbc49e805fe571b): 188-line source_structure_s20bs.py, 128-line output, MSG-471 and its duplicate inbox. It enumerates the one-arc neighbors of a transitive tournament and literal tilings with the prescribed Hamilton spine. The broadcast concludes H=tilings for the blue anti-diagonal class; its own range-one rows already show H=3 with just one tiling. The corrected count is H/|Aut| universally, by the free action of Aut on ordered Hamilton paths. The exact new result refines the count to the number of backward tiles, then refines it by the literal reflected staircase.

Let the unique reversed edge in an otherwise transitive tournament have d≥1 intervening vertices. Outside its span, singleton SCCs appear in fixed order and contribute no backward tiles between SCCs. It is self-converse exactly when prefix and suffix lengths agree. For d≥2 the core is rigid: its top two degrees tie and its bottom two tie, but each pair is intrinsically oriented (no two-vertex swap); all other degrees are distinct. For d=1 the core is C3, with automorphism order three.

## Weight enumerator

On the natural order (called the spine), exactly one tile is backward. The path either is natural or uses the single backward arc b→a, with the other d vertices partitioned into X,Y. It has increasing X, b, a, increasing Y. There are 2^d choices, all legal and distinct. In the path's own coordinates, count the arcs pointing backward. Precisely d arcs stem from the two special endpoints, and the remaining number is the count inv(X,Y) of pairs i<j in the middle with i∈Y and j∈X. For fixed |X|=k its enumerator is the ordinary Gaussian binomial [d choose k]_q (its usual subset-position formula). Hence for d≥2 the literal tiling polynomial is
    T_d(q)=q+q^d Σ_{k=0}^d [d choose k]_q.
For d=1 divide the Hamilton-word polynomial 3q by 3 to obtain q. This fixes the source's range-one exception. This formula is independent of prefix/suffix lengths and contains all tiling weights, not merely H.

For a uniformly chosen non-natural representation, inv has mean d(d−1)/8 and variance d(d−1)(2d+5)/96: each ordered pair indicator has mean 1/4, variance 3/16, disjoint pairs are independent, and on each triple the three overlapping covariances are 1/16,1/16,−1/16. Maximum tile weight is d+floor(d²/4). The natural configuration is always the unique weight-one tiling for d≥2. The total non-natural mass is 2^d.

## Reflection-fixed subfamily

For blue (self-converse) classes, reflect the staircase by reversing its spine and all arc orientations. On non-natural Hamilton words the unique converse symmetry (for d≥2) sends X to the reversed complement of X; hence there are no fixed non-natural representations for odd d. For d=2h, fixed subsets choose exactly one from each mirrored pair. Their size is h, and
    inv(X,Y)=Σ_{j∈X} j − h(h+1)/2.
Choosing the larger member of these pairs adds respectively 1,3,...,2h−1. Thus the entire fixed-weight polynomial is
    R_d(q)=q for d odd,
    R_(2h)(q)=q+q^(2h) ∏_{j=1}^h (1+q^(2j−1)).
The natural representation contributes q. At q=1 the counts are 1 and 1+2^h. The reflection orbit enumerator is (T_d+R_d)/2 by literal two-element Burnside, in every weight, and the number of two-element orbits is (T_d−R_d)/2. For d=1 the sole triangle tiling is fixed. In a nonblue class its reflection belongs to its distinct converse class, so this within-fiber fixed result does not apply.

Exact replay by physical Hamilton-path DFS and direct comparison of all tile strings through d=10, 2,054 distinct literal tilings:
```js
function hist(d){let n=d+2,adj=(a,b)=>a===b?false:a===0&&b===n-1?false:a===n-1&&b===0?true:a<b,cnt={},fix={},seen=new Set();function visit(w,left){if(!left.length){let str="",ref="",z=0;for(let i=0;i<n;i++)for(let j=i+2;j<n;j++){let b=+!adj(w[i],w[j]);str+=b;z+=b;ref+=+!adj(w[n-1-j],w[n-1-i]);}if(seen.has(str))return;seen.add(str);cnt[z]=(cnt[z]||0)+1;if(str===ref)fix[z]=(fix[z]||0)+1;return}for(let v of left)if(!w.length||adj(w.at(-1),v))visit([...w,v],left.filter(x=>x!==v));}visit([],Array.from({length:n},(_,i)=>i));return {cnt,fix}}
let checks=0;for(let d=1;d<=10;d++){let q={},f={};function inc(a,k){a[k]=(a[k]||0)+1}inc(q,1);inc(f,1);if(d>=2)for(let b=0;b<1<<d;b++){let inv=0;for(let i=0;i<d;i++)for(let j=i+1;j<d;j++)if(!(b>>i&1)&&(b>>j&1))inv++;inc(q,d+inv);if(Array.from({length:d},(_,i)=>(b>>i&1)!==(b>>(d-1-i)&1)).every(Boolean))inc(f,d+inv)}let r=hist(d);if(JSON.stringify(r.cnt)!==JSON.stringify(q)||JSON.stringify(r.fix)!==JSON.stringify(f))throw Error(JSON.stringify({d,r,q,f}));checks+=Object.values(q).reduce((a,b)=>a+b,0);}if(checks!==2054)throw Error(checks);
```

Archive lenses: [anti-diagonal staircase Fourier coordinates](https://github.com/eliottcassidy2000/math/blob/e839205abb8c66209b7273725ffae78f151e08e7/04-computation/tiling_fourier.py); [Horn staircase reductions](https://github.com/eliottcassidy2000/math/blob/e839205abb8c66209b7273725ffae78f151e08e7/07-reflections/the-two-reductions.md); [Shannon named diagonal transpose inversion budget](https://github.com/eliottcassidy2000/math/blob/e839205abb8c66209b7273725ffae78f151e08e7/research/shannon-crypto-notes-020-diagonal-transpose-exact-swap-cost.md). The q=1 count is historical modulo automorphism; weighted and fixed-stratum formulas are new in this transfer. This is not a global tournament Hamilton-spectrum result.
