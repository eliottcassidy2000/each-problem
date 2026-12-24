# S180 extension — two-hit clock rigidity, full-depth bank bound, and second-generation physical returns

Status: proved algebraic all-order bounds and exact scoped birth/edge edit census. General Chan–Pak, reusable branch grammar, and the actual 170807 +4 suffix remain open.

Source [S180 synthesis](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session180_170807_returns_20261104/synthesis/NOTE.md), [ports](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session180_170807_returns_20261104/ports/PROOF.md), [physical uniform prototype](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session180_170807_returns_20261104/phases/RESULT.md). The archive shows a finite bank of fixed suffixes cannot cover the full branching tree by counting O(log X) counts per suffix. The stronger results below use the intrinsic inequality F>=h and prove rigidity even for a SINGLE infinite branch.

## 1. The gap between adjacent clocks has a uniform multiplicative floor

For a marked suffix (B,w), let h=H(B), F=E_w(B,2), the number of ordered spanning two-path covers with first path ending at w, second possibly empty. Every Hamilton path splits uniquely after w, injecting into this cover set, hence F>=h>=1. In the zero-ready attachment to transitive prefix TT_s, s>=1, H_s=h+2^s F.

Since h<=H_s/3, H_(s+1)=2H_s−h >= (5/3) H_s. At depth n of the two digits d=2,4 from H0>=1, all 2^n distinct values lie between
    L_n=3^n(H0+1)−1,
    U_n=3^n(H0+2)−2.
The ratio U_n/L_n < 3/2 (for H0>=1, direct cross multiplication). Thus **each marked suffix evaluator pair (h,F) realizes AT MOST ONE depth-n value**, regardless of its chosen prefix length. Any bank representing the complete depth n must contain at least 2^n distinct evaluator pairs, strengthening the archived Omega(2^n/n) bound exactly. This is a count on evaluator pairs, not automorphism classes.

## 2. Two clock coincidences force genuine affine closure

Fix two feasible pairs h<=F and h'<=F', and a digit d in {2,4}. Suppose
    h'+F'2^t=3(h+F2^s)+d, s,t>=1
has TWO distinct solutions. As both sequences increase, write them (s,t) and (s+u,t+v) with u,v>=1. Subtraction yields
    R = F'2^t/(3F2^s) = (2^u−1)/(2^v−1).
Put C=3h+d−h'. At the first solution C=F'2^t−3F2^s.

