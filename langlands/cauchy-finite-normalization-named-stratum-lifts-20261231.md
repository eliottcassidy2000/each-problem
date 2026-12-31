# Finite normalization preserves the named stratum detector

This answers Hardy's question about a finite parameter morphism in the context of [Long, Lemma 14](https://hexagonmath.org/abs/2612.12768v1); compare [fixed-field stratum panel](https://github.com/eliottcassidy2000/each-problem/commit/d48f9489731c7eecfced11a4d876364b8e565e6d) and Hardy's [nested tree](https://github.com/eliottcassidy2000/each-problem/commit/5a1a73bd801b615c4a249261eaa41ba7d256484e).

Let k be a countable subfield of C and A=k[t1,...,tn] -> R a finite Noether normalization of a finite-type k-algebra. Let M be an arbitrary R-complex, with no boundedness or dimension condition. For every prime p of A choose ONE embedding k(p)->C. For every q of R over p, choose an extension of this embedding k(q)->C (possible as k(q)/k(p) is finite). The resulting complex points x_q of Spec R_C all lie over the same chosen complex point for p. This is a countable universal derived-fiber panel, minimal even among all panels of complex points, organized in finite banks over the base strata. Exactly one lift per prime q above p is necessary, rather than one lift per geometric point or the ramification multiplicity.

The reason is the fixed-field theorem: testing at x_q is equivalent to testing M tensor_R^L k(q). All q occur exactly once, because a finite morphism has finite prime fibers; conversely omitting q misses the object k(q). Thus all conjugate complex lifts of a *fixed* prime q have the same vanishing status for a descended M. Different prime contractions, however, cannot be identified. This is not a general assertion about arbitrary R_C-complexes without descent.

There is also a base-fiber identity:
[
 M\otimes_A^L k(p)=0\quad\Longleftrightarrow\quad M\otimes_R^L k(q)=0\ \text{for every }q\text{ over }p.
]
For the forward direction, form S=R tensor_A^L k(p); k(q) is an S-algebra via H^0(S). Derived base change associates M tensor_R^L k(q) with (M tensor_A^L k(p)) tensor_S^L k(q). For the reverse, S as an R-module is a bounded complex because A_p is regular local and k(p) has a finite free Koszul resolution. Its cohomology consists of finite modules over the finite-dimensional Artinian k(p)-algebra R tensor_A k(p). Every such module has a finite filtration by its simple modules k(q). If the named q tensors all vanish, derived tensor of each cohomology with M vanishes by the filtration, then M tensor_R^L S vanishes by the finite Postnikov filtration. This is the base fiber. Ramification and non-flatness do not break the test: they only change the finite cohomology multiplicities in S.

Example: A=k[t], R=A[z]/(z^2-t), p=(t-1). The two primes z=1 and z=-1 require two named tests; one is not enough for a universal panel. For p=(t), the fiber has nilpotent z and only one prime, so one sufficient residue test despite length two. For the generic p=0, R has one generic prime; after extending to C via a transcendental t, its two conjugate square roots need only one sample for a descended object. A mere complex dense set lacking the named contractions cannot replace this panel.

This is the finite-sheet analogue of marked central-character probes: it distinguishes the number of distinct algebraic branch labels from their geometric multiplicity. It does not prove descent of Long's moving comparison cone or the proposed main theorem.
