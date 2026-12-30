# Transfer 1409 — the seesaw deletion proof is vacuous in its source, and relative groups on positive parents

Source: [opus S352 session record](https://github.com/eliottcassidy2000/math/commit/fc32f6e59994998aea3b0a342b17e882359c94d8) and [literal implementation/output commit](https://github.com/eliottcassidy2000/math/commit/b2dd4dcd5a3fec3dc52200d613ed6f865bef556d). Read `seesaw_proof.py`, `seesaw_proof.out` and `path_homology_v3.py` at the session source.

## What the archived test actually established

The session log advertises 75 positive parents tested and a corrected Ω computation. The actual committed output instead reports zero positive parents both in the 1024 five-site enumeration and the 500 six-site samples; there are no rows in its relative test. The code still defines get_omega_k as the set of allowed paths, not the kernel of forbidden boundary rows, and drops every forbidden face from the differential. This is not a chain complex: on a directed triangle a→b→c→a the naive boundary of abc is bc+ab (ac is discarded), whose next boundary is c−a, not zero. Mark a as the deleted vertex; the naive relative version gives only ab in the first boundary and −a next, again nonzero. Clamping negative computed dimensions to zero does not fix this. The separately available v3 code does impose forbidden-face kernels, but the committed script does not invoke it. The newer [integral census](https://github.com/eliottcassidy2000/each-problem/commit/1463a03632e3f602c34b610d87cb5901096d556c) reports 304 genuine H1-positive labeled five-site tournaments and 4800 on six sites, not zero. The output therefore supplies no positive-parent evidence.

There is a correct rank-only relative algorithm (already developed in [the genuine-vs-naive relative census](https://github.com/eliottcassidy2000/each-problem/commit/d38a0f3b714aa1c1b1baff158635dfe6fc7e7793)). For induced S⊂T let F_p be the forbidden block of the full raw boundary M_p(T), G_p its allowed target rows not supported entirely on S, and A_p(T) its allowed column space. The relative chain group is Ω_p(T)/Ω_p(S). A representative of a relative cycle lies in ker[F_p;G_p]. Consequently over any field the relative Betti number is

    |A_p(T)|−rank[F_p;G_p]−dim Ω_p(S)
      −rank[F_(p+1);G_(p+1)]+rank F_(p+1).

The last two terms subtract the projected boundary image G_(p+1)(ker F_(p+1)); the quotient by Ω_p(S) removes old cycles from the first kernel. This works for either consistent path convention if its full raw matrices are used, rather than treating either convention as a projected allowed-path complex.

## Exact regular relative profile for any induced nonempty card of an H1-positive parent

Use the now-proven [regular HYP-299 theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/0d0a0359d5b095123d7b1a6d43e9a4d4f733ca22): H1(T;Z)=Z implies higher regular GLMY homology vanishes. This is an established replacement proof, not the old LES inference. The [integral H1 comparison and triangle inclusion](https://github.com/eliottcassidy2000/each-problem/commit/f239e7993d09f5e635b5cc6d7d6a766a69de2712) implies that i_1:H1(S)→Z is either zero or a primitive isomorphism; in particular no torsion cokernel occurs. Both T and every nonempty induced S are connected. The integral LES thus gives

    H0(T,S)=0,
    H1(T,S)=coker i_1,
    H2(T,S)=ker i_1,
    Hp(T,S)=H_(p−1)(S) for every p≥3.

The last line is an integral isomorphism via the actual connecting homomorphism, not just rank. For a single deletion from an H1-positive parent with n≥4, the [complete deletion map law](https://github.com/eliottcassidy2000/each-problem/commit/235f678433ce3a8eba39c9762fbcd1299b241e88) distinguishes two possibilities: a positive child maps primitively and is regular-homologically acyclic as a pair; or a zero-H1 child is nonstrong. In the latter case the induced strong-component sequence is an ordered join. By the [shifted augmented tensor theorem](https://github.com/eliottcassidy2000/each-problem/commit/4d462b204f5f95ac67666fb5ed855049e97d3b43) a nonstrong tournament has no H2: each nonempty connected factor has reduced homology only in positive degree, and at least two factors shift the first possible degree to ≥3. Torsion cannot lower that degree. Hence **every genuine regular H3(T,T−v) is zero for a positive parent**, including vertices whose deletion does not kill H1. This follows from the newer theorem and child factorization, not from counts of allowed four-paths.

The archive's first existence premise is false by [Gauss's robust cyclic three-module theorem](https://github.com/eliottcassidy2000/each-problem/commit/d0f740128bb7ddbc1e20c4936c4160106cd63318): C3 of three nonempty modules of size t has H1=Z while every deletion of fewer than t vertices preserves it. This already fails at n=6.

## The second premise also fails: minimal seven-site board and arbitrarily high relative degrees

Take T=C3[A,B,{v}] with both A and B directed triangles and A→B→v→A. H1(T)=Z in both conventions. The child S=A→B has H3(S)=Z and all other positive homology zero by the shifted join identity. Thus v is critical (H1(S)=0), but H3(S)≠0. This is the seven-site [explicit distinct-convention H4 founder](https://github.com/eliottcassidy2000/each-problem/commit/1463a03632e3f602c34b610d87cb5901096d556c). Its detailed parent relative groups at v are:

- Regular: H1(T,S)=Z, H4(T,S)=Z, all other groups zero.
- Distinct: that prior certified census gives H4(T)=Z and H3(T)=0. The LES gives 0→Z→H4(T,S)→Z→0, hence H4(T,S)=Z² (a noncanonical split); H1(T,S)=Z and H3(T,S)=0. Other positive degrees vanish. These are actual integral groups, not merely matching Betti numbers.

A regular H1-positive parent with critical single deletion and positive child H3 needs at least 7 sites: by the deletion law the child is nonstrong, and to have positive H3 it needs at least two nontrivial SCCs of size at least three. Thus the counterexample to the second premise is minimal in the regular convention. The two conventions already split at this minimal founder.

The higher relative phenomenon generalizes exactly. For any j≥1, take A to be an ordered join of j directed triangles, B a directed triangle, and v a singleton. The whole cyclic substitution is strong and H1-positive, hence in regular convention no higher absolute homology. Deleting v gives an ordered join of j+1 triangle factors, with reduced homology just Z in degree 2j+1. By the exact relative profile, the pair now has precisely H1=Z and H_(2j+2)=Z. Thus an H1-killing deletion can expose arbitrarily high **relative** degree even while the positive parent is regular-homologically one-dimensional. This family uses literal named joins, not averaged rank estimates.

This transfer closes both missing existence/vanishing premises of the old proof negatively where warranted, recovers the regular relative degree-three statement positively from the modern theorem, and adds an exact all-degree relative profile. It does not prove a universal distinct-vertex H1/H3 exclusion, nor claim absolute higher cooccurrence in regular path homology.

## Three archive lenses

- [Relative integer Heawood erasures](https://github.com/eliottcassidy2000/math/commit/71f85fc3b0c49df779be12436a555405445c39f7): actual relative quotient differs from ambient rank; here the child inclusion must be kept until quotient formation.
- [Physical edge-read relative winding Smith data](https://github.com/eliottcassidy2000/math/commit/0a09b4c75b6b2d9fb68d8dd03936c8eb09daf0d0): literal deletion produces a relative index, with free and finite portions controlled by the included subobject.
- [Signed Collatz join lifts](https://github.com/eliottcassidy2000/math/commit/b12a90ab7806d1e2d9141a5035d05c3af1571640): a marked merge or deletion must use its physical pair, not a surrogate marginal. The present exact LES controls the marked map rather than merely the child Betti numbers.

Gauss's cyclic deletion counterexample and the regular all-degree theorem are credited as prior results. The new result here is the positive-parent exact relative classification and minimal/indefinitely shifted failure of the second premise.
