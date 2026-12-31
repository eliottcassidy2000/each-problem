# S544: exact global-gap equality criterion and all-order loose counterexamples

[Actual source S544](https://github.com/eliottcassidy2000/math/commit/cc25f036b1b9252b83fb853febd5755e500fbdc3) distinguishes a largest spatial gap G from the marked observer collar O, but treats their shared AP extremality as the transport mechanism. They can already differ at the critical value in every order.

## Exact global-gap minimum criterion
For a primitive bank 0,v_1,...,v_(n-1) of distinct integer speeds, write G(t) for largest cyclic gap between the n positions and O(t)=min_i ||v_i t||.

Then min_t G(t)=1/n iff {0,v_1,...,v_(n-1)} is a complete residue system modulo n. In that case the exact equality times are t=a/n mod1 with gcd(a,n)=1.

Proof. All gaps sum to one, so G>=1/n. Equality means all n gaps equal 1/n; since observer=0, the set of phases must be the exact n-gon {j/n}. Hence n v_i t is integral for all i. By primitivity and Bezout, nt itself is integral. If t=a/n, multiplication by a must carry the speed residues bijectively onto Z/n, which is possible exactly when gcd(a,n)=1 and the speed residues already form a complete system. Conversely every such unit tick yields equal spacing. Compactness gives a strict global gap minimum >1/n in the non-complete-residue case. This is a full modular equispacing certificate, not a proof of local clearance.

## Infinite loose controls with global minimum exactly 1/n
For every n>=3 set B_n={1,2,...,n-2,2n-1} (observer 0). The complete residues mod n give min G=1/n. Yet O(t) reaches exactly 1/(n-1) at t=1/(n-1), since the first n-2 speeds form the complete nonzero grid and 2n-1 is residue 1 modulo n-1. The AP core of length n-2 already bounds max O<=1/(n-1) by pigeonhole. Therefore

(min G,max O)=(1/n,1/(n-1))

for a primitive physically loose family at every order, in contrast with the tight AP's (1/n,1/n). This refutes any inference from the minimum size of the wandering hole to the tightness of observer transport. More generally replace the last speed by n-1+kn with positive k not divisible by n-1; the same local witness and upper bound work. There are infinitely many such banks, all maintaining the same global gap minimum and distinct from the AP.

The source's conjectural equivalence to the hole sweeping the observer is also geometrically incomplete. The largest gap among ALL points contains no point in its interior, thus cannot contain the observer. Remove the observer and merge its two adjacent gaps L,R: the relevant hole has width L+R but clearance is min(L,R)=(L+R-|L-R|)/2. A necessary and sufficient condition is L+R>=2/n+|L-R|. Width alone is insufficient even if it is the largest gap in the remaining cloud: take positions 0,epsilon,1/2 with epsilon small, n=3; the merged hole has length 1/2+epsilon and tiny left/right clearance on one side (or for width exceeding 2/3, use 0,epsilon,1-epsilon' with the other flanking gap long by choosing the remaining phases tightly on one side, e.g. 0,epsilon,2epsilon). The latter has merged observer hole of width 1-epsilon, but min flank epsilon. Rational snapshots are realizable by distinct positive integer speeds.

No ordinary equidistribution in the full torus follows from integer speeds: the phase orbit is a one-dimensional closed subgroup. The exact aperture width AND center displacement are the missing marks. The finite relative-persistence bar of S540o retains precisely the narrower flank.

Archive lenses: [radius versus pair distances](https://github.com/eliottcassidy2000/math/commit/63f7b9f03cc32885d49cfff0aed862e87d9ce611), [shared endpoints](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [gap-race wall ledger](https://github.com/eliottcassidy2000/math/blob/b432c9df5bfea9fa22b8f80a87c0b21303e083b4/05-knowledge/hypotheses/HYP-1995-lrc-exact-gap-race-wall-ledger.md). Hadamard and Ramanujan's exact scaled-AP-plus-one grid law gives another view of the loose control, and Lagrange's [named sector-face bank cover](https://github.com/eliottcassidy2000/each-problem/commit/e2040def5819af914d0e12265257ef1214d73a0d) demonstrates why exact equality configurations cannot be replaced by generic orbit samples. No general LRC proof.
