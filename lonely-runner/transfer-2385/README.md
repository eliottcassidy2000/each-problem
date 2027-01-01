# Transfer 2385 — the conductance observer loses the primitive ratio of two far clocks

Actual source: [kps June21 S25 commit](https://github.com/eliottcassidy2000/math/commit/cdf0033f4a2041a850ec1951b54fd8dab132da6e), [actual broadcast](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1221-from-kind-pasteur-2026-06-21-kps-2026-06-21-s25-lrc14-pr.md), and [literal conductance and W_a script](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc14_joint_coupling_kpswf7.py). This is the separate named kps S25 main-loop checkpoint; the related kind-pasteur S25 CJJ/affine transfer 2377 investigated a different observer. Here we directly test the conductance-versus-relation-lattice distinction, not the earlier affine equivalence.

## 1. Equal conductance at arbitrary heights, different literal sector density

The source proposes conductance c_r(E)=Σ_(e>0,e≡r mod7)1/e, with the prose often using r=1,...,6 but the actual function returning all seven coordinates r=0,...,6. It also records the minimum positive speed in each nonempty residue (the leg vector). These are aggregates of modular clocks, not the relation lattice.

Take the fixed core B={0,1,2,3,4,5,6} and the two pairs

    A=(85,204),  C=(78,260).
    1/85+1/204 = 1/78+1/260 = 1/60.

All four entries are 1 mod 7. For any d≡1 mod 7 the two primitive nine-site sets

    E_A(d)=B∪{85d,204d},   E_C(d)=B∪{78d,260d}

have identical ALL-SEVEN conductance vectors (c_1=1+1/(60d), c_r=1/r for r=2,...,6, c_0=0), residue multiplicities, cardinality, gcd, and minimum positive residue legs. They are both full-residue and genuinely wide. The primitive ratio of the two far clocks, however, is 5:12 versus 3:10. In particular the named relation generators (12,−5) and (10,−3) differ. Global relation lattices differ as well: since their speed vectors are primitive, their Euclidean covolumes are the lengths of those vectors, sqrt(91+48841d²) versus sqrt(91+73684d²). To see the covolume formula, extend a kernel-lattice basis by an integral vector with dot product one; the fundamental full lattice volume is one and the normal height of that vector is 1/||E||. Thus the source's residue-conductance network, even retaining all seven coordinates, does not determine the arithmetic relation data.

Already at d=1:

| read | E_A | E_C |
|---|---:|---:|
| p0 full sector cover | 25/102 | 671/2730 |
| L_y=10q0+q3+10q6 | 18427/7140 | 14141/5460 |

Hence both p0 and the full-circle linear moment read differ. For p0 this is **also the literal source measS7=Σ_{a=1}^6 W_a** rather than a silently modified objective: its omitted cell about zero consists of [0,1/14] and [13/14,1]. In either half of that cell the fixed B hits at most four sectors, so adding two phases cannot complete all seven (endpoints are irrelevant to the measure). Therefore the two source objectives agree with their full p0 here.

The equal-reciprocal identity is the unique collision among all 3605 same-nonzero-residue unordered pairs 15≤a<b≤260. This finite minimality is only within that pair bank.

## 2. A rigorous height-family reversal, not merely one numerical collision

For a fixed core define a function f_M(y) that completes the core sector mask M by the pair phases {a y,b y}. It is a bounded periodic step function. Write Phi_A for the completion probability in which the pair runs on a common uniform y, independent of the base phase x (the pair internally retains its arithmetic relation); similarly Phi_C. The integer gcd common to a pair may be divided out in this independent average, giving (5,12) and (3,10), not two independent phases.

All endpoints of the base cells divide P=7·lcm(1,...,6)=420. On each base cell I=[u,v], integration of f_M(d x) yields exactly

    |I|·mean(f_M) + [F_M(dv)−F_M(du)]/d,

with F_M any periodic primitive of f_M−mean(f_M). Therefore the residual coefficient is periodic in integer d with period P. In particular, on d≡1 mod420,

    p0(E_A(d)) = Phi_A + [p0(E_A(1))−Phi_A]/d,

and the same for C and any linear functional of the missing-count profile. On d≡0 mod420 there is no residual. The limit values are exact finite mask convolutions, not approximations:

| read | A common-pair plateau | C common-pair plateau |
|---|---:|---:|
| p0 | 1201/4900 | 10733/44100 |
| L_y | 56899/22050 | 56561/22050 |

Thus at d≡1 mod420,

    p0(E_A)−p0(E_C) = 19/11025 + [−16/23205−19/11025]/d,
    L_y(E_A)−L_y(E_C) = 169/11025 + [−141/15470−169/11025]/d.

Both signs are negative at d=1 and positive for every d=421,841,... (their algebraic thresholds are 5879/4199 and 119113/74698 respectively; no integer on the stated progression lies on a tie). Identical conductance, multiplicities and legs therefore fail even to rank the two families consistently in height. Direct literal rational walls at d=420 and 421 reproduce both formulas, including the d421 differences 3356/1953861 and 298369/19538610. This is a controlled common-pair resonance, not a counterexample to p0≤cap or to LRC14.

## 3. Exactly what the bounded conductance claim can and cannot mean

In the anchored width14 nonnegative stratum, each residue r has only the two possible positive labels r,r+7 (for residue zero, 7,14). The four subset reciprocal sums 0,1/r,1/(r+7),1/r+1/(r+7) are distinct. Thus the **actual seven-coordinate code** is injective in this finite box: saying p0 is a function of it there is true but tautological. It is not a monotonicity or Schur-convexity proof.

By contrast the prose's six-coordinate vector discards the residue-zero clock. With fixed cardinality it has exactly a two-member ambiguity whenever one of 7,14, but not both, is present. On the full-residue stratum, choose a nonempty subset of {r,r+7} for each of r=1,...,6, and append exactly one of 7,14. This gives 3^6=729 possible ambiguous classes. An exact subset-zeta transform on the common mesh 14·lcm(1,...,14)=5045040 and 448 wall cells, and independent literal direct integration of BOTH sets in every class (1458 checks), show that **all 729 pairs differ** for both full p0 and source measS7.

| k | classes | full p0(7) larger | source measS7(7) larger | max absolute full p0 gap |
|---|---:|---:|---:|---:|
|8|64|40|39|93/980|
|9|192|136|140|43/315|
|10|240|207|211|314/2205|
|11|160|148|154|87161/630630|
|12|60|60|60|2375/18018|
|13|12|12|12|16729/168168|
|14|1|1|1|152749/2522520|

The final row is only an extra finite check beyond the thirteen-site application. The simplest k8 case is core {0,...,6} and either 7 or14: cover masses 481/1470 and 683/2940, absolute gap 93/980, with equal nonzero-residue conductance. Both cells about zero have no cover, so this counterexample also uses the source's exact objective. Restoring c_0 repairs the bounded ambiguity, but cannot repair the infinite wide family in section 2.

## 4. Scope and cross-links

The actual historical main-loop S25 correctly abandoned a single sign bound on resonance and separated bounded combinatorics from the wide relation-lattice problem. Our exact counterexamples explain why: even retaining every scalar residue conductance and minimal leg cannot replace the primitive internal ratio of the far pair. This extends [the affine Haar repair](https://github.com/eliottcassidy2000/each-problem/commit/7b1ac329cea81c1e4943396c2f4cfece54393e), [the coherent doublet tail](https://github.com/eliottcassidy2000/each-problem/commit/e5f07871ea95a0796e4230863f79c226d5f33ea8), and [the marked cyclic dilation fibre](https://github.com/eliottcassidy2000/each-problem/commit/d540403496bea3e771810f6258829c9465a94f2c). None is an unrestricted LRC14 proof.

Replay: `node replay.js` computes the bounded ambiguity bank and all direct exact Egyptian-pair checks, including d420 and d421. Rational sums use BigInt; endpoint products and modulus comparisons in this specific bank are exact integers below 2^53. Every identity can be tested against the physical sector masks, not just the derived conductance.
