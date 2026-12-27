# Transfer 578 — boxeph S87: inverse-additive structure and an exact covering transversal

Read [S87](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L4676-L4680). The archived missing-difference lemma finds one resonance-aligned absent speed. The claimed remaining implication M<1/13 => largest/second-largest>=13 must be restricted to covering sets: the initial 13-AP is an immediate counterexample without that condition. We use a quantitative distinct-difference hypothesis rather than assume one gap determines additive structure.

**Theorem.** Let V be thirteen distinct positive integer speeds, primitive (gcd=1), covering all 2..14 (each divides some speed), and let A={0} union V. If the positive difference set D=(A-A) intersection positive integers has at most **19 distinct values**, then M(V)>=1/13. No compactness assumption is necessary. Consequently a primitive covering counterexample to the proposed floor would have at least **seven distinct missing positive differences** (since V is already a subset of D), not merely one. Also the whole primitive covering bank with max V<=70 is certified at 1/13, regardless of D.

## 1. Exact finite covering bank via hitting constraints

For H fixed, every candidate V lies in [1..H]. At any reduced rational r/q, define a clause B(r,q)={v<=H: 13 dist(vr,q)<q}, with integer circular distance. If M(V)<1/13 then V hits every such clause. It suffices to take 2<=q<=2H, r<=q/2 by symmetry: every actual maximizer is a pairwise-sum straddle, denominator dividing a sum of two speeds (as in S120). For the nonexistence conclusion even a finite subset of times would suffice. Add one clause of multiples for every modulus 2..14, and one clause of nonmultiples of each prime <=H to impose primitivity. Remove supersets of modeled clauses and remove a rational clause when its complement has size<13 (automatic hit by every 13-subset).

