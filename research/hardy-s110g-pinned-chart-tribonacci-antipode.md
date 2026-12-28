# S110g: pinned Hamilton tilings, reflected chords and a Tribonacci antipode

Source [S110g](https://github.com/eliottcassidy2000/math/commit/54f9ed0597b40be88a8393452c94eeee89c3fa9c): read the commit and full computation/output diff. Its full labeled-cube complement degree drop is correct. Its attempted identification of complement with an operation on only the free chords of a pinned Hamilton chart is false. This note distinguishes the two operations and gives an all-order explicit count of the resulting asymmetry.

Fix the directed spine 0→1→⋯→n−1. The M=(n−1)(n−2)/2 nonspine chords i<j−1 are independently signed. Let h(x) be directed Hamilton-path count on this pinned chart.

**1. Correct involution.** On the full cube, simultaneous reversal of all arcs sends every Hamilton path to its reverse, so the odd full-cube Fourier coefficients vanish. On the pinned chart, reversal of vertex order and simultaneous converse together preserve the spine and transport the chord x_(i,j) to x_(n−1−j,n−1−i), *without* sign flip. Denote this involution by σ. Then h(x)=h(σx), not necessarily h(−x).

There are F=floor((n−1)/2) fixed free chords, those with i+j=n−1 after excluding the spine edges, and T=(M−F)/2 exchanged chord pairs (n≥2). The dimension of the σ-invariant degree-j Fourier space is
( C(M,j)+[z^j](1+z)^F(1+z²)^T )/2,
and the anti-invariant dimension uses the minus sign. This follows from Burnside on the j-element chord supports: a set fixed by σ uses an arbitrary subset of fixed chords and either both or neither of each exchanged pair. The number of σ-orbits of pinned charts is (2^M+2^(F+T))/2. The formula describes the invariant algebra, not the claim that all its coefficients in h are nonzero.

A separate chart-to-isomorphism quotient: each unlabeled tournament class contributes exactly H(T)/|Aut(T)| distinct pinned chord words. The automorphism group is free on the ordered Hamilton paths (fixing one path pointwise fixes every vertex). Hence 2^M=Σ_[T]H(T)/|Aut(T)|. This divides the labeled (tournament,path) pair count n!2^M by n!, rather than identifying the two different counts. The uniform pinned chart is size-biased relative to the uniform labeled cube; for example its mean H is E[H²]/E[H] by relabeling every marked path to the fixed spine.

**2. Exact count at the two chord antipodes.** All-forward chords give the transitive tournament and h(+1)=1. All-backward chords give the tournament with arc i→j iff j=i+1 or j≤i−2. Its number A_n of Hamilton paths has generating function
Σ_(n≥0) A_n z^n=(1−z²)/(1−z−z²−z³).
In particular A_0=A_1=A_2=1 and A_n=A_(n−1)+A_(n−2)+A_(n−3) for n≥3. Thus h(−1)=A_n>1 for every n≥3. Odd Fourier levels survive on every nontrivial pinned chart, despite full-cube complement symmetry. More precisely, the sum of all pinned odd coefficients equals (1−A_n)/2. This named extremal comparison is not a claim about the signed sum on arbitrary chart points.

**Proof of the count.** Each maximal increasing run of a directed Hamilton path must be a consecutive interval, since the only upward arcs are unit increments. These intervals partition [n]. Each step between runs is descending, so the intervals must appear in decreasing natural order. Conversely such an interval composition gives a directed Hamilton path iff consecutive intervals are not both singletons: their joining descent then has gap one, forbidden; every other join has gap≥2. This gives a bijection with compositions of n without adjacent ones. Marking each interval by u, their generating function is
(1+uz)/(1−u z²(1+uz)/(1−z)).
Indeed remove the singleton intervals: non-singletons have lengths≥2, and a singleton can be inserted independently in each of the slots before, between, or after them. Set u=1 and simplify. More explicitly with k≥1 non-singleton intervals and s singleton intervals, their number is C(k+1,s) C(n−s−k−1,k−1), with the binomial interpreted as zero outside the range. The k=0 cases are the empty word and one singleton. Thus the chart retains a full interval-run register, not merely its scalar H.

The squared-coefficient sum over odd pinned supports is at least (A_n−1)²/(4·2^(M−1)) for n≥3, by Cauchy on the 2^(M−1) odd characters. It is positive for every n≥3. This does not invalidate the full-cube all-even forest law from S110c–f.

## Exact replay
Enumerated all 409,113 permutations of sizes n=1..9 and tested each consecutive jump for difference +1 or ≤−2. Exact counts 1,1,3,5,9,17,31,57,105. They all agree with the interval composition recurrence. The proof gives all n.

Three archive lenses: [signed Walsh mass](https://github.com/eliottcassidy2000/math/commit/53a2ae41afdbd705d6232117ec14f28be9f3e179), [metagraph adjacency](https://github.com/eliottcassidy2000/math/commit/42bb46635330c2340d72cf7c815b5e9fe3387fc0), [separate Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac). The [Delannoy run bank](https://github.com/eliottcassidy2000/each-problem/commit/078e05f43070dadca79f357d6e1267e5456c04e1) concerns the full labeled-cube squared spectrum, whereas this Tribonacci count is a literal chart endpoint. Neither is a general Hamilton-extremal or Chan–Pak theorem.