# S328: complete bidirectional rooted seam memory in eight coordinates

Source: https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session328_fermat_gluing_and_phase_repair_20261114/FERMAT_CLOCK_MEMORY.md . The source closes all ordered right attachments with four Q2 coordinates. Now allow arbitrary interleaving of ordered left and right rooted attachments (all cross arcs oriented consistently, root unchanged).

## The exact interface
Fix z=2. Let C=A-v, B_i=Q_C(i). Let R^± be the signed subset sums of paths starting at v, and E^± the signed sums ending at v, with unselected vertices carrying Q(2), exactly as in S328. Two rooted tournaments give the same Q2 for every finite two-sided attachment word if and only if their eight coordinates
(Q_A(2), R^+,R^-, E^+,E^-, B_1,B_2,B_3)
agree. This includes common strong attachments; the detecting words below use only the Fermat triangle and the order-four near-transitive seam (j=1 and j=2, both powers of two).

For sufficiency, attach a fixed rooted D+v on the right of C+v. Write d_i=Q_D(i), and decorate its responses by D. At z=2 the source gives
Q_new=Q_A d_2 + B_2 Q_{D+v} - 2 B_2 d_2 + 2 sum_(eps=+,-) (R^eps-B_2)(E_D^eps-d_2);
R_new^eps=(R^eps-B_2)d_(2+eps)+B_2 R_D^eps;
B_i'=B_i d_i, i=1,2,3.
Here eps is numerically +1/-1. Add the dual formula
E_new^eps=E^eps d_2+(E_D^eps-d_2)B_(2+eps).
Indeed an ending path with a nonempty new D part may have an arbitrary optional old C part, and the intervening arcs all point from C to D. The signed subset convolution over old C is exactly Q_C(2+eps). When the D part is empty, the path ends via the old E response and every D vertex belongs to the leftover slots. All four recurrences are linear in the displayed eight coordinates for fixed attachment and are exact. For a left attachment, reverse all arcs and use the same formulas with R and E exchanged. This closes the two-sided state.

## Necessity: eight explicit scalar reads
Let R_j denote a right seam of length j, L_j the converse left seam. Test the empty word, R_1,R_2,L_1,L_2,R_1R_1,R_1L_1,R_1L_2, applying from left to right. Equality on the empty word gives Delta Q=0. The two right reads have differences 2(3^j Delta R^+ - Delta R^-), hence give Delta R^+=Delta R^-=0. The two left reads give Delta E^+=Delta E^-=0 by the converse. The double right read has difference -16 Delta B_2 by S328's second-seam law. Thus Delta B_2=0. After R_1, the ending formula gives Delta E_new^+=3 Delta B_3 and Delta E_new^-=-Delta B_1: the only nonempty path ending in v must end through the tail return y, with its earlier chain slots optional, so E_D^+-d_2=3, E_D^--d_2=-1. The two last reads give zero for two independent linear forms in these two differences. Hence Delta B_3=Delta B_1=0. This proves necessity and sufficiency, and the eight scalar observations are an invertible linear coordinate system over Q for the abstract state. It does not claim eight observations minimal over the nonlinear set of actual rooted tournaments.

## Literal asymmetric witness
Use the source's order-nine masks at root 8:
A=(24,417,307,486,394,273,439,293,1)
B=(36,273,314,259,361,394,303,351,1).
Independent subset path/slot convolution gives:
| | Q | R+ | R- | E+ | E- | B1 | B2 | B3 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| A | 13152 | 7270 | 3922 | 33520 | 568 | 263 | 4616 | 38871 |
| B | 13152 | 7270 | 3922 | 32555 | 607 | 287 | 4616 | 37791 |

They tie for every common right word, even though just one left triangle gives 252592 versus 246724, discrepancy 5868. Thus an exact budget-preserving right bit need not survive reversing the direction. A growing bilateral alphabet must seek equality of the eight-state interface, not merely the observed Q or right-state.

## Connections
- oracle:2026-06-01:S533c https://github.com/eliottcassidy2000/math/commit/e6f24757cd18f1040ca4fec861c9ae83816d721a
- codex:2026-06-26:S182 https://github.com/eliottcassidy2000/math/commit/15c8e893849d93e7fcd50a535ec0375e8bf4ec66
- opus:2026-07-16:S322 https://github.com/eliottcassidy2000/math/commit/6df2932276224742d033e2986f91d9d168128028
The mod-six multi-channel parity law distinguishes channels hidden by one aggregate; the LRC14 normal-fan carrier keeps both endpoint owners; the Verblunsky wall coordinates require a marked secondary register. Here those themes become an exact observation theorem. The peer's named seventh-trace overlap bank https://github.com/eliottcassidy2000/each-problem/commit/636f94f194aa790b8b113cbf02329a48f5b6670b also reads marked overlaps before collapsing them. Neither the exact target coverage conjecture of Chan–Pak nor any general Fermat-prime assertion follows.