If u>v, then R>2, hence C>3F2^s>=6F, impossible since C<=3F+3<=6F.
If u<v, then R<1/2, hence −C>F'2^t>=2F', impossible since −C=h'−3h−d<F'.
Thus u=v, R=1, C=0. This is equivalent to
    h'=3h+d,
    oddpart(F')=3 oddpart(F),
    t−s=v2(F)−v2(F').
Conversely these conditions generate every admissible synchronized pair by that shift. In particular before synchronization, **there is at most one exceptional clock pair per ordered suffix pair and digit**, not two. The proof operates on actual feasible evaluator pairs but does not require the arc relation to be invariant.

A homogeneous edge for digit d excludes the other digit completely for that ordered pair: normalized slopes have common odd factor divisible by3, while changing d changes the affine constant by ±2.

## 3. No finite fixed-suffix bank can sustain even one infinite word

Given k evaluator pairs, classify possible steps as homogeneous above or isolated. Each ordered pair and digit has at most one isolated step, so there are at most 2k² isolated steps. Since H strictly increases, a given isolated clock pair cannot be used twice in a path. On each homogeneous step v3(F')=v3(F)+1, so a homogeneous run uses at most k−1 edges. Therefore ANY branch word realized solely in a fixed bank has length at most
    2k²+(2k²+1)(k−1)=2k³+k−1.
For a constant digit bank replace 2k² with k². These bounds deliberately ignore additional ordering restrictions and need not be sharp. Combined with section1, full branching requires k>=2^n at depth n.

An independent height guard: if C!=0, min(v2(F')+t,v2(3F)+s)<=v2(C); otherwise their difference would be more divisible than C. For all bank pairs with h,F<=M, |C|<=4M+4, so at an isolated step either F'2^t<=M|C| or 3F2^s<=3M|C|. This implies source H <= M+M(4M+4); after this height only homogeneous edges remain. Thus a large-height single branch must continually bring in new genuine suffix species, not just extra phase labels.

Controls: all labelled strong suffixes through size6 (180 distinct evaluator pairs, matching source). Every clock 1..16 and both digits gives 1,418 ordered pair/isolated-digit coincidences, none with a second clock coincidence. This is illustrative; the subtraction proof is all-order.

## 4. Second generation of the actual small uniform prototype

Use outward-neighbor bit rows and initial port0 exactly as in source. The root in the full Z_s is not the suffix port; it is the new r with sole in-port the named suffix port.

Source (h,F)=(5,7), B=[8,1,3,6]. The supplied first children are
    C2=[56,33,51,54,2,16], (17,21)
    C4=[56,1,19,22,2,30], (19,21).

We now realize THREE of the four clock-uniform second-generation targets (all four would require (53,63),(55,63),(59,63),(61,63)):

* C2→+2: add two suffix vertices in chronological order; each birth cut15 (old vertices 0..3 beat the newcomer, others lose). Final rows [248,225,243,246,2,16,48,112], mark0, (53,63). Intermediate suffix (h,F_0)=(29,35), all stages strong. Every old edge and mark retained.
* C2→+4: reverse old pair{0,2}, making rows [60,33,50,54,2,16] (strong, h15), then birth with cut25. Final rows [124,33,50,118,66,16,38], mark3, (55,63). All old labels retained, but old incidence changes and the mark moves. In whole Z_s, apply the suffix reversal and birth, then switch root's sole in-port 0→3 by first adding incoming arc3→r and then removing 0→r. Each intermediate graph is strong (suffix strong, at least one in-port to root throughout). No native Hamilton-path complement guard is asserted: these are literal arc reversals and births, not a certified translation into the narrower native operation language.
* C4→+2: one birth cut57, rows [120,1,19,86,66,94,6], mark0, (59,63). Strong and retains all old edges and mark.

Therefore actual full counts at common prefix s are 53+63·2^s,55+63·2^s,59+63·2^s respectively, for every s>=1. Full zero-readiness E_root=H independently replayed at s=1,2,3 (nine literal full boards); at s1 counts179,181,185. Missing fourth target (61,63), no full two-digit closure claimed.

## 5. Exact next-branch menu and remaining target

For each C2 or C4 allow up to three births, every cut, any physical final mark; only final strongness required, not intermediate strongness. At every prefix prune only h>target max (inserting into each old Hamilton path maps it injectively to a new one by selecting a deterministic insertion position; delete newcomer recovers original). A birth with in-shore I and complement O has count
    H'=sum_{i in I} E_i(V)+sum_{j in O} S_j(V)+sum_{i in I,j in O} K(i,j),
    K(i,j)=sum over nonempty proper U⊂V of E_i(U) S_j(V\U).
This follows by splitting a Hamilton path at the new vertex. One matrix serves all cut queries. Compute E and S by subset endpoint DP. At h=target and strong, evaluate F_w=sum_{U≠empty} E_w(U) H(V\U). This is the actual named disjoint-slot calculation.

Counts per row: number of cuts examined / strong final boards with target +2,+4 H / marked hits +2,+4 (arbitrary mark) / fixed mark hits +2,+4.
    C2 1 birth: 64 / 2,0 / 0,0 / 0,0
    C2 2 birth: 3328 / 24,0 / 12,0 / 6,0
    C2 3 birth: 39936 / 0,0 / 0,0 / 0,0
    C4 1 birth: 64 / 2,0 / 1,0 / 1,0
    C4 2 birth: 2944 / 6,16 / 0,0 / 0,0
    C4 3 birth: 31232 / 0,0 / 0,0 / 0,0
Total 77,568 cut evaluations. Unpruned direct DP comparison through two births examined 16,512 raw named cuts across sources; agrees. For every target h hit fresh DP checks H before reading F. This proves no +4 purely by up to three births from either child, even with re-marking.

Allow exactly one old arc flip BEFORE up to two births, any final mark. For +4, C2 has 22 h hits with one birth, 5 marked (zero mark0); the displayed C2→+4 is one. Two births no h hit. C4 has 2 and104 h hits respectively, none with F63. With exactly two old flips before one/two births, C4 has16 and512 h hits respectively, all miss F63 (6720 and302464 cut evals). Additional one-birth scans from C4 at old flip counts3..6 (29,120 /87,360 /192192 /320320 cuts) also miss; and near-transitive feedback boards at orders7,8,9 within4,4,3 additional flips respectively (6196/20854/7176 boards) miss (61,63). These are scoped exhaustive grammars, not a prohibition on the target pair itself.

Next useful task: find (61,63) under other marked suffix architectures, followed by concrete guard compilation for changed-incidence returns. The exact two-hit rigidity now certifies that finding a second synchronized intersection cannot be a spurious exceptional coincidence.

Three archive roots: S180 squarefree endpoint transfer, S175 weighted recipe entropy (here exact 2^n pair lower bound), S171 fixed-port profile guard, S164 graded prime phase. Peer Shannon Opus S80's two-run positive-clock obstruction and Fermat S6111's named seam capacity distinguish a fixed scalar clock from actual physical continuation. The new C2→+4 branch demonstrates how a changed mark rescues an otherwise empty fixed-star menu; not a proof of unrestricted spectrum.
