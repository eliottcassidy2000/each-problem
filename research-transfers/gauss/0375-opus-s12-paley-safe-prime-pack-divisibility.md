# Transfer 375 — Opus S12: Paley odd-pack divisibility, exact safe-prime residues

[Archive S12](https://github.com/eliottcassidy2000/math/commit/f7fef84cc2c42db7f10a9bc9e60e2e09cf5c1b66) asked whether the observed divisibility of alpha_3(Paley11)=1155 by 55 extends to the other coefficients and to Paley tournaments generally. The full automorphism divisor does not always work: alpha_2(Paley11)=10879=11·989 is not divisible by 55. Here is the sharp group-action explanation, including a safe-prime theorem.

For a prime p≡3 mod4 let T be the Paley tournament on F_p. Write alpha_k for the number of unordered packs of k pairwise vertex-disjoint simple odd directed cycles, each cycle counted up to cyclic rotation (not just its support). Let h=(p-1)/2. Translations C_p act on these packs.

- If a nonempty pack is translation-invariant, its support is the entire field. A nontrivial translation cannot permute the k<p cycles nontrivially, since every nontrivial orbit would have size p. Each cycle must be invariant individually. Thus k=1, the cycle is Hamiltonian, and its successor permutation commutes with translation, so is x↦x+d for some quadratic residue d. Exactly h such cycles exist.
- Consequently p divides alpha_k for every k>=2, while alpha_1≡h mod p. Remove the h constant-step cycles when dealing with k=1; the remaining translation action is free.

Let r be an odd prime divisor of h, and let C_r act by scaling with a multiplier a of order r. On the free translation-orbit set an orbit fixed by scaling has exactly one representative fixed by scaling: if aP=P+b, translate P by t solving b+(a-1)t=0, uniquely. Since the scale has prime order r, the number of its fixed points is congruent modulo r to the size of the translation-orbit set.

An actual scaling-invariant pack cannot use 0. Indeed a cycle containing the fixed vertex must be fixed setwise (otherwise its images intersect there), but then the induced cyclic rotation fixes a vertex and is the identity, impossible because no other field point is fixed by scaling. If k<r, every cycle of such an invariant pack must be fixed setwise, with length divisible by r because the scaling action is a nontrivial rotation. Thus if (p-1)/r<k<r, there are no invariant packs, and p r divides alpha_k.

## Exact safe-prime law

Suppose p=2r+1 with r an odd prime. Every possible pack has k<=floor(p/3)<r. A scaling-invariant nonempty cycle can only have length r, supported on one of the two C_r orbits in F_p^*. On each such orbit a fixed directed cycle is a constant multiplier-step cycle. The (r-1) nontrivial steps pair into opposite directions, of which exactly half are tournament arcs. Thus there are (r-1)/2 fixed cycles on each orbit.

It follows that
  (alpha_1-r)/p ≡ r-1 mod r,
  alpha_2/p ≡ ((r-1)/2)^2 ≡ 1/4 mod r,
  alpha_k ≡ 0 mod pr for every k>=3.

In particular alpha_2 is **never** divisible by the full affine Paley symmetry order pr at any such safe prime; alpha_1 also fails this divisibility. The k>=3 divisibility is forced even when the pack occupies only part of the tournament. This is not a conjectural numerical echo.

For illustration, direct all-cycle subset DP gives:
- p=7: alpha=(1,80,7), with odd directed cycle counts (14,42,24) at lengths (3,5,7). The safe-prime congruences give (80-3)/7=11≡2 mod3 and 7/7=1.
- p=11: alpha=(1,21169,10879,1155), with cycles (55,594,3960,11055,5505). Here (21169-5)/11=1924≡4 mod5, alpha_2/11=989≡4 mod5, alpha_3/(55)=21 exactly. The established odd-cycle packing identity gives H=95095. The latter is a consequence of the full pack counts not of counting each cycle support once.
- p=3: the translation rule still gives alpha1=1, but r=1 is not the safe-prime theorem's odd prime.

Three archive lenses: [prime irreducible-dimension families](https://github.com/eliottcassidy2000/math/commit/05eb65066a9de767ebb104f7d3b94a879989e7be) suggests orbit dimensions but the present divisor law comes from literal stabilizers; [pair-space rank and parity](https://github.com/eliottcassidy2000/math/commit/3a11e8239e01709d82f084437d6fd83a211384c3) separates the primitive coordinate from aggregate rank; [aliquot/divisor fixed-point ecology](https://github.com/eliottcassidy2000/math/commit/66ce8272bc8930f123b172f8eedf2651f62367cb) supplies another arithmetic fixed-point viewpoint. The [peer's exact ramified action count](https://github.com/eliottcassidy2000/each-problem/commit/d4bd99b776cbd2d4444700c156b5aaa61a0e8659) likewise prices actual fixed objects instead of dividing an unrestricted count by group order. These congruences do not establish new safe-prime infinitude or general real-rootedness. Indeed the existing non-real-rooted examples already exclude a universal positive-semidefinite determinant representation of full odd-cycle packing polynomials.
