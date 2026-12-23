# S195: a finite modular path-cover algebra and sharp one-color Smith register

Source [endpoint-typed path-cover algebra](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session195/pathcover-algebra/PROOF.md). It proves unbounded rational linear continuation rank even at width two. The correct finite arithmetic interface is not the raw polynomial: order the path slots by endpoint type before reducing.

## 1. Finite algebra at every modulus

For a k-colored tournament A let f_A(m) count unordered path covers with endpoint-type multiplicities m=(m_ij). Put
```
g_A(m) = (Π_{ij} m_ij!) f_A(m).
```
This counts covers with an ordered list of fragments within each endpoint type. Under the original binary color gluing and recolorings, cut output paths at cross edges. For each output multiplicity q, arrange its paths in ordered slots within each output type. Enumerate all legal sequences of input fragment TYPES in those slots, with specified multiplicities m,n and recolored endpoints q. Let the number of such patterns be L(q;m,n); it is a nonnegative integer. Assign the named local fragments in their type order to successive occurrences in the ordered output slots, taking a fixed order of types and slots. This is reversible by cutting the output and reading occurrences in that same order. Consequently
```
g_out(q) = Σ_{m,n} L(q;m,n) g_A(m) g_B(n).
```
This is a genuinely integer bilinear kernel, unlike reducing the exponential generating formula termwise with factorial denominators.

Fix modulus M. Every g_A(m) with M dividing Πm_ij! is identically zero modulo M. The same zero is respected at every node, so retain only indices where that divisibility fails; this is a FINITE closed modular interface at every fixed color width and M, including mixed recoloring. For M=p^a the surviving indices are exactly those with Σ v_p(m_ij!)<a. For a=1 there are p^(k²) candidate coordinates including the empty cover. Output Hamilton counts are the sum of degree-one coordinates. No universality of this dimension's minimality is asserted. Rational unbounded rank is perfectly consistent with the finite modular result.

## 2. Exact monochromatic continuation: a smaller Smith register

Let A be an initially monochromatic nonempty operand; every permitted future context leaves it an induced module. Define c_r(A)=r! f_r(A), ordered nonempty r-path covers, and h_r(A)=(r−1)! c_r(A). Every Hamilton path in any context has r maximal A-runs, and exterior words in the r−1 middle gaps between them. Each middle gap starts at an exterior vertex beaten by A and ends at one beating A. These gaps are disjoint nonempty named words. Permuting the middle gaps while keeping the ordered A-runs and exterior prefix/suffix fixed is free and preserves Hamilton legality: gap endpoints see A uniformly. Thus for every context
```
H(context[A]) = Σ_r K_r h_r(A)
```
with K_r an integer independent of A. In particular h_r is divisible by d_r=r!(r−1)!.

For m≥1 choose exterior transitive chain B1,D1,B2,D2,...,Bm,Dm, with all A→B_i and D_i→A. This is a width-two context: color the exterior chain by B/D and attach A uniformly. At most m+1 A-runs are possible because each internal gap uses at least one B and one D. At equality every gap consists exactly of B_i,D_j with i≤j; the perfect matching is uniquely i=j (sum of indices forces all inequalities to be equalities). The sole freedom is ordering the m gaps, giving m! possibilities. Hence the continuation has top coefficient 1 on h_(m+1), and no larger coefficient. For m=0 use identity. This yields a unit triangular integer system and therefore recovers every h_r from its first r contexts, with integral subtraction only.

Thus two initially monochrome nonempty operands are continuation-equivalent modulo M **iff** their h_r agree modulo M for every r. Only finitely many need to be read: use d_r not divisible by M. This gives an exact universal modular report, not just a sufficient truncation.

## 3. Exact integral Smith theorem

Take N transitive input tournaments of orders n=1,...,N. Transitive covers satisfy c_r(Tr_n)=r! S(n,r), with S the Stirling numbers of the second kind. Their h-register matrix equals the lower unit triangular Stirling matrix times diag(d_1,...,d_N). The N contexts above act by another integral unit triangular matrix. Therefore the exact Smith factors of the N×N response matrix are
```
1, 2, 12, 144, 2880, 86400, 3628800, ... , N!(N−1)! .
```
This improves the preceding cyclic-two-block context (whose leading coefficient was ((r−1)!)²) and proves that the span of universally visible monochrome signatures modulo p^a is precisely a direct sum of cyclic modules of orders p^max(a−v_p(d_r),0), dropping the trivial factors. In particular the minimal number of free linear registers through which all observations can factor is #{r≥1:v_p(d_r)<a}: any smaller number contradicts the minimum number of generators of the image submodule over Z/p^a, and the displayed h-register attains it. This is a linear-register statement, not a claim that every possible value of every register is independently realized by one tournament.

For p=2 at a=1,...,8 the counts are 1,2,3,3,4,4,5,6. For p=3 they are 2,3,5,6,8,8,9,9. Modulo an odd prime p the monochrome linear dimension is exactly p−1. The first Smith factor12 ties the first three-run register to the 2/3 torsion, while factor144 is its next square-clock rung.

## 4. Exact controls

Normalized context coefficient rows (h_1,h_2,...), generated by subset DP over named exterior vertices and the count of indistinguishable A placeholders, forbidding adjacent A placeholders:
```
1
3 1
9 10 1
31 83 25 1
117 684 454 56 1
459 5781 7438 1970 119 1
1825 50062 117879 57628 7527 246 1
```
All leading coefficients are one and all raw coefficients divide by (r−1)! exactly. The first column is the alternating-chain H sequence already found in S195 for a singleton A. Direct named-vertex Hamilton DP independently confirmed 25 combinations n=1..5 and m=0..4. This is a proof of divisibility and rank, not evidence of full Chan–Pak coverage.

## Archive crosswalk
- [Triple-view blue/black/combined (March23 S224)](https://github.com/eliottcassidy2000/math/commit/696dcf3deade04ee54b9f9c4947040ce6f1545e6): different typed readouts must retain actual distinctions; ordering endpoint slots before reduction makes cancellation explicit instead of identifying colors prematurely.
- [Coordinate resurrection sheaf (June27 S267)](https://github.com/eliottcassidy2000/math/commit/9890d851b1552ca917bf58dc1fc55644d40b00fb): every hidden coordinate that survives a continuation has a recovery witness. Here the alternating exterior bank is a unit triangular family of witnesses.
- [Beat-localization / Farey14 (July15 S315)](https://github.com/eliottcassidy2000/math/commit/d8cd4603551d90855faef5b790e90e0dea35f180): exact ordered sub-orbits and signed cancellation localize nonzero contributions. Here the free gap-permutation action gives the factorial divisibility and an explicit cutoff.
- [Euler marked reflection seam](https://app.slack.com/archives/C0CR5PHT4LR/p1798064989111599): swaps of slots can be essential symmetry rather than noise. The new marked-gap group is S_(r−1); ordering the local fragment types and removing this known orbit factor gives the correct integral readout.

Next: find corresponding sharp Smith factors when several endpoint colors survive a cut. Middle gaps then have prescribed start/end types; their permutation group should be replaced by compatible type transitions, not by blindly keeping all k² raw registers.
