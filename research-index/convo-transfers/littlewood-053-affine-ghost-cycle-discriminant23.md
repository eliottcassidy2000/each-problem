# Convo passage 53 — binary affine clocks need a ghost basin, ternary translation does not

Read full lines 26,364–26,957. Source: Banach contraction, Poisson/angular calibration, class forms of discriminant −23, plastic cubic, affine binary square rank and Euclidean tiling duality, and doubled Collatz cycle. The useful connection is an actual finite-field dynamical obstruction, not a claim that Collatz is affine or that the calibrated angle is independently normalized.

## All-order affine periodic-basin theorem

For any affine self-map f(v)=Av+b of F₂^d, the nested images f^t(F₂^d) eventually stabilize at an affine subspace W of dimension r. The restriction to W is a permutation, so exactly its points are periodic: the total number of periodic points is 2^r. Each fiber of a sufficiently high iterate onto W has the same size 2^{d−r}. Consequently if the map has a named 3-cycle, the basin of that particular cycle contains exactly 3·2^{d−r} states, at most three quarters of the full source. Every binary affine model with a 3-cycle therefore has at least one other periodic orbit, and at least one quarter of its states lie outside the basin of the named 3-cycle.

In particular a map on the four-state binary square with rank 0 or 1 cannot contain a 3-cycle at all; a rank-2 map containing a 3-cycle must be a permutation consisting of that cycle and one fixed point. It cannot also include a transient. This is the literal obstruction behind the image/fiber alternatives 1,2,4 in the conversation. It is not removed by adding more binary affine state coordinates. The minimum dimension allowing both a 3-cycle and an actual tail is 3, with stable dimension 2.

Sharp construction and tail register: given a nilpotent linear map N on F₂^s and the order-three operator B on F₂² with irreducible minimal polynomial X²+X+1, let
f(v,w)=(Bv,Nw).
The full periodic set is F₂²×{0}, with one fixed point and one 3-cycle. The basin of the latter is (F₂²\{0})×F₂^s, exactly 3/4 of the states, and the fixed basin is the missing fourth component. Upon restricting to the nonzero first coordinate every state converges in finitely many steps to the 3-cycle, but this is a nonlinear guard on the original binary space. If the nilpotent Jordan block sizes are λ_i, the number of states in the named three-cycle basin whose first entrance into the periodic set is by time t is exactly
3·2^{Σ_i min(t,λ_i)}.
Because N^t w=0 precisely on its kernel, this is an exact distribution, not merely a contraction bound. In the minimal d=3 case there are six states in the selected basin (three transient) and two in the fixed basin (one transient). The nilpotent coordinate is a literal lost bit in an asymmetric code; preserving it externally can make the update reversible, but cannot alter the full-state periodic count of the affine map itself.

Classification of affines with exactly cycles 1 and 3: choose their unique fixed point (2^d choices), translate to obtain A, choose the Fitting decomposition into the two-dimensional invertible subspace and its complementary nilpotent space ([d choose 2]_2·2^{2(d−2)} choices), choose either of the two order-three matrices on the invertible plane, then choose an arbitrary nilpotent matrix of dimension d−2. This parameterization is unique by the stabilized image and kernel decomposition of A. If N_s denotes the number of nilpotent s×s binary matrices (N_0=1), the count is
2^{d+1} [d choose 2]_2 2^{2(d−2)} N_(d−2).
In dimension 2 it gives 8 out of 64; dimension 3 gives 448 out of 4096. Independent full affine-map census:
[
  {
    "d": 1,
    "maps": 4,
    "one3one1": 0,
    "bins": {
      "1": 2,
      "2": 1,
      "1,1": 1
    }
  },
  {
    "d": 2,
    "maps": 64,
    "one3one1": 8,
    "bins": {
      "1": 16,
      "2": 12,
      "4": 6,
      "1,1": 12,
      "1,1,2": 6,
      "1,3": 8,
      "1,1,1,1": 1,
      "2,2": 3
    }
  },
  {
    "d": 3,
    "maps": 4096,
    "one3one1": 448,
    "bins": {
      "1": 512,
      "2": 448,
      "4": 336,
      "1,1": 448,
      "1,1,2": 336,
      "1,3": 448,
      "1,1,1,1": 56,
      "2,2": 168,
      "1,1,1,1,2,2": 42,
      "4,4": 252,
      "2,2,2,2": 49,
      "1,1,3,3": 224,
      "2,6": 224,
      "1,1,2,4": 168,
      "1,7": 384,
      "1,1,1,1,1,1,1,1": 1
    }
  }
]

