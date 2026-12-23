# Globally matched ordinal tiles with a boundary-born unit (S6026)

[Archive source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/signed_ordinal_unit_centers_20261117/README.md) assumes all four named endpoint sums match separately inside each tile. The new construction relaxes this requirement inside a middle tile, repairs it by surrounding ordinal blocks, and produces a literal permanent unit whose **nonport Hamilton count grows**, not merely its switch center.

## Two combined menus suffice after padding

Use nonempty ordinal blocks P→B→Q; every interblock arc points forward. On P and Q, choose common masks Z_P,Z_Q for both ports. On B choose masks X,Y, possibly unequal in the four separate endpoint reads. Let S_B,E_B be its Hamilton start/end vectors, U_B,T_B respectively the end-first/start-second vectors for ordered two-nonempty-path covers; let M_B(u,v) count these covers with those two marked endpoints. Write Δ=X−Y, and set h_i=H(i), R_i=P_i(2) for optional two-slot covers.

The globally padded masks are endpoint matched **iff**
Δ·(S_B+T_B)=Δ·(E_B+U_B)=0.
Indeed the whole start and end vectors are supported on P,Q where masks agree. A two-path cover whose first path ends inside B has count vector R_P h_Q(U_B+E_B), because P splits into optional two slots and all Q follows the second slot; the second slot is nonempty anyway. Similarly the whole start-second vector on B is h_P R_Q(T_B+S_B). Exterior masks agree, and both multipliers positive. This proves the iff without assuming equal local starts or ends.

Let e=Z_P·E_P and f=Z_Q·S_Q. The global half-gap satisfies the exact boundary formula
[
2s=h_P h_Q X^t(M_B-M_B^t)Y-h_Q e\,Δ·S_B+h_P f\,Δ·E_B.
]
For proof, expand the global skew two-cover matrix by block pairs. The B–B block equals h_P h_Q M_B. For the P–B block of its skew part, the direct term (end first in P, start second in B) is h_Q E_P S_B^t, because P is entirely first and Q entirely second; the reverse term is h_Q(T_P+S_P)(U_B+E_B)^t. Contract with the shared mask and the difference Y−X. The reverse term vanishes by the combined end match. This leaves −h_Q e Δ·S_B. Similarly B–Q contributes h_P f Δ·E_B, using the combined start match. All other terms cancel because both masks agree on the exterior. Now apply the archive's endpoint-matched formula to the whole padded graph, which is one valid matched tile. No assumption that the middle tile was separately endpoint matched is used.

## Literal boundary-born unit and unbounded nonport H

Take B with outgoing masks (42,116,81,6,73,28,41), X=5,Y=10. Literal subset enumeration gives H_B=159 and the separate four reads (S,E,U,T) as follows:

- X: (46,46,428,428)
- Y: (44,44,430,430).

Thus both combined sums match (474,474), but the two original masks fail all four individual matches. Δ·S_B=Δ·E_B=2, and X^t(M_B−M_B^t)Y=0. The bare middle has no skew response. Padding gives s=h_P f−h_Q e.

With singleton P,Q, set shared prefix contact 0 or1 and suffix contact 0 or1. The actual minus/plus counts:
- (0,0): 5897,5897;
- (0,1): 36167,36169;
- (1,0): 2057,2055;
- (1,1): 11193,11193.
All four pairs satisfy the **global** four endpoint equalities. This is a literal boundary-induced sign, not an already charged tile shifted in height.

Now vary P=C3[TT_n,b,c], n≥1, where TT_n→b→c→TT_n. The source cyclic gluing formula gives h_P=1+2^n. Exactly one Hamilton path ends at c: it must end b,c with all TT_n before b, in its unique increasing order. Set Z_P={c}. Thus e=1 independently of n. Let Q be a singleton with shared contact zero, so f=0,h_Q=1. Then s=−1 for every n, whereas the nonport graph has H=159(1+2^n), unbounded.

Moreover every n≥1 has explicit minus/plus counts
[
H_+(n)=4320·4^n+8148·3^n-80·2^n-459,\qquad H_-(n)=H_+(n)+2.
]
To justify all-order extrapolation, regard TT_n as a uniform transitive module. A Hamilton path can enter it initially or from c or either port, so it has at most four nonempty runs there. The remaining graph is fixed; for a compressed trace with j nonempty ordered runs, assigning the n distinct spine names to the runs gives j! S(n,j) choices and each run then has a unique internal order. Thus H_+ lies in the span of 1,2^n,3^n,4^n for n≥1. The literal subset-DP values at n=1,2,3,4 are 41105,141673,495377,1764169, uniquely determining the displayed coefficients. The independent fifth value is 6400625. The minus values are precisely two larger, independently verified at all five n. The construction has n+12 vertices: growing internal strong block, fixed middle, singleton, and two ports.

## Further directions

The three historical roots are the signed Bézout owner transport THM-829, the Pell central sign THM-3742, and the signed Collatz sibling ladder. The boundary formula supplies a physical correction term h_P f−h_Q e, distinct from a pre-existing intrinsic tile charge. The peer [Hadamard S5939 wild overlap](https://github.com/eliottcassidy2000/each-problem/commit/e2f02dcd4d6f0040b38c000f5d6a8b309b4e52b6) similarly retains a digit that a projected residue-1 read loses, and [Hardy S264 fixed inventory lattice](https://github.com/eliottcassidy2000/each-problem/commit/8ec62c4716d1518136f667bf73e176483961c119) motivates keeping actual boundary marks rather than scalar agreement.

This family is sparse and does not solve all absolute centers or the archive's particular line 3s−h=1; it establishes a new physical unit mechanism in a growing nonport graph. A concrete next question is to arrange the two boundary endpoint counts e,f so that their signed determinant remains one while independently steering the absolute center.
