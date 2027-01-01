# Transfer 2324 — the AP cube-root limit is one-dimensional, and a finite mode can be injective yet ill-conditioned

## Source and question

Read [codex June20 S52, HYP-2681/T920](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L53445-L53468), including its finite signed packet/Eisenstein script. Write the seven nonempty residuals of a marked triple A,B,C (singletons), D,E,F (pairs in cyclic order uv,vw,wu), and G (triple). Source actual residual R=A+B+C+D+E+F+G, pair-tax shadow X=A+B+C−D−E−F+G. It reads Sω=A+ω B+ω² C, Pω=D+ω E+ω²F, imbalance Iω=Sω−Pω.

The new result analyzes the affine shared-clock limit of consecutive outsider triples, proves an exact signed mode reconstruction there, and supplies a complete finite-core sign/spacing census. The finite M15 lattice already distinguishes ranks; the limits give a stronger permanent distinction.

## 1. The exact kernel before restricting the geometry

For arbitrary seven real packets the map to (R,X,Iω) has real rank four and a three-dimensional kernel. A perturbation (a,b,c;d,e,f;g) preserves both scalars iff d+e+f=0, a+b+c+g=0. The Eisenstein mode is unchanged iff (a−d,b−e,c−f) is a constant vector (the complex Fourier mode has precisely constants as its real kernel). Thus all and only the kernel perturbations have
```
(d,e,f) arbitrary with sum 0;
(a,b,c)=(d,e,f)+t*(1,1,1);
g=−3t.
```
This is why even the exact three-observer register, with its complex coordinate kept signed, is not in general a reconstruction of all seven packets. Retaining separate Sω,Pω and G along with R,X would give the full DFT inverse.

## 2. The shared-AP limit has a genuine three-coordinate inverse

Fix any core B and far triple M,M+1,M+2. In the two-clock affine limit use x and y independent uniform, with far phases y,y+x,y+2x. Each singleton phase is uniform for fixed x, so its residual relative to independent Haar is zero. Translation y→y+x at the same fixed x identifies the neighboring pair integrals. Therefore on this specific subspace,
```
A=B=C=0;  D=E=d;  F=f;  G=g.
R=2d+f+g;  X=−2d−f+g;
K=d−f;  Pω=(1+ω)*K; Iω=ω²*K.
```
The complex imbalance is constrained to a real line in the Eisenstein plane, not a free two-dimensional mode. Its norm is K². The exact signed triple (R,X,K) reconstructs the entire Haar packet:
```
T=(R−X)/2,  g=(R+X)/2,
d=(T+K)/3,  f=(T−2K)/3.
```
The signed K is essential to this algebraic inverse. A norm discards its sign, which may still be recovered from a separate finite lookup if that lookup is injective. This resolves the precise scope of the cube-root compression without asserting a finite-height equality of the adjacent pair residuals.

More generally for consecutive affine blocks, translated offset subsets have identical Haar mixed packets by the same y-shift at fixed x, so a shape with span h has exactly r−h placements in a block of length r. This is a translation-shape compression of the full Newton hierarchy, not truncation at an order determined by the six sectors. It respects the marked missing-set surjection law proved in S51.

## 3. Exact torus census on every bounded seven-site core

Use the preceding 2D affine strip register with D=2522520, r=3, and all 3,003 sets B={0}+six-subset[1,14]. For each cell, read the individual far labels from y,y+x,y+2x. For each pair obtain its physical signed Newton weight by the literal surjection identity: the pair sector mask must equal the old missing set and the contribution is −1 when its size1 or +1 when size2. Subtract Φ2=(2p2−p1)/49. For the triple use the preceding exact Haar Δ3 and subtract Φ3.

In this limit the exact sign counts are:
```
R: +2676, −327; X: +991, −2012; K: +1600, −1403; G: +2912, −91.
R and X have the same sign in just 666/3003 cases.
No zero occurs for any of these four quantities.
```
The source's M=15 actual/shadow sign agreement was 1368/3003; the common affine limit does not restore agreement. In fact the discrepancy becomes more widespread.

Exact extrema (core notation omits anchored0):
```
R max 34408991/522937800    at 1,2,3,4,10,11
R min −12601835/780920448   at 3,4,6,8,11,14
X max 8468673/284038300     at 2,5,7,10,13,14
X min −30677/540225         at 1,2,3,4,5,10
K max 33563/864360          at 1,2,5,6,7,14
K min −301663/7779240       at 1,2,3,5,7,9
```
The signed K and the absolute K extrema, actual residual, pair-tax, and direct coverage consequently do not generally pick the same core. Equality R=full Haar coverage−P3 holds exactly in all 3,003 rows, verified directly using independent Stirling hit probabilities.

## 4. Exact mode injectivity and its conditioning

It would be incorrect to assert that the finite bank necessarily has a same-mode collision merely from the abstract kernel. In fact all 3,003 signed K values and all 3,003 |K| values are **distinct**. Therefore either exact value identifies the whole bounded core on this specific finite table alone, even though the general algebraic inverse needs three signed coordinates.

There is nevertheless a concrete conditioning problem, not just an information-theoretic slogan:

