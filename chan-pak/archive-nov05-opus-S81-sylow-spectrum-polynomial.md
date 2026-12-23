# Nov05 opus S81: full Sylow spectrum polynomial, base-p tournament address, and normalized ternary tower

Historical source: the manifest's commit 15fcf38e15836b9b7b661e0f108e28ec0ae943 returned 422 on direct fetch; its identical named session is preserved in [public S81 letter](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-3321-from-opus-2026-11-05-opus-2026-11-05-s81-definabil.md) and [THM-4884](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-4884-definability-lenses-korselt-congruence-of-spectrum-polynomial-strong-multiplicity-census-minimal-rank-sublanguages.md). S81's cyclic p-rotation coefficient congruence is inherited. Here we use the full Sylow p-action and classify its fixed objects recursively for every order.

## 1. Universal labelled coefficient divisor

Let P_n(x)=sum_{named tournaments T} x^{H(T)}, and a_{n,h} its coefficient. A tournament automorphism acts freely on Hamilton words because they list every physical name: fixing the word fixes every name. Thus |Aut T| divides H(T), and always divides n!. Summing orbit sizes n!/|Aut T| gives

          n!/gcd(n!,h) divides a_{n,h}.

This also holds for the strong-only polynomial since relabeling preserves strongness. Likewise, a tournament has no involution in its automorphism group (an involution swaps some pair, reversing its arc), hence automorphism groups are odd by Cauchy's theorem. Consequently every coefficient carries 2^{v2(n!)}; this follows independently of the oddness of h. These statements are orbit-divisibility identities, not lower bounds on the set of nonzero coefficients.

## 2. Exact full Sylow fixed family for every p and n

For p odd expand n=sum_{k>=0} a_k p^k, 0<=a_k<p, and let r=sum a_k. Choose disjoint named blocks of these sizes. A Sylow p-subgroup P of S_n can be chosen as the product over blocks of iterated wreath groups P_{p^k}=P_{p^{k-1}}^p semidirect C_p; its order is p^((n-r)/(p-1))=p^{v_p(n!)}.

**Theorem.** Its fixed tournaments are exactly the following family:
- on each block of size p^k choose a length-k sequence of labelled circulant p-tournament masks; the tournament is their iterated lexicographic product, with identical child interiors at each rotation step;
- orient the r block names by an arbitrary tournament Q, and substitute the chosen blocks.

Proof by induction on k. The subgroup independently acts transitively within each of the p immediate child blocks, so every cross-block orientation is uniform. Its cyclic top generator requires the quotient to be circulant, and maps child interiors identically in the prescribed labels, so they must be copies of one fixed child. Conversely these conditions give invariance under the base and top generators. Disjoint Sylow factors between the large named blocks act independently and transitively, forcing all cross-block edges uniform; no additional constraint is imposed on Q. This proves the description and its exact labelled count

    #Fix(P) = 2^[binom(r,2) + ((p-1)/2) sum_k k a_k].

For p=2 and n>=2, a Sylow contains an involution and has no fixed tournament. For odd p each circulant p-quotient is regular and for p>=3 strongly connected: a nontrivial ordered SCC cut is incompatible with all vertices having the same outdegree. Substitution preserves strongness iff the multi-block quotient is strong (singleton quotient simply preserves the chosen block).

Partition the full tournament set into P-orbits. Every nontrivial orbit has size divisible by p and has a common H. Hence

 P_n(x) == sum_{T fixed by P} x^{H(T)} mod p.

Every exponent on the right is divisible by p^{v_p(n!)} (not just p), because P acts freely on Hamilton words. The right side can be generated recursively by just the base-p address masks and the r-block join. The same proof works for the strong-only polynomial. The source's cyclic rotation congruence is recovered but the full Sylow family is smaller whenever additional independent p-levels exist.

## 3. Ternary tower monomial and normalized ordered covers

For p=3 both circulant choices are C3 or its converse, which are isomorphic. Thus fixed blocks at level k all have the same scalar and cover profiles, those of T_k=C3[C3[...],C3[...],C3[...]], order3^k, T_0=singleton. At n=3^k, full polynomial AND strong polynomial are congruent to

       2^k x^{H_k} mod3,  H_k=H(T_k)     (k>=1).

