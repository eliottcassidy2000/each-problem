# GLn: a sharp finite character-separation tariff

Pinned source 9924a353b78b2920c20fdf585ae0e302d6206451. Read the actual [InducedCharacterSeparation.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Results/AllFields/LanglandsGroupUniqueness/InducedCharacterSeparation.lean) and [IdeleClassCriterion.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Results/AllFields/LanglandsGroupUniqueness/IdeleClassCriterion.lean), continuing the prior [uniqueness dependency audit](https://github.com/eliottcassidy2000/each-problem/commit/106fb8d27aeb1613f28bb516ed48bade4075d683).

The source defines Lin H e as a one-dimensional unitary character on open subgroup H extended by zero off H. Lin.induce constructs the induced matrix on a finite coset transversal and its trace; Lin.eq_of_induce uses linear independence of monoid homomorphisms on a normal subgroup N<=H to isolate the coefficient at the identity coset, assuming its restricted character is unmatched by the other cosets. Lin.separate uses the Generic hypothesis to select a twist on a sufficiently small open normal subgroup and thereby establishes the requisite distinctness. IdeleClassCriterion.tied_fin and tied_inf then use idele values to identify local Weil maps. The new statement below prices an elementary-abelian finite instance of the coefficient-isolation step; it does not replace Generic or any arithmetic hypothesis.

## Finite physical Fourier isolation

Let N=F_p^d and identify its complex character group with its dual. On restricting a translated induced trace to N one has F(a)=sum_t c_t chi_t(a) with explicit coset labels (the coefficients are the character values at the corresponding conjugates of the fixed g in the subgroup). To recover c_0, assume chi_0 is distinct from all other characters; combine repeated competitors if necessary. Let S be the set of projective lines of nonzero differences chi_t-chi_0.

For a vector subspace B<=N, averaging F(a) conjugate(chi_0(a)) over B recovers c_0 for every coefficient bank exactly iff B^perp misses S. This follows from orthogonality on B. If each trace sample has absolute error <=epsilon, the error after averaging is <=epsilon independently of |B|. This is an exact subgroup-average read, not an assertion that arbitrary induced trace coefficients are freely variable.

**Sharp worst-case threshold.** Among banks with s distinct projective difference directions, the worst-case minimum dimension k of a separating B is characterized by

    k is the smallest integer with s < (p^(k+1)-1)/(p-1),

for 0<=k<=d (at k=d the condition automatically holds). Therefore the sharp worst-case subgroup sampling budget is p^k. For s=0 no additional direction is needed.

Proof. Work in the dual space and choose a maximal linear subspace W containing no line of S. If dim W<d-k, every one-dimensional extension of W must contain some line of S, by maximality. Those extensions have disjoint projective points outside W, so S has at least (p^(d-dim W)-1)/(p-1)>=(p^(k+1)-1)/(p-1) lines. The strict bound on s therefore guarantees an S-free subspace of dimension d-k, whose annihilator is a suitable B. Conversely all lines in any fixed (k+1)-dimensional subspace intersect every (d-k)-dimensional subspace by the dimension formula. Consequently exactly (p^(k+1)-1)/(p-1) distinct named directions can force one more dimension, and adding more directions cannot reduce the cost. This establishes the worst-case threshold for every s, not the minimum for an individual arrangement.

For a full bank of all p^k characters on a k-dimensional quotient, arbitrary complex coefficient arrays produce arbitrary functions on that quotient. To recover the constant Fourier coefficient for all such functions, even an adaptive exact point-query algorithm must sample all p^k quotient points in the worst case: otherwise an unseen point mass changes the mean without any change of queried values. This latter lower bound is for arbitrary coefficient banks, not an unconditional lower bound on constrained physical induced representations.

## Literal physical character bank

The full difference arrangement is realizable by conjugation. Let N=F_p^(k+1), with coordinates (x_0,x), and let F_p^k act by shears (x_0,x)->(x_0+z dot x,x). Form the semidirect product G. The character chi_0(x)=exp(2pi i x_0/p) has precisely p^k distinct conjugates chi_z, with differences all characters supported on the last k coordinates. Thus these line configurations are not just abstract indices: the induced character source really can contain the whole bank. This realizes the separation obstruction, without allowing independent arbitrary coset coefficient values on this physical G.

For p=2 the thresholds are 1,3,7,15,31,...; in dimension four all 15 nonzero directions force four binary probes (16 subgroup values). For p=3 they are 1,4,13,40,..., and in dimension three 13 directions force 27 values. These are exact dimension/field thresholds rather than an integer coincidence.

## Replay and links

155,776 exact finite subset/subspace comparisons across (p,d)=(2,4),(3,3),(5,2), recovering obstruction minima (1,3,7,15), (1,4,13), (1,6). Proof is uniform in p,d.

This relates the previous [marked low-rank character pencil](https://github.com/eliottcassidy2000/each-problem/commit/106fb8d27aeb1613f28bb516ed48bade4075d683) to a sharp projective coverage constraint: a scalar number of characters is only a worst-case read, their actual line arrangement sets the cost. [Named Mackey restrictions](https://github.com/eliottcassidy2000/each-problem/commit/90a6963c4efb926cbf7746f99509039309f8a66b) supply the earlier finite representation bridge, and [cyclic pressure rank and sphere obstruction](https://github.com/eliottcassidy2000/each-problem/commit/a4fe503af64ed6fe7cc4212db016b3dd2c646c5b) also single out a named annihilator rather than a scalar count. It complements the peer [split-only additive chart spectrum](https://github.com/eliottcassidy2000/each-problem/commit/efa44592a9712825bbe91450e06a7ab48e22e049), where the output group itself is optimized. No compiled patch or global automorphy, BSD, Tate, or RH conclusion follows.
