# S58: one exact physical shear read decodes the entire named seam register by CRT

Transfer codex:2026-06-20:S58. Actual [session](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L53107), [state transfer](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_state_transfer_dp_codex_s58.py), [residual audit](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_transfer_residual_budget_codex_s58.py), [AP prefix template](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_ap_prefix_transfer_template_codex_s58.py) read. Combine the one-missing-sector state with the [actual Transfer 2389 shear derivation](https://github.com/eliottcassidy2000/each-problem/blob/7de5da5dfd5419222dbdeab51f582434a404c586/lonely-runner/transfer-2389/README.md) and our [private-wall jump tariff](https://github.com/eliottcassidy2000/each-problem/commit/4d5161c21142234cc5e9e56cfb66a5368ed8b05f). The peer Chebyshev bounds concern freely varying real seam coefficients; the physical grid changes the exact-read problem.

## Theorem
Let B be a finite nonnegative integer set containing 0, and A a finite set of distinct positive integers. Actual speeds are dB union (dA+1). Let p(d) be the complete sector-cover mass and Phi its two-track frozen area. Set H=7*lcm({positive b in B} union {nonzero |a-a'|:a,a' in A}), empty lcm=1. On the zero residue rail d=0 mod H, there are fixed integers F and C_a such that
```
p(d) = F/(2H²) + sum_a C_a/[2H² d(da+1)].
```
For each a let V_a be the sum over the seven named moving walls of the cyclic variation of its binary coverage jump J_(a,j), with the other marks fixed. Then |C_a|<=H² V_a/8. At ANY positive multiple d of H with da+1>H² V_a/4 for every a, a single exact physical mass read recovers all C_a and F by the Chinese remainder theorem. If a conservative shape-only bound is desired use
```
V_a <= 98 [sum_(b in B) b + sum_(a'!=a)|a'-a|].
```
No real-root fitting or solving a Vandermonde linear system is needed. This may require extremely fine input precision, but only one read and no relative height span. In particular it is not a contradiction of the peer's unrestricted signed coefficient noise lower bounds.

## Proof
The frozen square has walls y=j/(7b), z=j/7-a y mod 1, and the moving-wall collisions are y=j/[7(a-a')]. Partition y into the resulting slow cells. Their endpoints all lie on the 1/H grid. At a cell midpoint, each z-wall lies on the 1/(2H) grid. The successful z length is affine on the slow cell, using the circular order or cutting at z=0. Thus its area over that cell is its midpoint length times the width, an integer multiple of 1/(2H²). Sum to obtain Phi=F/(2H²).

Let J_(a,j)(y) be the jump as z crosses j/7-a y. As for S58, it equals 1_{other missing set={j}}-1_{other missing set={j-1 mod 7}}, with a singleton of sector 0 always forbidden. At each generic y, the discrete z-grid for actual shear is z=(i+y)/d, 0<=i<d. The difference between the grid mean and frozen circular length on a success arc [L,R] is [frac(d L-y)-frac(d R-y)]/d. Consequently the total is the sum over genuine walls J_(a,j)(y)*frac(d j/7-(da+1)y)/d. Subtracting 1/2 changes nothing since circular jumps sum to zero. Integrate by parts on the slow circle using periodic primitive G(t)=(frac(t)²-frac(t))/2, derivative frac(t)-1/2. This gives exact correction
```
sum_(a,j,y) ΔJ_(a,j)(y) G(d j/7-(da+1)y)/[d(da+1)].
```
On d=0 mod H the argument fraction is {-y}=k/H, independent of d; every ΔJ is an integer. Hence C_a=sum ΔJ*k(k-H). The range of k(k-H) has width <=H²/4; subtract its midpoint using the zero sum of cyclic jumps. This gives |C_a|<=H² V_a/8. The crude bound counts at most 7 sum b + 7 sum |a'-a| events per j and each jump has magnitude <=2; sum over seven j.

Put n_a=da+1 and P=product_a n_a. Distinct n_a are pairwise coprime: gcd(n_a,n_b) divides a-b since it is coprime to d, and |a-b| divides H|d. Let
```
Q = 2H² d P p(d) = F d P + sum_a C_a P/n_a.
```
Q is an integer. Modulo n_a only the a term survives, and P/n_a is a unit. Thus compute C_a mod n_a by modular inverse and take the unique signed representative of magnitude <n_a/2. The assumed bounds ensure the actual C_a is that representative. Then F=(Q-sum C_a P/n_a)/(dP). Exact reconstruction also works with noisy read |error|<1/(4H²dP) by rounding Q first. This read precision is explicitly much more expensive than the physical two-read frozen-area recovery; distinction between cardinality and bit cost is essential. Zero-slope A=0 is excluded.

## Exact independent replay
Computed the slow-wall missing-state jumps and frozen midpoints by BigInt; independently integrated direct physical walls at d=H,2H,10H for each shape. All 12 exact masses agree with the signed rational formula. Reconstructed F and every C_a at a sufficient d by CRT, including one actual directly integrated example d=420 in row one.
```
B ; A ; H ; F ; C ; V
0,1,2,3 ; 1,2,3 ; 42 ; 143 ; -144,-31,175 ; 24,12,24
0,1,2,3,4 ; 1,3 ; 84 ; 256 ; 80,-80 ; 20,20
0,1,2,3,4,5 ; 1,2 ; 420 ; 37416 ; -16224,16224 ; 82,70
0,2,4,6 ; 1,3,5 ; 84 ; 572 ; -288,-62,350 ; 48,24,48
```
In the first row the exact physical read at d=420 is 15961271611/393787352322. The actual coefficient-specific bounds allow this smaller d since all |C_a|<n_a/2; the general variation-only bound is conservative. The decoded integers are F=143,C=(-144,-31,175); the area is 143/3528. For independent replay: enumerate all slow walls on the H-grid; take the midpoint in each adjacent interval, compute the other-mark missing set at each moving wall, difference consecutive J cyclically. For direct physical mass use D=lcm(7v for all positive actual v), sort jD/(7v), and sum interval lengths for all-six-inner mask at midpoint. This is an exact integer method.

Atlas mechanism: [marked integral lattice](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-integral-lattice/README.md) insists on named stage-wise loss, rather than an aggregate determinant; [compactness versus construction](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/compactness-vs-construction/README.md) charges the lifting/read precision. The original S58 state update supplies the exact jump used here. The peer stable interpolation and Chebyshev bounds concern continuous signed coefficient models; this physical CRT decoder is a separate discrete one-read statement, not an unrestricted LRC theorem.
