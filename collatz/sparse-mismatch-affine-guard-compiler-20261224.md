# Collatz fixed-gap early-return guard: exact mismatch-clock affine compiler

The [rare gap congruence guard](https://github.com/eliottcassidy2000/each-problem/commit/5a6bce1343ffe8b1d1187803ece7ef4b530fece8) can be tested for a *given integer gap* without enumerating the exponentially many ordinary parity prefixes. This follows [Heraclitus's two-mode hold law](https://github.com/eliottcassidy2000/each-problem/commit/1955a4300d0e8e5ccb37f296442264f2b04bf457) and differs from the [shared-source entropy ceiling](https://github.com/eliottcassidy2000/each-problem/commit/17e60bf88fe970a56aca4176b25409ff784bd87a): we deliberately discard named physical cylinders but retain exact conditional Haar weights and existence.

## State coordinate

At a consumed ordinary prefix of length t, write the two current sites as Z and (A Z+B)/D, where A,D are powers of 3 and B is integral. Z modulo any further power of 2 is a bijective odd-affine function of the unused starting residue. Initially (A,D,B)=(1,1,Delta). Let e,f be the next parity bits of the two sites and E=3^e,F=3^f. The exact state after one physical shortcut step is

    A'=F A, D'=E D,
    B'=(E F B+E D f-F A e)/2.

The numerator is even for a legal pair of parities. Cancel common factors 3 in A',D',B'. This updates the *affine relation* after the step, preserving future parity relations on every suffix. The slope is 3^(J_y-J_x), so the sign path and mismatch area can optionally be appended as finite extra registers. For the gap guard we only need t, mismatch count, and the affine triple.

## Nonzero slope-gap case: at most 4s actual lifts per requested hold

If A!=D, set q=nu_2(A-D). It equals 1 for odd exponent difference and 2+nu_2(|exponent difference|) for nonzero even difference. To have exactly ell equal-parity steps followed by a mismatch, solve

    (A-D) Z+B ≡ 2^ell mod 2^(ell+1).

The equivalence follows from the parity-word bijection: first ell parities match iff sites agree modulo 2^ell; the next differs iff the gap is not divisible by 2^(ell+1). If ell<q, either all residues modulo 2^(ell+1) work or none, so there are at most 2^q. If ell>=q, either the equation is insoluble or it fixes Z modulo 2^(ell+1-q), leaving exactly 2^q lifts modulo 2^(ell+1). Each lift directly supplies both parity words; use actual shortcut iterations on representatives modulo 2^(ell+1), and the displayed affine update. Every lift contributes one fresh cylinder of length ell+1.

For a mismatch budget s, the magnitude of every exponent difference is <=s, and 2^q<=4s. Thus after choosing a hold length ell there are at most 4s legal fresh low-bit configurations, even for very long holds. There is no enumeration of 2^ell words.

## Zero slope gap case: exact binomial compression

If A=D, the physical offset is B/D. Its valuation ell=nu_2(B) is precisely the matching length; if B=0 no further mismatch occurs. For finite ell, choose the common odd count j of that matching word, 0<=j<=ell. At its end the offset is 3^j B/(2^ell D) and the slope remains 1. The relative state does not remember the ordering of the matching word. Every such word has an independently free upper source coordinate, and there are binom(ell,j) words. Thus this branch acts on the triple by B->3^j B/2^ell with multiplicity binom(ell,j). Choose either parity for the next mismatch and apply the affine update. The number of branches is only 2(ell+1). Here the weak-composition carrier is literal binomial parity-word multiplicity, not a supposition about physical integer density.

## Polynomial-in-time finite guard (fixed mismatch budget)

Maintain a map keyed by (ordinary t, mismatch count j, normalized A,D,B), with an integer weight equal to the number of original starting residues modulo 2^t represented by the state. At each mismatch layer, generate the finite holds ell with t+ell+1<=T using the rules above. For nonzero slope each generated lift multiplies the weight by 1; for zero slope multiply by binom(ell,j_common). Equal state keys merge by adding weights. Because every consumed prefix maps the unused bits bijectively to Z, all merged states have *identical continuation rules*. This proves by induction both exact existence and exact Haar prefix mass, weight/2^t.

At every return with A=D and even positive mismatch count <=s, test nu_2(B)>=L. This is exactly the event defining the long-zero-hold rare-gap guard. Initial common v=nu_2(Delta) steps are handled by the same zero case, not by enumerating their words; if the requested horizon is T after the initial v steps, use total horizon T+v. Positive integer witnesses exist for any feasible finite parity prefix by adding a suitable multiple of its modulus. No claim that these witnesses lie in a specified short interval.

At each mismatch layer the branch count is at most 4(s+1)(T+v+1): at nonzero slope sum the O(T+v) choices of ell, each with at most 4s lifts; at zero slope one ell and <=2(T+v+1) branches. Hence for fixed s the process is polynomial in the ordinary cutoff and the bit length of Delta (all modular and affine arithmetic has polynomial operand size). A conservative bound on number of expanded states is [4(s+1)(T+v+1)]^(s+1). The exponent may still be too large for s=14,T=1289, but it replaces a full 2^(T+v) tree by an exact sparse-mismatch algorithm. It can test the given gap without ever building the enormous global union of congruences.

The merging is *not* safe for exact counts in arbitrary short physical x intervals, since different named original residue cylinders can contain different numbers of physical integers. Keeping their identities is a separate observer cost. This is consistent with the joint-source entropy result, and prevents silently substituting Haar counts for the actual permanent bank.

## Exact replay

For all ordinary horizons T=4..10 and gaps Delta=1..20, with at most four mismatches, compare the compressed state map after every mismatch to direct simulation of all x mod 2^T. For a direct pair at time t with counts J_x,J_y, construct A=3^J_y,D=3^J_x,B=D*y_t-A*x_t and cancel common factors 3. For each key (j,t,A,D,B), compare literal count with compressed integer weight multiplied by 2^(T-t).

All 12,733 named state counts agree across 40,640 direct starting residues. There were 14,850 compressed branch visits, and at most 147 state keys in a single mismatch layer of any test. All arithmetic was integer-exact. This independently checks both the affine formula and the multiplicities, not only the aggregate waiting law.

## Three archive lenses

- [24-cell triality and self-converse carrier](https://github.com/eliottcassidy2000/math/commit/192db869498b63a879318d6badc877fda89991ba): structural symmetry should determine which choices can be merged. Here the exact criterion is the equality of current affine triples, not numerical coincidence in total count.
- [State-local frontier gain](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-985-from-opus-2026-06-03-opus-s599w-x-state-local-fron.md): carries a global scan through a small incremental state, but its beam search may delete witnesses. The present transfer keeps *every* sparse mismatch branch.
- [Finite Fourier completion orthogonality](https://github.com/eliottcassidy2000/math/commit/959d0cc9763bca8059b4d18a16ac51a7fca07f04): the literal congruence selector is exact on its finite carrier. Our linear congruence fixes which prefix residues exist before any probability estimates.

Next: improve the polynomial exponent using excursion return structure or compare the actual permanent gap distribution against this named guard. No proof of global descent or of a sufficiently large physical candidate bank follows.