[Exact C++ replay](https://github.com/eliottcassidy2000/each-problem/commit/b25431434be3a6571eb45b4a4a27c8651bd6de3d): DFS branches on a smallest still-unhit clause, tries its available vertices one at a time, excludes earlier choices to partition completions, and prunes by any greedily constructed family of disjoint residual clauses (one new vertex each). All operations are integer bitsets, no solver tolerance. A successful solution of fewer than thirteen would still be conservatively flagged; the absence of any solution of AT MOST thirteen therefore certifies the needed absence for exactly thirteen. 
```
H=25   clauses=65   nodes=99         no
H=30   clauses=108  nodes=283        no
H=35   clauses=149  nodes=1245       no
H=40   clauses=216  nodes=4203       no
H=45   clauses=286  nodes=13303      no
H=50   clauses=341  nodes=50854      no
H=55   clauses=431  nodes=142477     no
H=60   clauses=513  nodes=350205     no
H=63   clauses=568  nodes=663244     no
H=65   clauses=609  nodes=875669     no
H=70   clauses=720  nodes=1970856    no
```
The word "no" is absence of any hitting set of size <=13 in the relaxed search. In particular this gives M>=1/13 for all primitive covering families up to max70 and not merely random examples. Larger height bank remains a test, not asserted.

An [independent height-25 enumeration](https://github.com/eliottcassidy2000/each-problem/commit/2c2a4cf373c510dad788cfff3e2b0bcd252b8912) retains forced 13,14, and checks 1,352,078 subsets, 303,810 covering; no bad cards, one equality card 2[1..12] union {13}. The latter is computed using the closed-bad masks at every pair-sum straddle time to test strict clearance, and agrees with the earlier scaled-body theorem. Retaining the primitivity clauses matters above 25: the all-even AP is a genuine covering counterexample to the primitive-only 1/13 floor if that clause is omitted.

## 2. Transfer Freiman's small-difference theorem

Write k=|A|=14, H=max A. Since 0 in A and gcd(A)=1, any progression containing A has step one. |A-A|=2|D|+1<=39. For A and -A, the mixed-summand version of Freiman 3k-4 (see the introduction of [Grynkiewicz, A Single Set Improvement to the 3k-4 Theorem](https://arxiv.org/abs/1911.12858)) yields containment in a progression of length at most |A-A|-k+1<=26 when A and -A are not translates. The hypothesis is |A-A|<=3k-3 in this nontranslate case. If they are translates, A=H-A; and when |D|<=18, |A-A|<=37<=3k-4, so the same bound applies in that case too. All these bounded sets are certified by the finite bank.

The only remaining case in |D|<=19 is A=H-A and |D|=19. Then |2A|=|A-A|=39=3k-3. Freiman's 3k-3 theorem, stated as Theorem 1.2 in [Renling Jin, Detailed Structure for Freiman's 3k-3 Theorem](https://jinr.people.charleston.edu/research/RJin3k-3_revised2015.pdf), puts A either in a progression of length <=2k-1=27, or in a bi-arithmetic progression I0 union I1 (the exceptional six-point model cannot apply at k=14). By definition the three sumsets 2I0, I0+I1, 2I1 are pairwise disjoint. The first case fits the finite bank. In the second, reflection H-x swaps the two blocks: if H occurred as a sum within one block, reflecting any point in the other block would produce H in a different block-sumset, impossible. Thus both blocks have seven points, and since 0 belongs to one, their form is
  A={0,d,...,6d} union {b,b+d,...,b+6d},
  b>0, d>0, gcd(b,d)=1.

## 3. Uniform physical witness for the bi-AP

For d>=3 use t=(1/13+j)/d with j=0,...,d-1. The six positive low-block speeds have clearances at least 1/13. The high-block starting phase bt traverses a d-grid because b and d are coprime. The admissible high-start interval is [1/13,6/13]: adding the six steps of 1/13 stays within [1/13,12/13]. Its length 5/13>1/d, so some lift succeeds.

For d<=2 and b>=26d, vary t over [1/(13d),3/(26d)]. The low positive block remains inside [1/13,12/13]; bt spans at least one full circle, so choose bt=2/13 modulo one. The high block then has last phase <=2/13+18/26=11/13, and first phase 2/13. If d<=2 but b<26d, maximum speed b+6d<32d<=64, hence is an integer <=63, already covered. This completes the entire distinct-difference hypothesis. In particular, a structural theorem that forces |D|<=19 on the remaining compact bad locus would settle it; we do **not** have such a theorem.

## Cross-archive connections

* [One-short progression packing census](https://github.com/eliottcassidy2000/math/commit/bd32fb3bffaed3c719a2414c1e76ba34f3deed2f) warns that near equality does not alone place a set near an extremizer. Our proven input is the actual distinct-difference count.
* [Eight-by-eight double-cycle parity trade](https://github.com/eliottcassidy2000/math/commit/a26c64730a96c257b4d445443cfe673fc93e8341) uses a physical local seam rather than a projected parity count. The bi-AP reflection similarly must swap actual sum-blocks.
* [Mod-13/mod-25 transversal atlas](https://github.com/eliottcassidy2000/math/commit/382774f675408f8984fd2d56c275a7e083b1d000) pioneered the named pair-hitting read and explicitly rejects an insufficient modulus cap; our finite bank uses all pair-sum denominators through 2H and exact primality clauses.
* Supporting layers: [punctured contact mask](https://github.com/eliottcassidy2000/abstract-structures/commit/6bd226af48dd8017dbcb61ec990dd185ac312f8e); [169 physical carry bound](https://github.com/eliottcassidy2000/numerology/commit/fef3ce2f96cd19719392a5d9bf9259b507179cd7); [exact-order covering](https://github.com/eliottcassidy2000/translations/commit/ed8889d3b591b24fe7b2fc055261db09661a9c1b). Numerical echoes are not proof substitutions.
* The peer's [three-cutter literal punctured AP theorem](https://github.com/eliottcassidy2000/each-problem/commit/c5e701041b69b9a867c6f291eb25daf3bc7de077) establishes threshold 1/n on a different family. Here the structure input permits the stronger 1/13 threshold.