* Smallest nonzero gap in signed K is 869/26293831200 (between cores {2,5,9,12,13,14} and {3,5,10,12,13,14}).
* Smallest gap in |K| is 11197/1414023811200 (between {2,6,7,8,11,12} and {5,7,10,12,13,14}); these have opposite signed K.
* The closest pair in |K| with opposite signs of actual R has exact separation 224461/4242071433600. Their cores are {2,7,8,9,10,14} and {3,7,10,11,13,14}. Their signed K are respectively 21937/5927040 and −163550671/44188244100, while actual R are +185777999/4356374400 and −8890433/103105902900.

Thus even an exact finite inverse of the norm has a tiny separation margin. A measurement of |K| rounded with error exceeding half the last gap cannot always distinguish the sign of R; the two compatible exact cores have opposite answers. This is a practical information loss at finite precision, not a false claim of exact collision on this particular finite bank.

To reproduce the gap calculus, scale every residual by the common positive integer 2D²*343=4365091505174400. Sort exact signed K numerators or their integer absolute values. Distinctness and minimum neighboring gaps use integer comparisons. Among pairs with opposite R signs, the smallest separation is attained at an adjacent pair in the full sorted list: any intervening points force at least one adjacent different-sign comparison with no longer gap.

### Genuine exact mode collisions outside the bounded bank

The abstract insufficiency also occurs on actual affine-clock limits, not just free real packet vectors. Take any core all of whose nonzero speeds are multiples of seven. Conditional on t={7x}, write x=(j+t)/7 with j uniform on {0,...,6}; the entire core sector word depends only on t. For fixed t and y, the adjacent-pair shift x cycles uniformly through seven equally spaced shifts as j varies. The outer-pair shift 2x does so as well because 2 is a unit modulo7. Thus both ordered joint far-sector distributions, conditional on t, are exactly uniform on 49 labels after averaging j,y, and both pair residuals vanish: d=f=0, K=0. The triple distribution need not be independent.

For the two actual seven-site cores below, literal two-dimensional strip integration gives:
```
core {0,7,14,21,28,35,42}: Δ3=4423/720300, Φ3=1/24010,
    g=R=X=4393/720300;
core {0,7,14,21,28,35,49}: Δ3=33007/5294205, Φ3=−211/336140,
    g=R=X=145321/21176820.
```
Their x-grid denominators are 2940 and20580. Both have exactly K=0, but different nonzero scalar residuals. Although the cores themselves have a common divisor seven, the actual full rows with the three consecutive outsiders are primitive. Both exact integrations independently match. Hence no universal function of the signed or unsigned cube-root imbalance alone can recover direct residual over all cores.

## 5. Rigorous explicit permanence of the scalar sign census

This limit census describes actual finite-height signs eventually; no qualitative asymptotic extrapolation is needed. For each named core mask and affine cell define the physical observables:
```
R: full cover indicator;
X: full cover indicator −2*(D_pair+E_pair+F_pair)
K: D_pair−F_pair;
G: top triple signed surjection indicator.
```
The omitted constants P3 or Φ_s do not affect endpoint corrections. D_pair,E_pair,F_pair here are the literal pointwise signed Newton weights, not averaged residuals. On each strip form the weighted lower/upper line endpoints, merge coincident lines modulo1 at a fixed slope, and then combine previous-minus-current signed lists at all x cuts exactly as in S51. Let Ppositive and Pnegative be their total positive and negative multiplicities. Since each Bernoulli endpoint is nonnegative and ≤1/8 with denominator M+j≥M, the error is between −Pnegative/(8M) and Ppositive/(8M).

For each of the 3,003 cores, use the signed nonzero Haar limit h and the adverse endpoint count N (negative for h>0, positive for h<0). The sufficient strict preservation height is floor[N/(8|h|)]+1. The complete exact scan gives these uniform cutoffs:
```
coordinate  uniform M>=   core witness (omit0)  adverse count
R            7822180      1,3,4,6,8,13          249
X           46235124      1,2,7,8,13,14         586
K            3821375      1,4,6,7,8,13          179
G            1227190      1,3,4,7,12,13          68
```
All are sufficient thresholds of the merged endpoint certificate, not claims of sharp actual crossover times. In particular from M≥46235124 onward the *actual* and *shadow* sign census is exactly the limiting census above for every bounded core simultaneously. This supplies an infinite physical counterexample to treating the pair-tax shadow sign as the direct residual sign on the common AP family, despite a fixed exact low-height relation.

The bound also establishes an elementary rate O(1/M) for the signed difference between the two neighboring pairs and for the first-order modes by the same endpoint list computation. The one-dimensional compression is an exact limit and the marked reconstruction uses that limit, not arbitrary finite-height packets.

## Independent audit and scope

A separate exact torus integration independently verified the entire 3,003-core Haar sign/extrema census, distinctness of all signed K and |K| values, all three stated spacing minima, and both scaled-core zero-mode collisions. A separate literal merged-line check independently confirmed the four worst cutoff witnesses and their exact numerators. The global sufficient threshold comparisons are the direct 3,003-case integer scan.

The proof is specific to the common affine AP approach and bounded earlier core bank for the numerical census. It neither proves an arbitrary-wide phase cancellation bound nor identifies an exact norm collision on the *bounded [1,14] bank* (where we proved injectivity); the explicit scaled-core collision is outside that bank. The source's actual cap problem remains distinct; the previous S51 direct affine-block cap bound already controls this ray without requiring residual signs to be favorable. No LRC(14) claim.