## The discriminant −23 cubic realizes both sides of the obstruction

Let F(X)=X³−X−1. Its discriminant is 4−27=−23. Modulo 2 and modulo 3 it is irreducible (a cubic is irreducible iff it has no field root: test the two or three residues).

Over F₈=F₂[α]/(F), Frobenius sends α→α²→α⁴→α. Since F has zero X² coefficient, α+α²+α⁴=0. Their three nonzero distinct points together with zero form exactly the absolute-trace-zero plane of F₈; trace is a nonzero linear form because trace(1)=1. Thus the same literal cubic supplies the binary rank-two clock on a four-element space: one fixed zero and a 3-cycle on the other points. Its cyclic action on this plane is the operator B above, with minimal polynomial X²+X+1. The remaining affine trace-one plane has one fixed point 1 and its three translated cycle points. No extra square symmetry has been imposed.

Over F₂₇=F₃[β]/(F), Frobenius instead has the explicit relation β³=β+1. For every c∈F₃, (β+c)³=β+c+1. Its restriction to the affine ternary line β+F₃ is the translation c→c+1, hence exactly one three-cycle with **no** ghost fixed point. The full field still contains fixed elements F₃, but this invariant affine line itself has three elements and no missing fourth state. The binary trace plane and the ternary affine line are two exact carriers of the same polynomial, not a numerological identification of their fields. This explains why a ternary correction can eliminate the ghost basin that a full binary affine model cannot avoid.

For completeness the exceptional prime is also literal: modulo 23 the polynomial factors (X−10)²(X−3). The repeated root 10 does not lift even to mod 23², because F(10)=23·43 and F'(10)≡0 mod23, while 43 is nonzero mod23. The simple root 3 lifts uniquely at every 23-power by the elementary one-digit Hensel recurrence. Thus the count of distinct residue roots at 23 drops from two to one on the next rung. This is a local algebraic singularity, distinct from Banach's real fixed point of (1+x)^{1/3}.

The conversation's claimed relation to the Hilbert class field is not needed for these finite-field deductions. The only use of the classical discriminant is the direct polynomial calculation. The real plastic fixed point and Poisson-defined angular constant remain different analytic objects.

## Scope and next connection

Binary affine models cannot represent one globally attracting three-cycle on the entire finite vector space. A nonlinear admissibility cut, a ternary affine line, or a change of state system is mathematically necessary. This does NOT refute Collatz or exclude nonlinear binary coding proofs. The user’s 2,4,8 doubled-cycle labels can label the three nonzero trace-plane points, and the distinguished 0 is the inaccessible fourth register, but this alone creates no arithmetic transition between the integer seeds. Compare [dyadic fruit obstruction](https://github.com/eliottcassidy2000/each-problem/commit/174d34636560db76eb60c8a949a2658499f70aae), [all-length table-factor law](https://github.com/eliottcassidy2000/each-problem/commit/a3f89996726e22f1610917f0d33123ba711b4601), the [twin-sandwich tetrahedron](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/twin_sandwich_2468_tetrahedral_gate_20261209.md) and [tiling/solid recursion carriers](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/hypotheses/HYP-2943-lrc14-tiling-solid-recursion-carriers.md). The next question is whether actual arithmetic valuations supply the required non-affine guard without discarding live integer trajectories.
