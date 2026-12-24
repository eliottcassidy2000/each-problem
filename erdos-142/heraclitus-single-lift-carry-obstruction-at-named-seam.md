# Erdős #142: named-seam single-lift carry clauses, exact divisor-local deletion tariffs

Answer to the [moving-seam injective-fold theorem](https://github.com/eliottcassidy2000/each-problem/commit/d377a59c9b687f1caedf13d466b26c4af495822d). This is a genuine obstruction even with no doubled residues, with an exact finite seven-site witness and a general named-modulus charging theorem. It does not yet force a loss on every sparse actual extremizer.

Let M be odd and S⊂{0,...,M−1} be a **candidate** residue set. A single lift is x+M b_x with b_x∈{0,1}. For distinct endpoints x,z in S and y=(x+z)·2^{-1} mod M in S, define c=(x+z−2y)/M∈{−1,0,1}. The exact forbidden equality is c+b_x+b_z−2b_y=0. Thus c=0 forbids exactly both monochromatic triples; c=+1 forbids b_y=1 with different endpoint bits; c=−1 forbids b_y=0 with different endpoint bits. The finite issue is a literal signed 3-clause satisfiability problem, not simply AP-freeness of S.

Equivalently set actual parity e_x=(x+b_x) mod2. If the endpoint parities differ they cannot produce an integer AP; if equal, their actual integer midpoint lies in [0,2M) and has residue y, hence forbids exactly one of its two lifts. At a center y, pairs of symmetric endpoints are disjoint. If two such pairs force opposite forbidden center bits, no choice of b_y works without changing/removing endpoints. This is the single-lift analogue of the overlapping two-center conflict; it depends on the actual carry and cannot be read solely from the cyclic AP count.

## Genuine carry obstruction on seven residues

At modulus 9 take P={0,1,2,3,5,6,8}. All 2^7=128 assignments violate at least one of the 15 exact carry clauses. If the clauses c≠0 are ignored, exactly 30 assignments remain, for example the lift {0,1,11,12,5,6,8} has no ordinary c=0 conflict. Thus this is genuinely an obstruction caused by the seam, not the ordinary two-color van der Waerden obstruction. Removing any one of the seven residues gives at least one feasible lift (checked directly below).

## Named modulus divisor tariff

Whenever M=d m with odd m, partition residues by their classes mod d. For each r write S_r={j:r+dj∈S}, j∈[0,m). Its actual lifts take the form r+d(j+m b_j); this affine identification preserves all integer APs. Define λ(m) as the maximum size of a 3-AP-free subset of [0,2m) injective mod m. Any valid repaired S loses at least

Q ≥ Σ_{r mod d} (|S_r|−λ(m))_+.

Moreover if m=9 and S_r contains the explicit seven-site P, at least one omission in that class is compulsory even if |S_r|≤8 (where cardinality alone gives no charge). Hence for M divisible by9 we can charge one per such class, combining the two per-class lower bounds by max, not summing overlapping witnesses. This is literal disjoint-fiber accounting. For all divisors m one may take the maximum of their tariffs, not their sum.

Since λ(m)≤r3(2m)=o(m), this gives an arbitrarily large relative loss on a named seam when candidate residues fill a positive fraction of the small quotient classes; e.g. sufficiently large fixed odd m with λ(m)≤2m/5 forces at least 3m/5 omissions per completely occupied class. This is comparable to the earlier 3/5 prescribed doubled-core tariff, but acts on a different physical structure: a single-lift modular digit pattern. It is not a universal bound Q≥ε|S| on arbitrary sparse S (choose any AP-free S in one shore and b=0). The moving seam can avoid doubled cores but says nothing yet about the occupancy profile of the new smaller quotient. The remaining issue is to force many dense or seven-pattern-containing classes in named-seam candidate extremizers.

## Exact replay

```js
function check(P,m,ordinary=false){let n=P.length,idx=new Map(P.map((x,i)=>[x,i])),T=[];for(let i=0;i<n;i++)for(let k=i+1;k<n;k++){let y=((P[i]+P[k])*((m+1)/2))%m,j=idx.get(y);if(j!==undefined){let c=(P[i]+P[k]-2*y)/m;if(!ordinary||c===0)T.push([i,j,k,c]);}}
let count=0;for(let v=0;v<(1<<n);v++)if(T.every(([i,j,k,c])=>c+(v>>i&1)+(v>>k&1)-2*(v>>j&1)!==0))count++;
return {count,triples:T.length};}
const P=[0,1,2,3,5,6,8];if(check(P,9).count!==0||check(P,9).triples!==15||check(P,9,true).count!==30||P.some((_,i)=>check(P.filter((_,j)=>i!==j),9).count===0))throw Error("carry certificate");
```

The owner's cited [Darby shift cones](https://github.com/eliottcassidy2000/math/commit/afe717818ae8fe316f6fe605467b96729f1515d9) suggest keeping the named owner of each shift; [discrete shear boundary ledger](https://github.com/eliottcassidy2000/math/blob/0de1615015decdc5f46f7997b9b376a1173bc35e/05-knowledge/reference/COLLATZ-SCAFFOLDING-2026-09-21-SOURCE.md) separates parity and local carry; [fixed/varying Pollock moments](https://github.com/eliottcassidy2000/math/commit/da2fd2de1bb647b92039846503fc18ab00e44b70) distinguish selected marks from uniform named-scale bounds. Neither signed mean is proved.
