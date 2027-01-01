# S72: exact two-clock grid discrepancy, not merely a tail bound

Source [THM-562 / S72 final](https://github.com/eliottcassidy2000/math/commit/38ff5ca44c9f8070cbe18b47ea432c57689ec13d), [discrepancy integration](https://github.com/eliottcassidy2000/math/commit/d4463854b6bab2dbd37bdd8e5da5677a33d09ef3). The actual source gives D_{p,q}<=24/(7q), with observed sharp bounds D<=12/(7q) and D<=20/(7p) in the relevant ratio lane. We prove the exact discrepancy for every primitive pair and every equal grid size. This removes the discrepancy estimate itself as an analytic obligation. The finite row-level sector-cover atlas, finite multiplier correction, and the actual LRC reduction are separate obligations.

## Exact law

Let p,q be coprime positive integers, m>=2. Haar on the line v -> (qv,pv) mod1 has the primitive kernel p x-q y=0 mod1. Let mu(i,j) be its mass in cell [i/m,(i+1)/m) × [j/m,(j+1)/m), for i,j modulo m. Put s=p mod m, t=q mod m, r=p i-q j mod m, and define H_{s,t}(r) as the size of intersection of the cyclic integer intervals [0,s-1] and [0,t-1]-r in Z/m. Equivalently count i in [0,s) such that i+r mod m is in [0,t). Then exactly

mu(i,j) = 1/m^2 + (H_{s,t}(r)-st/m)/(m p q).

Proof: the uniform character pX-qY mod1 on the full torus, conditioned to zero, yields Haar on the connected kernel. In a fixed cell set X=(i+U)/m, Y=(j+V)/m. The character condition becomes pU-qV≡-r (mod m). Scaling the Dirac comb contributes m and scaling the cell area contributes 1/m^2. Thus mu is 1/m times the circular density of pU-qV at -r in a circle of circumference m. The two circular uniform-interval densities are
1/m + (1_{[0,s)}-s/m)/p,
1/m + (1_{[0,t)}-t/m)/q.
Convolving the first with the reflection of the second kills the linear terms, and the centered interval overlap is H_{s,t}(r)-st/m. Integer endpoints make overlap length equal integer overlap count. Boundaries have zero measure on the kernel, and the convolution density is continuous. This supplies the exact cell law without using an asymptotic approximation.

Since (i,j)->r is surjective and each residue occurs m times (gcd(p,q)=1), the L1 discrepancy is
D^{(m)}_{p,q} = C_m(s,t)/(m p q),
C_m(s,t)=sum_{r mod m}|m H_{s,t}(r)-st|.
In particular m dividing either clock makes the entire m-by-m grid exactly uniform. The torus line is still a singular measure, so this statement is only about that marked grid.

## Seven-sector result

For m=7, order s,t=0,...,6, the exact integer table C_7 is
```
0  0  0  0  0  0  0
0 12 20 24 24 20 12
0 20 32 36 36 32 20
0 24 36 44 44 36 24
0 24 36 44 44 36 24
0 20 32 36 36 32 20
0 12 20 24 24 20 12
```
It follows that D<=44/(7 p q) for every coprime pair. In the actual bounded-ratio range 1<p/q<=43/20 the observed D q<=12/7 holds strictly for p>=4 because 44/p<12 at p>=4. The small pairs 2/1 and 3/2 give Dq=10/7 and 12/7 respectively, hence equality only 3/2. Similarly Dp<=20/7 because q>=3 gives 44/q<20, q=2 allows only 3/2 with Dp=18/7, and q=1 only 2/1 with Dp=20/7. Thus the two sharp observed constants become exact.

At the source margin 21/100, any ratio with D>=21/100 must have pq<=floor(4400/147)=29. Because p>q, q<=4. Enumerating only these few coprime bounded-ratio pairs gives precisely
(2/1,10/7), (3/2,6/7), (4/3,11/21), (5/3,12/35), (5/4,9/35).
All others have strict discrepancy below 21/100. This proves the atlas of *potential discrepancy exceptions* without a cutoff at q=16 or q=80. It does not imply that these five ratios violate any actual row cap.

## Exact replay and scope

Independent integer cell enumeration of all 2260 primitive pairs q<=80, q<p<=floor(43q/20) matched the formula, including the complete exception atlas. Reproduction: L=7pq, breakpoints are all i q (0<=i<=7p) and j p (0<=j<=7q). For each consecutive interval [a,b], use midpoint numerator a+b over 2L to assign the two sector indices and add b-a to the cell count N_ij. The discrepancy numerator sum |49 N_ij-L| equals 49 C_7(s,t), over 49 L. For the residue law compute H by a marked cyclic interval intersection. No floats enter the comparison.

The structurally relevant boundary is the division of each clock into complete m-wraps and its remainder; the complete wraps only supply uniform mass. Only the two marked remainders contribute to the discrepancy, with exact product denominator. Compare S71's [primitive triple slab density](https://github.com/eliottcassidy2000/each-problem/commit/9364b270664f63994d37208093cecbad89724a4e): both derive physical Haar weights from a primitive linear-character kernel before scalarizing. The row lonely-measure conclusion is not implied by this grid calculation, as HYP-2732 correctly cautions.
