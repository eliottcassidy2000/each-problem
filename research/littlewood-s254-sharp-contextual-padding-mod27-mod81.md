# S254: curvature moves one prime-power level later under the exact contextual observer

Pass 160/5413, 2026-12-24. Sources: [S254 zero-count-cost reset](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session254_four_frontiers_20261111/chan_pak/PROOF.md), [S254 mod81 continuation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session254_four_frontiers_20261111/chan_pak/NEXT81.md), [S253 exact contextual factorial receiver](https://github.com/eliottcassidy2000/each-problem/commit/04ae64b50fa8bc008a5d89f97c9266442af1a6f0).

S254 correctly retains curvature modulo27 in the **full path-colour integer-function jet**. But actual substitution into a tournament and observation only of its Hamilton count loses another factorial. The optimum operation-sensitive receiver from the previous pass gives a stronger theorem: curvature can be erased modulo27 for EVERY physical context, without an arc flip, for every 3-unit source. It first reappears modulo81, there as three states rather than the nine-valued full-jet coordinate. This is not a correction to the full-jet statement.

## 1. Sharp read budgets and Taylor identities

Let Q(t) be the tournament path-colour polynomial, H=Q(1), y=Q(2), z=Q(4), epsilon=(-1)^order. We use Q(0)=0, Q(-t)=epsilon Q(t), and F_k=Delta^k Q(0). The minimal receiver from S253 is ((k-1)! F_k mod m). At modulus27 it is exactly equivalent to knowing F_1,F_2,F_3 mod27 and F_4,F_5 mod9. At modulus81 it is exactly equivalent to knowing F_1,F_2,F_3 mod81 and F_4,F_5,F_6 mod27. This follows from the valuations of k! and (k-1)!, with every further coordinate identically zero. By triangular Newton inversion, these budgets are also exactly equivalent to Q(1..3) at the larger modulus and Q(4..5 or 6) at the smaller one. The constant coordinate Q(0)=0 is fixed.

Ordinally append r universal sinks. Then Q_r(t)=t^r Q(t), H unchanged. The new epsilon is epsilon*(-1)^r, y_r=2^r y, z_r=4^r z. Since Q(t) is divisible by t in Z[t], Q_r(3u)=0 mod 3^a whenever r>=a-1. This is a physical induced extension preserving all old arcs and vertices, but not strongness.

For any integer polynomial with the stated parity, Taylor expansion on 1+3u gives, modulo9,

    Q(4)=2H-epsilon*y; Q(5)=epsilon*Q(4).

The first identity uses Q(-2)=epsilon*y and the linear Taylor term; the second uses 5=-4 mod9. Modulo27 the quadratic Taylor term gives

    Q(5)=epsilon*(3 epsilon*y-3H+z).

Indeed in u=(t-1)/3, the value at u=-2 is 3 times the value at -1 minus 3 times the value at 0 plus the value at 1. These identities apply to all padded polynomials.

## 2. Modulo27: curvature is not a contextual obstruction

Suppose 3 does not divide H. Then y is a unit too, since y=epsilon H mod3. For chosen final sign s=+/-1, select the unique r in 2..19 with

    2^r y = s H (mod27).

The order of 2 mod27 is18. Reduction mod3 proves the selected r automatically gives final parity s. The stabilized evaluations at1,...,5 are

    H, sH, 0, H, sH

where the first three entries are read modulo27 and the last two modulo9. Thus **any two 3-unit sources with the same H modulo27 can be padded to become indistinguishable modulo27 in every finite iterated substitution context**, for either chosen parity, with at most19 fresh vertices each and no change to their exact original H.

The archived explicit equal-H37 sources A and A* have y=376 and352 and unequal full-jet curvatures. For final even order, the new padding lengths are14 and6 respectively (odd order:5 and15). These sources have identical contextual states modulo27 after these paddings, contrary to the inference that different full-jet curvature must force different physical Hamilton responses after every padding. Their full jets still differ, as the source proves. The normalization is specifically chosen for the smaller actual observer, rather than zeroing D. The exact two-ear counts remain H+2^r y and need not be equal over Z.

## 3. Modulo81: three genuine contextual curvature classes

Let 3 not divide H and define the padding invariant

    C = H*z/y^2 mod27.

The denominator is a unit. Multiplying Q by t^r leaves C unchanged exactly. The modulo9 Taylor identity gives

    y=epsilon*(H-3D) mod9, z=H+3D mod9,
    C=1 mod9.

Hence C is one of 1,10,19 modulo27. All three occur: singleton (H,y,z)=(1,2,4) gives1; the 4-vertex mask4 (lexicographic forward-arc bits) (5,32,320) gives10; the 5-vertex mask12 (11,100,1544) gives19. The old A and A* have C=19 and1.

For chosen s take the unique r in 3..56 satisfying 2^r y=sH mod81. Again parity is automatically correct, using order54. The stabilized evaluations at1,...,6 in the sharp read budget are

    H, sH, 0, H*C, s*H*C, 0.

The Q(5) identity follows from Q(2)=sH, and Q(3),Q(6) vanish by the stabilization. Consequently the normalized state is determined exactly by H mod81, s and C mod27. Conversely H, Q(2) mod81 and Q(4) mod27 can be recovered from the weighted jet, so C is necessary even if the sources were equated with arbitrary padding lengths. In particular different C cannot be repaired by sinks alone at this level. Parity also follows from y mod3 and H. The actual contextual receiver has three curvature classes, not the full-jet nine-valued coordinate. The H37 arc surgery from S254 remains useful here: it changes C from19 to1 with exactly zero Hamilton-count cost and zero vertex cost. We do not assert it implements arbitrary marked-source replacement.

The same argument shows uniqueness/minimality of the chosen r within the stabilized parity-prescribed Q(2)=sH reset class, not global minimum among all possible graph operations.

## 4. Nonunit H: complete arbitrary-padding orbit test modulo27

No division by H is used in this section; it applies also to H=0 mod27. Put v=min(3,v_3(y)), with v=3 if y=0 mod27. With r>=2 the state consists exactly of

    H mod27, Y=2^r y mod27, z9=2H-sY mod9, w9=s*z9 mod9

and Q(3)=0 at full precision. Here s is the padded parity. For fixed H,Y, opposite parities give the same pair z9,w9 if and only if both H and Y vanish modulo9: equality of z9 gives 2Y=0 mod9, then equality of w9 gives 4H=0 mod9. Thus parity is either recoverable or wholly invisible, with a precise gate.

Two arbitrary sources can be made contextually equal modulo27 by some sink paddings if and only if:
- their H agree modulo27;
- their truncated v agree;
- if v<3 and at least one of H,y is nonzero mod9, their signed leading residue chi=epsilon*(y/3^v) mod3 agrees.

Necessity: these data are invariant under ordinal padding (chi includes the sign flip). If equality happens before stabilization, append two common sinks, a lawful supercontext, to obtain stable equality and then read the displayed coordinates. Sufficiency: when v<3, 2 generates every unit modulo 3^(3-v), so choose paddings >=2 making Y the same. In the parity-visible case the signed leading residue is exactly the condition for the resulting parities to agree. When parity is invisible no such condition is needed. If v=3, Y=0 always, and the parity can be independently chosen if needed. This classifies padding orbits at modulus27 on actual tournaments, not simply on units.

A concrete same-count nonunit obstruction occurs already on five vertices: masks40 and76 have H15 but y108 and120 respectively. Their v are3 and1, hence no sink paddings can make them contextually equal mod27; the physical two-ear detects the different 3-adic y. This is independent of the unit curvature and distinguishes a real residue-height obstruction from the full-jet curvature that disappears at27. It provides a ready diagnostic for the H141 source when its Q(2) is available.

## 5. Exact controls and structural transfer

Using the subset path and ordered cover DP in S253, every labelled tournament on 1..5 vertices gives 1,099 profiles: 657 unit and442 nonunit. For each unit, both chosen parities at27 and81 were normalized and every weighted coordinate checked against the displayed formulas (2,628 checks). For each nonunit, all r=2..19 were checked against the stable budget (7,956 checks). Total10,584 exact checks. Modulo evaluation uses Q(t)=sum F_k binom(t,k), integer modular powers, and Newton differences. The three invariant classes and H15 counterexample are literal. No extrapolation from finite boards is used in the proofs.

The bridge unites (i) THM-3166 falling-factorial Newton evaluation, (ii) S253 free excursion factorial (operation-sensitive compression), (iii) S254 exact logarithmic curvature and legal H37 surgery. Riemann S173's marked erasure decoder is a different exact observation question: if named vertices are erased the redundant carrier matters; here the observational factorial deliberately discards full-jet information, but proves that no extra physical context can restore it. The unit padding surgery costs real vertices and increases downstream integer counts; neither the equivalence nor the finite nonunit classification establishes Chan–Pak. The next task is all-depth contextual normalization and marked-port preservation.
