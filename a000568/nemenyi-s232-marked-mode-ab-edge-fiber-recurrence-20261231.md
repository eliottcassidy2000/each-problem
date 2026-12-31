# S232 transfer: exact marked Mode A/B fibers and the corrected edge recurrence

Actual historical [S232 script, output and message](https://github.com/eliottcassidy2000/math/commit/804bcf76f605f197871a42bb579eb2b9cd473838) read. Mode A enumerates ALL one-deletion cards of ordinary classes. Mode B explicitly changes from source/sink deletion to ALL unordered pairs, not a literal source/sink removal. The printed counts are ordinary classes, not merged, and the unmarked deck relation is many-valued, not a fibration. If V_n is merged class count, the actual ratios are V_n/V_(n-1)~2^(n-1)/n, V_n/V_(n-2)~2^(2n-3)/(n(n-1)); the analogous ordinary ratios agree asymptotically. Not linear/quadratic in n as in the source.

The source proposes within fibers complete graphs and across fibers complete bipartite graphs. A physical one-arc edit preserves all other names, making that geometry false. The following gives a genuine marked graph, its exact fiber shapes, exact raw edge orbit counts, and a corrected asymptotic recurrence for simple merged edges.

## 1. The marked carrier

Let k=n-r, fix a set of r marked vertices, and consider tournaments up to isomorphisms preserving this unordered set and up to converse. A simple marked edge means one physical arc flip followed by this quotient, with loops and duplicate edges discarded. Delete the marked vertices to get one actual merged base class on k sites. On the fully labeled cube the operation is coordinate projection

    Q_(binom(n,2)) = Q_(binom(k,2)) square Q_b,
    b=rk+binom(r,2).

Within-fiber flips in the extra b bits are cube edges; across a single base arc flip they are a perfect matching of identical extension words, not a complete bipartite graph. Quotient by base automorphisms, permutations of marks, and compatible anti-maps to obtain the actual marked carrier. The unmarked graph arises only on FORGETTING the deletion mark; it cannot be partitioned by its multiple possible deletion cards.

Call a base intrinsically good when no nonidentity ordinary map sends it within two Hamming errors of itself and no anti-map does so. By the [p=0 near-map rarity bound in S226](https://github.com/eliottcassidy2000/each-problem/commit/c0e3887e17e6f4c82704da1406ac354c6ca8de00), the exceptional fraction among merged base classes is 2^(-Omega(k)). For a good base B:
- B is rigid and NS.
- Each physical base flip reaches a distinct merged class, with no self-flip, and its target is rigid and NS (any nontrivial auto or anti of that target would give a <=2-error map of B).
- Each such neighbor isomorphism, after choosing the representative's orientation, is unique; it transports the extension word by a coordinate permutation (and the needed global complement if that orientation was chosen). Thus across each good-base edge the marked lifts form a perfect matching, including when the mark set is unordered.

## 2. Exact Mode A and Mode B fibers at good bases

Mode A r=1: fixing the base representative and unique new vertex leaves k extra edge signs. No additional relabeling is possible, no survivor self-flip occurs, so the full induced simple fiber is Q_k: F1=2^k, within edge count W1=k 2^(k-1).

Mode B r=2 unordered: name the two marked vertices a,b by the direction a->b. This is canonical regardless of their two old names. The extra free words are their two adjacency vectors x,y to the base. There are F2=4^k vertices. Flipping one mark-to-base edge changes exactly one of the 2k bits, giving Q_(2k). Flipping the intermark arc exchanges the distinguished names and sends (x,y)->(y,x). This is a chord involution. It is a loop iff x=y, on exactly 2^k vertices; otherwise it exchanges two words differing in even >=2 coordinates, so it is never a cube edge. Thus the exact simple within-fiber edge count is

    W2=k4^k+(4^k-2^k)/2,
    degree=2k if x=y, else 2k+1.

This is the actual double-leg correction to the one-strip cube. The additional edge is a globally exchanging matching, not a clique edge or a product of two independent marked strips. If the source-sink wording literally insists on adjoining a universal source and universal sink, it fixes all 2k+1 bits: just one extension, not this all-pair deck.

For labeled survivor classes with arbitrary stabilizer, these extra-bit cube/chord edges are still the physical fiber moves but additional survivor self-flips may also occur. The good-base hypothesis excludes them for induced fibers.

## 3. Corrected all-order asymptotic simple merged recurrence

Write E_n for simple merged edges and E_mark(n,r) for edges in the marked graph above. For r=1,2 let F_r,W_r be the exact good-fiber quantities. Summing within good fibers and across good-base edges gives

    E_mark(n,r)=F_r E_k+ W_r V_k+O(ε_k n² F_r V_k),   ε_k=2^(-Omega(k)).

Indeed the good fibers have those exact counts; at most ε_k V_k bad bases have fibers of at most 2^b vertices (at most F2 when r=2 by orienting the two marks), and each marked vertex has degree <=binom(n,2); edges touching bad bases in the conjectured term cost no more than binom(k,2)ε_k V_k F_r. All potentially different quotient transports at those bases are covered by this bound.

For an unmarked good merged child, any physical flip has a unique neighbor class and its two representatives are rigid NS; each unmarked simple edge whose endpoints are good lifts to EXACTLY binom(n,r) marked edges. Every possible mark subset of one fixed labeled endpoint gives a distinct marked edge; uniqueness of the physical flip transport excludes any further marked target. Exceptional edges touch bad child classes and their total marked incidences are <=ε_n V_n binom(n,r) binom(n,2). Thus

    E_mark(n,r)=binom(n,r) E_n + O(ε_n n² binom(n,r)V_n).

Combining and using V_n~2^(binom(n,2))/(2n!) gives explicitly

    E_n = (2^(n-1)/n) [ E_(n-1)+(n-1)V_(n-1)/2 ] (1+2^(-Omega(n)))
for Mode A, and

    E_n = (4^(n-2)/binom(n,2)) [
      E_(n-2)+(n-2+1/2-2^(-(n-2)-1)) V_(n-2)
    ] (1+2^(-Omega(n)))
for Mode B (signed relative errors). The 2^-k chord correction is exact WITHIN a good fiber, but may fall below the total unmarked recurrence error. This does not claim its exact contribution to the second-order unmarked count.

These replace the false complete-within and complete-across approximations by local degree-correct transport. They agree with E_n~binom(n,2)V_n/2 and with the earlier [generic deletion-rigidity theorem S225](https://github.com/eliottcassidy2000/each-problem/commit/1d8ba8ea18a6ef92b395feb304783e33c42353c7).

## 4. Exact raw edge-orbit compiler even at bad bases

For arbitrary r the labeled graph quotient is by G=S_k x S_r x C2, with the last factor global converse. Each g acts on M physical edge bits by a signed coordinate permutation. Write o(g) for the number of coordinate orbits. Call an orbit inconsistent if the product of its sign changes is -1. Compute F_C(g), the number of singleton coordinate orbits in category C (either both endpoints survive, or not both). Then the exact number of orbits of PHYSICAL UNDIRECTED flip edges in category C is

    (1/|G|) sum_g 2^(o(g)-1) [
       1_[no inconsistent orbit] F_C(g)
       + 1_[exactly one inconsistent orbit, a singleton of category C]
    ].

Proof: a labeled undirected cube edge {T,T^e} is fixed iff its coordinate name e is fixed and gT equals T or T^e. With all orbit signs consistent there are 2^o fixed boards and each fixed coordinate gives 2^(o-1) fixed undirected edges. If gT=T^e, all other orbits must be consistent and the singleton e inconsistent, giving the same number of undirected edges. All other cases contribute zero. Restricting categories is justified by the invariant marked set. Burnside then proves the formula. This counts physical flip orbits, including any collapsed loop and multiple edge orbit between the same marked endpoints. It is NOT the simple adjacency count until those are removed. This generalizes the unmarked [dart normalization](https://github.com/eliottcassidy2000/each-problem/commit/75f5b2cede5cf2cb2c8ad93df4d0576ce77e4920) to a product stabilizer with two marked shores.

## Exact two-mark local replay

```json
[{"k":0,"V":1,"E":0,"loops":1,"degree":{"0":1}},{"k":1,"V":4,"E":5,"loops":2,"degree":{"2":2,"3":2}},{"k":2,"V":16,"E":38,"loops":4,"degree":{"4":4,"5":12}},{"k":3,"V":64,"E":220,"loops":8,"degree":{"6":8,"7":56}},{"k":4,"V":256,"E":1144,"loops":16,"degree":{"8":16,"9":240}},{"k":5,"V":1024,"E":5616,"loops":32,"degree":{"10":32,"11":992}},{"k":6,"V":4096,"E":26592,"loops":64,"degree":{"12":64,"13":4032}},{"k":7,"V":16384,"E":122816,"loops":128,"degree":{"14":128,"15":16256}},{"k":8,"V":65536,"E":556928,"loops":256,"degree":{"16":256,"17":65280}}]
```
The conceptual cube-plus-chord graph checked at every state through k=8:
```js
function fiber(k){
 let N=1<<(2*k),h=(1<<k)-1,swap=x=>((x&h)<<k)|(x>>k);
 let deg={},edges=0,loops=0;
 for(let x=0;x<N;x++){let s=new Set;for(let i=0;i<2*k;i++)s.add(x^(1<<i));let y=swap(x);if(y!==x)s.add(y);else loops++;edges+=s.size;deg[s.size]=(deg[s.size]||0)+1}
 return {k,V:N,E:edges/2,loops,degree:deg}
}
console.log(Array.from({length:9},(_,i)=>fiber(i)));
```

No unmarked tournament reconstruction theorem or Hamilton-extremality claim. The exact marked edge fiber and asymptotic de-marking are separate.