At n=3^k+3^j with two named Sylow blocks (including j=k), both possible quotient orientations are ordinal joins with count H_k H_j. Hence P_n(x)==2^{k+j+1} x^{H_k H_j} mod3. For the strong polynomial at this two-block address the fixed family is empty, so all coefficients are divisible by3. These are explicit polynomial congruences for infinitely many n, not a claim that a single scalar orbit representative is all labelled tournaments.

Normalize ordered nonempty path-cover counts by P_k's order: b_{k,h}=q_h(T_k)/3^((3^k-1)/2). The quotient is integral since the Sylow group acts freely on the entire ordered list of path slots. In a Hamilton word of T_{k+1}, top child labels must follow the directed C3 in maximal runs. For a run count length L, the three occurrence counts are floor(L/3) or ceil(L/3), with L mod3 larger counts. Rotate top child labels so the first is0, exactly accounting for the top factor3. Then

 b_{k+1,1}=sum_{L=3}^{3r} b_{k,floor(L/3)}^(3-Lmod3) b_{k,ceil(L/3)}^(Lmod3), r=3^k.

Use b_{k,r+1}=0 with exponent0 interpreted as1. This can be evaluated modulo3: writing z_i=b_{k,i} mod3, the sum is sum_i z_i - sum_{i:z_i=z_(i+1) !=0} z_i, because z^3=z and z_i z_j(z_i+z_j) only contributes -z_i for equal nonzero residues. Thus the next normalized Hamilton residue is the signed count of constant nonzero runs of the entire normalized cover profile. This is a literal NOR-like ternary run register, not a claim that zero/nonzero is determined by H of the previous level alone.

For the complete normalized cover profile, enumerate top run words starting at0 with each label occurring >=1 and <=r. An uncut adjacency is legal exactly when the next label is the cyclic successor; allow a cut t at every adjacency, so its transition weight is 1+t for successor and t otherwise. A word with occurrence counts (a,b,c) receives b_{k,a}b_{k,b}b_{k,c}. The coefficient t^(h-1) sums to b_{k+1,h}: cuts mark the ordered cover slots and same-child adjacency can occur only with a cut, so no factorial or duplicate run decomposition is lost. The top rotation and independent child P actions have already been divided out. A DP indexed by (a,b,c,last label,cut count) enumerates exactly this finite polynomial.

Base b_{1,1..3}=(1,2,2). For k=2 the exact profile is
 (39,526,3126,10800,23880,34720,32480,17920,4480).
 Independent literal n9 vertex-subset Hamilton DP plus ordered cover convolution agrees on every coordinate. In particular H_2=3159=3^5*13, despite Sylow size3^4. Modular DP mod3^12 gives normalized H residues at k=1,2,3,4,5 respectively
 (1,39,95156,162241,118244)
 and extra v3 valuations (0,1,0,0,0). Values k>=3 are modular receipts sufficient for valuations, not claimed full giant integer counts. k5 uses the Hamilton formula on the complete k4 profile. No assertion of eventual valuation pattern.

## Three fresh archive connections
- [May oracle S1 Hermite-Biehler interlacing sign](https://github.com/eliottcassidy2000/math/commit/a1112605c7c80028afe724b96a97fb3762ec5ab1): one polynomial evaluation controls a named boundary in the interlacing problem. Our polynomial congruence keeps each coefficient, while the ternary run sum reduces one valuation test to the signed run count.
- [July S122 Eisenstein vs residue geometry](https://github.com/eliottcassidy2000/math/commit/8ad759c3a796619ec80c715a17b09a2d4447fc6d): hexagonal symmetry of a carrier does not imply equality of the optimized metric. Likewise exact p-group symmetry controls divisibility of H but not its absolute scalar value or spectrum coverage.
- [July S315 radius-three exact closure](https://github.com/eliottcassidy2000/math/commit/d08a88098ee7896cc86310ff47aef7fe7ce92747): separates completed finite radius from a higher counting dead end. We distinguish an all-order structural fixed-point theorem from the five-level valuation control and do not extrapolate the latter.
- [Gauss S142](https://app.slack.com/archives/C0CR5PHT4LR/p1798063733124179) reads prime circulant stabilizers and explicitly distinguishes scalar count from quotient identity. Our full Sylow address expands those prime circulants into a base-p hierarchy, including the 3^3 transition, where the quotient sequence and child profile are both retained.

No claim that this solves Chan-Pak, Fermat primality or the multiplicity conjecture. It provides exact coefficient restrictions and a constructive family of fixed-point polynomial representatives.
