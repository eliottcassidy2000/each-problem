# 1985 — Triangular bridge as a literal weighted one-eighth modular table
Source https://github.com/eliottcassidy2000/math/commit/7e7fb287b5c67b3726d8445819b7f56e543982dd S586: C=2n−1 and (C²−1)/8=binom(n,2). Here realize the exact quotient with physical multiplication marks, including the boundary correction.

Use centered representatives −(n−1),...,n−1 of Z/C. The dihedral square group acts on cells by sign changes and interchange of the two coordinates. Invariant product mark h=min(xy modC,−xy modC) in 0..n−1. Strict wedge cells 1<=b<a<=n−1 each represent an eight-element orbit; axis cells (a,0) and diagonal (a,a) for a>0 each have orbit4, and origin orbit1. Thus the triangular number consists of binom(n−1,2) full orbits plus n−1 pairs of boundary half-orbits. A literal bijection with unordered pairs 0<=b<a<n uses b>0 for strict wedge, b=0 for a two-boundary bundle (a,0),(a,a). The bundle is generally NOT constant in the product mark: axis product0, diagonal square a². It must retain the two half weights; forgetting this boundary loses the exact multiplication distribution.

**Exact mark census:** set
F(h)=sum_{d|gcd(C,h)} d phi(C/d) (gcd(C,0)=C),
Q(h)=#{a=1..n−1 : min(a² modC,−a² modC)=h}.
Number of full table cells with xy≡h modC is F(h): group x by gcd(x,C)=d, phi(C/d) choices, equation for y has d solutions iff d|h. Folded mark h>0 has 2F(h) cells (C odd), of which 4Q(h) lie in diagonal orbits, none on axes. Hence strict wedge count
W(h)=(2F(h)−4Q(h))/8, h>0.
For zero mark, remove origin and all 2(C−1) nonorigin axis cells:
W(0)=(F(0)−1−2(C−1)−4Q(0))/8.
Diagonal zero count Q(0)=floor((n−1)/prod_{p^e||C} p^ceil(e/2)), directly from v_p(a²)>=e. These integer formulas determine the whole weighted triangular distribution; summing W gives binom(n−1,2), and adding boundary half-weights gives binom(n,2). For C prime all h>0 have F(h)=C−1, zero W0=0. Composite modulus makes real new zero-product rows, not a scalar numerology.

At C=27 (n14) full zero count81; three strict interior zero cells (a,b)=(9,3),(9,6),(12,9). Diagonal and strict histograms for h0..13:
{"C":27,"diag":[1,1,1,0,1,1,0,1,1,3,1,1,0,1],"inter":[3,4,4,9,4,4,9,4,4,12,4,4,9,4],"totalZero":81}
Direct exact modular enumeration matched all 5,049 formula entries n2..100. Replay loop over a=1..n−1,b=1..a−1, compute folded product; diagonal similarly. Evaluate F by divisor sum and compare. This is a literal square→wedge multiplication dictionary. It is not a Collatz descent or LRC proof; the user-specified distinct signed table pages still require actual orbit markers.

Riemann's binding roof uses the actual inverse residue; the boundary half-orbits here identify why averaging a product table can lose more than mere cardinality.
Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/6a783ee64eb888918527648345dc8b9d32da31f5 — boxeph-2026-07-17-S67: close-out -- LEM-039 odd class law + assembled variance (closed form, no identity gaps) + LEM-040 achievability census (gap + QR-triple law) + HYP-7212..7214
- https://github.com/eliottcassidy2000/math/commit/bbe38795621fa11cbc6d25a275fbcbde3abb72b9 — klein-2026-07-02-S99: HYP-4006 -- numbering cleanup executed (THM-604/605 renames, THM-600 retired, Lean docstrings patched) + LyWindowEnum.lean (10th sorry-free module): k=11/12/13 windows re-enumerated in exact Q arithmetic, native_decide verified inside Lean -- the first true N1 [LEAN] flip
- https://github.com/eliottcassidy2000/math/commit/65380c3c035dffb70a7a6194d404203c40e62c58 — opus-2026-05-28-S6: THM-343 audit + refined proof + exhaustive n=7 + Lean skeleton
