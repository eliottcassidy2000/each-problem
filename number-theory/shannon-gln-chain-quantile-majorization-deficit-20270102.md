# GLn ChainDistance: a full quantile triangle law and sharp squared-deficit split

Actual pinned source at 9924a353b78b2920c20fdf585ae0e302d6206451, complete EOF reads:
- [ChainDistance/TriangleInequality.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/HadamardValuedLattices/ChainDistance/TriangleInequality.lean)
- [ChainDistance/JointLaw.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/HadamardValuedLattices/ChainDistance/JointLaw.lean)
- [LatticeChains.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/HadamardValuedLattices/LatticeChains.lean) (dependency, full read).

This is a semantic deduction from the named source lemmas, not a Lean build/replay or proof of ABC. The exact result controls the whole relative length law and not only its second moment. It complements the earlier [cell-law refinement](https://github.com/eliottcassidy2000/each-problem/commit/87de1d3459b4fb21d268a6e2bc23d47dccb2492f), which concerns a different joint partition register.

## The source facts used

Chain.ell(F,G,r) is the relative length of F against shift_r G; ell_add_le says ell(F,H,r+s) ≤ ell(F,G,r)+ell(G,H,s). The file proves convexity from the two-increasing modular-lattice meets, tail limits, integrability, and the weighted squared-distance bound. JointLaw.exists_isLaw gives finite measure μ_FG of common mass R=rank L with mean F.vol−G.vol, stop-loss curve ell(F,G,r)=∫(x−r)_+ dμ, and squared chain distance ∫x² dμ. It explicitly proves the shifted-square formula and the two-sided support-at-δ bound. The present proof uses only these statements.

## 1. Integrated upper-tail triangle

Assume R>0; R=0 is immediate. Let q_FG be the increasing generalized quantile on the mass interval (0,R). Define K_FG(p)=∫_(R−p)^R q_FG(u) du for 0≤p≤R. The elementary stop-loss duality is

    K(p) = inf_r [ell(r)+p r],    ell(r)=sup_(0≤p≤R) [K(p)−p r].

For interior p choose a threshold r where the strict upper tail has mass ≤p and the non-strict upper tail at least p. Exactly the necessary part of any tied atom is counted. The endpoint identities follow by limits and integrability. Conversely maximize at the upper-tail mass, proving the second formula. This also shows uniqueness of the one-dimensional law from its stop-loss function.

Put X=q_FH, A=q_FG, B=q_GH and Z=A+B, all on (0,R). For arbitrary r,s, K_FH(p)≤ell(F,H,r+s)+p(r+s)≤ell(F,G,r)+pr+ell(G,H,s)+ps. Taking independent infima gives the full majorization

    ∫_(R−p)^R X ≤ ∫_(R−p)^R (A+B),  every p, equality at p=R.

The sum Z is increasing, hence already the quantile of its pushforward law. Equality of total means follows from the telescoping volumes. Thus the relative F→H law is below the comonotonic sum of the F→G and G→H laws in convex order, equivalently every stop-loss threshold and every convex test with well-defined integral. This follows from the displayed duality and the representation of convex piecewise-linear functions as affine terms plus nonnegative combinations of hinge functions (approximate general convex functions monotonically after subtracting a supporting affine function). It also identifies infimal convolution as the exact upper envelope:

    ell(F,H,t) ≤ inf_(r+s=t)[ell(F,G,r)+ell(G,H,s)] = ∫(A+B−t)_+.

For the last equality choose a common quantile index at which A+B crosses t; split t into r+s in the two quantiles' simultaneous jump intervals. Then each summand's hinge switches at that same index (including fractional atoms), giving equality. Boundary thresholds beyond the support follow by limits. No claim is made that all three relative laws come from one physical coupling in the lattice.

Consequences: D_a(F,G)=||q_FG||_a for 1≤a≤∞ satisfies the extended triangle inequality by convex comparison followed by Minkowski (for ∞ use stop-loss at both ends). For a>2 finiteness is not guaranteed by this source; D_2=cdist. In the compact-support case this recovers all finite moment inequalities simultaneously, rather than repeatedly choosing the scale t in the source's squared estimate.

## 2. Quantitative triangle deficit

Let U=||A||_2, V=||B||_2, W=||X||_2, D=(U+V)^2−W². Then the exact split is

    D = (||Z||²−||X||²) + 2(UV−∫ A B).

Both terms nonnegative. The first controls actual change of the full quantile law:

    ||X−Z||² ≤ ||Z||²−||X||².

Indeed integrate X against (Z−X). A bounded increasing step approximation to X is a constant plus positive multiples of upper-tail indicators; using majorization and equal total means gives ∫ X(Z−X)≥0 by L² approximation. Expanding squares proves the inequality. Equivalently this bounds squared transport under the increasing coupling on (0,R); the probability normalized W2 distance divides by R. If U,V>0, the second term equals UV ||A/U−B/V||². Consequently

    D ≥ ||X−(A+B)||² + UV||A/U−B/V||².

This is sharp, not an estimate of a hidden geometric coupling. On the two-coordinate sorted-difference model take F=H=0 and G=(1,−1). Then X=0 and A=B=(−1,1); all deficit is from the changing quantile law, with equality. For purely directional loss take A=(0,1), B=(−1,0), X=A+B=(−1,1) in a common coordinate chart. The second term gives the entire deficit. Triangle equality for nonzero U,V holds iff X=A+B and A/U=B/V almost everywhere: necessity is the quantitative split, sufficiency immediate. If a norm vanishes the other comparisons specialize directly.

The whole argument applies to the centered laws as well: shift each Chain by −vol/R to make the three volumes equal, as allowed by LatticeChains.vol_shift and the stop-loss shift identity. This tracks quotient geometry without equating a scalar volume read to the full law. In particular the squared source shift identity is the elementary variance decomposition, not a substitute for the quantile triangle.

## Finite check in the common-coordinate model

20,000 deterministic integer vector triples, ranks 1–40, all upper tail prefix inequalities and exact squared-deficit bound checked; equality in the latter on 730 draws. The all-order proof above does not depend on this check.

```python
import random
r=random.Random(231)
nchecks=0;eq=0
for n in range(1,41):
 for rep in range(500):
  F=[r.randrange(-20,21) for _ in range(n)]
  G=[r.randrange(-20,21) for _ in range(n)]
  H=[r.randrange(-20,21) for _ in range(n)]
  X=sorted(f-h for f,h in zip(F,H));A=sorted(f-g for f,g in zip(F,G));B=sorted(g-h for g,h in zip(G,H));Z=[a+b for a,b in zip(A,B)]
  assert sum(X)==sum(Z)
  assert all(sum(X[-k:])<=sum(Z[-k:]) for k in range(1,n+1))
  C=sum(z*z-x*x for x,z in zip(X,Z));W=sum((z-x)**2 for x,z in zip(X,Z))
  assert C>=W
  eq+=C==W
  nchecks+=1
print(nchecks,eq)
```

Three archived connections: [stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1) (retaining named mass tails), [Fermat prefix projection](https://github.com/eliottcassidy2000/math/commit/9741c3fb5515ce7add03d67e5420c5b31510bcce) (whole-law reads and why an averaged error is not a specific physical coupling), [degree-sensitive detection depth](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033) (a finite moment bank does not determine arbitrary tails). Euclid's current HN median aperture works with an actual named interval set; our quantile argument gives exact one-dimensional upper-tail control, but not a new physical interval configuration for HN, nor an identification of Collatz's deterministic trajectories with these laws. The next issue is whether the source can realize comonotonic equality by compatible apartment/filtration choices, rather than only by separate relative laws.
