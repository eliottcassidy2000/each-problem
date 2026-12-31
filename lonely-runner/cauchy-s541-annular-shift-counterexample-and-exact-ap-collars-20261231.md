# S541: annular shift quotient does not preserve a fixed-hole collar; exact AP profile

[Source S541](https://github.com/eliottcassidy2000/math/commit/d073e6caf382cf937be72fef6c9a02e8988aee27) proposes that the annular braid center acts trivially on Lonely Runner. The frame-relative statement is correct, but the fixed-hole statement is not. The archived threshold sampling also underestimates two exact AP collars.

## Marked frame versus fixed annular core
On an n-runner system with *all* speeds (v_0,...,v_(n-1)), the clearance of observer a is

M_a(v)=max_t min_{i!=a} ||(v_i-v_a)t||.

Adding the same c to every speed leaves this expression unchanged pointwise. This is exactly a frame change, with the observer's own winding shifted as well. In contrast if the observer is the fixed puncture and only the n-1 mobile annular windings are shifted, no such invariance holds. Explicitly, for every a>=1,

M( a,a+1 )=a/(2a+1).

Proof: t=1/(2a+1) attains the value. If at any t both circular distances exceed a/(2a+1), write at=k+1/2+e and (a+1)t=l+1/2+f with |e|,|f|<1/[2(2a+1)]. Eliminating t shows (a+1)e-af is a half-integer, of absolute value at least 1/2, whereas the strict bound gives less than 1/2. Contradiction. In particular mobile windings (1,2) and (2,3) differ by a common full core rotation, yet have clearances 1/3 and 2/5. Even more strongly, the same shift-equivalence class has clearances tending to 1/2. Thus the proposed fixed-hole modulus-by-center collar invariant is false. The moving-frame version keeps the actual observer winding as a mark.

The classical annular braid group center quotient is also not by itself the affine symmetric group: passing to an affine permutation additionally forgets pure braid crossings (the usual involutory Coxeter relations are not consequences of a central quotient). We need no group identification to prove the failure: the explicitly shifted radial pure braids of S540o already supply the pair of counterexamples.

## Exact arithmetic-progression per-runner profile
For n points with speeds 0,1,...,n-1, choose observer k. The distinct nonzero absolute relative speeds are precisely 1,2,...,m where m=max(k,n-1-k). Duplicates and signs do not affect the minimum of circular distances. Thus

M_k=1/(m+1).

Proof: at t=1/(m+1) all relative phases avoid zero by at least 1/(m+1). Conversely the m+1 points 0,t,...,mt have some cyclic pair at distance <=1/(m+1) by pigeonhole, and their relative difference is among 1,...,m. Equality occurs exactly at t=j/(m+1) with gcd(j,m+1)=1 (modulo 1): all pair distances must be >=1/(m+1), forcing equally spaced points; t must generate the entire regular (m+1)-gon. This classifies the complete maximizing-time set, not merely a threshold witness.

For the archive's n=5 system the exact collars are (1/5,1/4,1/3,1/4,1/5), correcting the reported 7/30 and 3/10 for interior runners. Indeed its algorithm samples only threshold walls at 1/n plus their open midpoints. That decides whether M>=1/n, but generally cannot find the maximum. For arbitrary distinct positive speeds the exact maximizer occurs at either a half-turn apex of one speed or where two active affine distance segments with opposing slopes intersect. Enumerate t=k/(2v_i) (odd k) and t=k/(v_i+v_j) along with endpoints, then evaluate the actual minimum as rational numbers. Constant zero relative speeds are handled separately (clearance zero).

Related archive lenses: [two-ended ballot clocks](https://github.com/eliottcassidy2000/math/commit/e303faf91e8170b088ac8f66f585106c0f4a830d), [apex gap-race walls](https://github.com/eliottcassidy2000/math/blob/b432c9df5bfea9fa22b8f80a87c0b21303e083b4/05-knowledge/hypotheses/HYP-1995-lrc-exact-gap-race-wall-ledger.md), [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). Ramanujan's composite scaled-AP peak law and [Kaczynski's bounded-gcd equality decoder](https://github.com/eliottcassidy2000/each-problem/commit/87861d721ed754d658526befecb3694825f583de) are compatible: the physical absolute-relative-speed core and actual opposing contact matter, rather than a shifted loop class. No unrestricted LRC conclusion.
