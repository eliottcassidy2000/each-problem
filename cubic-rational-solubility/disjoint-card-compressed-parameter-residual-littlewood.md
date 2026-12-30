# Compressed disjoint-card residual on the finite labeling cover

A substantially smaller version of the [four symmetric residual equations](https://github.com/eliottcassidy2000/each-problem/commit/1244070211299c733ce9d406610ea203463e94df). It retains the separate three P-pair commuting tests. This is a necessary exceptional-locus system, not a proof that its zero set is empty.

Use the same rational squared-parameter gauge over Q(B,C,A,C0), with the overall c0 sign chosen so the split sample is exactly the previous rational cubic (replacing c0 by −c0 is projectively equivalent by sign reversal of all x coordinates and the cubic). Normalize the three axes to coordinate vectors and outside nodes by Z=1. Restrict to the earlier open of finite étale fifteen-node scheme, existing marked contact hyperplanes and simple pair guards. Pass to the finite étale cover labeling the twelve outside nodes and choose the irreducible component containing the labeled split sample, with labels as in the p=193 replay. The choice is legitimate: the transverse fifteen-node scheme splits over Q_193 at the sample, and its labeled lifts exist over the algebraic closure in that embedding. On a normal irreducible base, the chosen component of a finite étale cover remains finite étale and surjective. The equations below are functions on this labeled cover, not projectively invariant numerical values.

## 1. Separate incidence rank drops first

For each of the C(15,8)=6435 named eight-subsets H, enumerate its six-subsets lexicographically and compute their 6×6 coordinate determinants at the split sample modulo193, using the fixed normalized node representatives. Exactly fifteen H have all determinants zero (rank five); the other 6420 have rank six. For each rank-six H select the first nonzero determinant and let L be the product of these 6420 selected determinant polynomials evaluated at the symbolic labeled nodes.

Then if L≠0, every actual eight-node hyperplane must have its subset among the fifteen retained sample subsets. Thus every actual disjoint incidence card arises from the sixteen prelisted disjoint complement partitions in that sample incidence bank. There can be fewer valid candidates at a given parameter if some of the fifteen retained hyperplane subsets have rank six there; there cannot be any new candidate unless L=0. No assertion that the entire 35-card incidence matroid is constant is needed. A rank drop of a retained subset below five is harmless: any actual candidate still has its eight labels in the retained bank and must obey the same combinatorial incidence.

## 2. Retain all three commuting blocks

For each of the sixteen retained disjoint cards A, its complement partition into three four-blocks B0,B1,B2 is the named one from the sample bank. In this bank the sixteen matching complements are distinct. For each block B and each i=1,2,3 indexing the mark, use the pure-node register V_t from the preceding note. Choose the smallest pair (t,u) with t<u whose register difference δ_(A,B,i)=V_t−V_u is nonzero at the split residue sample. This choice is possible for all sixteen times nine registers. In actual exactly-two conjugate cards at least one Q commutes with *each* P pair. Accordingly, on an actual qualifying partition,
```
g_(A,B)=∏_(i=1..3) δ_(A,B,i)=0  for all three B.
```
Each difference uses only the three marked nodes and four nodes in that block. The three products are much smaller than the unlabelled Fermat expressions and their zero implications follow directly from the projective equality register.

Introduce a formal indeterminate t and put
```
G_A(t)=g_(A,B0)+t g_(A,B1)+t² g_(A,B2).
```
If A qualifies with this partition, G_A=0 identically. If a rational form has transitive node action, section 2 of the preceding note gives at least four disjoint conjugate cards. Therefore on L≠0 at least four of the sixteen distinct polynomials G_A(t) are identically zero. Equivalently the top four elementary symmetric polynomials must vanish identically as polynomials in t:
```
E_k(t)=e_k((G_A(t))_(16 marks))=0, k=13,14,15,16.
```
This is a literal coefficient system (at most 27+29+31+33=120 coefficients), simultaneously enforcing the three commuting requirements on at least four marked cards **at the level of these selected witnesses**. It is necessary only: extraneous selected difference vanishing can occur even when a full register is not constant.

Multiplying each coefficient by L yields necessary polynomial equations on the whole normalization open, including the case L=0. They are valid for a rational projective form over Q of the geometric member regardless of which marked root or coefficient field is used for its presentation: the argument transports an actual chart by Galois and tests it at the chosen labeled parameter point.

## 3. Explicit nonzero certificate and rational descent

The [pinned replay](https://github.com/eliottcassidy2000/each-problem/blob/026dc9da8c3f2f75947a7eeb5fb855201952dd99/cubic-rational-solubility/disjoint-card-compressed-residual-littlewood.js) specifies every selected minor and difference by deterministic finite lexicographic operations on the named split residue bank. It finds
```
rank-invalid eight-sets: 6420
L mod193:                 128
disjoint marked cards:    16
E_16(0) mod193:           26
L E_16(0) mod193:         47.
```
The listed 16 groups are distinct marks, each with its three named four-blocks. The first nonzero selections are reproducible and no generic symbolic cancellation is inferred from the finite-field test. The nonzero residue merely proves that L and the specified coefficient L E_16(0) are nonzero functions in the fraction field of the labeled cover component. Every transitive specialization on this cover must vanish on all the equations.

Each nonzero coefficient function can be pushed down to a nonzero rational function of the squared parameters by taking its field norm from the labeled cover's finite function-field extension to Q(B,C,A,C0). On the localization where the cover and these functions are regular, this is the finite étale norm (determinant of multiplication). Since any transitive specialization forces L times the coefficient to vanish at each labeled specialization (the proof above uses no rationality of the labels), its norm also vanishes. In particular the norm of L E_16(0) is a **nonzero necessary rational-parameter equation**. Clearing denominators supplies a polynomial equation on that open. The normalization/gauge was fixed explicitly; neither individual selected differences nor their products are claimed to have projectively invariant numerical values.

This formulation replaces roughly 1.27 million complement partitions with 6420 rank-drop witnesses plus 16×3×3 selected register differences. It isolates possible additional hyperplanes in a single factor L and retains the simultaneous three-block condition. Both the L=0 branch and the smaller four-disjoint-card coefficient locus remain to be analyzed. No giant unlabelled polynomial need be expanded before studying them.
