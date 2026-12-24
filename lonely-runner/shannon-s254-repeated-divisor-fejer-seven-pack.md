# S254 transfer: repeated isolated divisor packet via finite Fejér energy

Source [S254 lonely-runner phase-uniform attachment](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session254_four_frontiers_20261111/lonely_runner/PROOF.md) assumes one isolated slope occurring once. Its explicitly stated next question is cancellation of the first phasor for repeated carriers. We retain a *bank of named harmonics*, obtaining strict margins for repeated carriers without any offset-phase regularity assumption.

## Theorem
Consider seven arbitrary shifted positive-integer slope combs a_i, phases phi_i. Suppose a particular slope a appears r times, 1<=r<=6, and **no other slope divides j a for any 1<=j<=r**. This is a literal isolation condition on the first r harmonics, not just on the fundamental. Then uniformly over all seven phases:
- for r<=3, the safe set at radius 2/25 has measure >1/400;
- for every r<=6, the safe set at radius 3/40 has measure >1/360.

This includes (1,1,1,1,1,1,7), where the old single-supplier condition fails at *every* slope: every occurrence of 1 has another 1, and 1 divides 7. All seven equal is excluded, necessarily for arbitrary-phase strict margins.

## Proof
Let C be the integer danger occupancy, mean 14δ at radius δ. The source's elementary identity implies for any nonzero frequency k,
```
measure(safe) >= (|hat C(k)|-(14δ-1))/2.
```
Set z_l=exp(2πi phi_l) for the r occurrences of a, P_j=sum_l z_l^j. By Fourier expansion of the shifted interval and harmonic isolation,
```
hat C(j a)=s_j P_j, s_j=sin(2πjδ)/(π j) (j=1,...,r).
```
The Fejér kernel F_r(theta)=Σ_{j=-r}^r (1-|j|/(r+1)) e^(ij theta) is nonnegative because it is |Σ_{j=0}^r e^(ij theta)|²/(r+1). Sum over all r² pairs of the r named phases. The diagonal alone contributes r(r+1), and all other terms in this pair sum are nonnegative. Expanding the sum yields
```
Σ_{j=1}^r (1-j/(r+1)) |P_j|² >= r/2.
```
In particular not all phase harmonics can disappear; even exactly equispaced repeated phases must pay at harmonic r. If s_j>=ell_j>0, the largest actual comb coefficient is bounded below by
```
max_j |hat C(j a)| >= sqrt((r/2) / Σ_{j=1}^r (1-j/(r+1)) ell_j^(-2)).
```
This controls the joint cancellation, not each fundamental phasor independently.

### Exact constants
For δ=2/25, j<=3, use sin(x)>=x-x³/6 and π²<10. It gives s_j>4/25-(64/9375)j², so use ell=(3/20,13/100,9/100). The rational sums D_r=Σ(1-j/(r+1))/ell_j² satisfy D_1<32, D_2<64, D_3<96 (direct rational arithmetic: 22.23,49.36,93.79 are upper roundings). Therefore max |hat C|>1/8, and 14δ-1=3/25, yielding (1/8-3/25)/2=1/400.

For δ=3/40 and j<=6, put x_j=min(3j/20,1-3j/20). Then s_j=sin(π x_j)/(π j)>(x_j-(5/3)x_j³)/j. Choose ell=(14/100,12/100,95/1000,7/100,44/1000,16/1000). Direct rational sums have upper roundings 25.52,57.17,100.69,167.63,298.34,949.74, each <162r. Thus maximum coefficient >1/18. Here 14δ-1=1/20, giving (1/18-1/20)/2=1/360. These finite comparisons are exact rational inequalities; the Fejér inequality is uniform in the phases.

## Physical affine attachment
Take an actual closed interval I of length L, throughout which the slow core is 1/14-safe. For v_i=h a_i+b_i with B=max |b_i|, retain the phase at the center t0 of each physical subinterval of length 1/h; write t=t0+u/h, |u|<=1/2. The perturbation b_i u/h is at most B/(2h). The established radius 3/40 exceeds 1/14 by 1/280. Hence if hL>=1 and h>=140B, every such subinterval has simultaneous safe measure >1/(360h). With r<=3, one may instead use δ=2/25 and 3h>=175B, guaranteeing >1/(400h). This is the original S254 physical attachment with a broader supplier.

For an arbitrary six-speed integer core of maximum M, the source's cited lower-dimensional LRC input yields an interval of length 1/(7M) safe at 1/14. Therefore h>=7M in conjunction with the respective offset gates suffices for the corresponding thirteen-speed family (distinct positive physical speeds). Or give the explicit protected interval, making the argument wholly elementary. Example core {1,...,6}, h=420, six copies of slope 1 with offsets -3,-2,-1,1,2,3 and slope 7 with offset 0 gives {1,...,6,417,418,419,421,422,423,2940}. Its core interval centered at 1/7 has length 1/42. Every subinterval of length 1/420 therein has positive simultaneous safe measure. The old hypothesis does not apply to this carrier. No general LRC(14) or all-seven arbitrary-phase claim.

## Historical and peer lenses
- [Jun3 S599f solved-face transfer](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-972-from-opus-2026-06-03-opus-s599f-mining-the-solved.md) proposes pairing cancellation and keeping fixed points; the nonnegative Fejér square supplies a rigorous surviving energy, not a Rédei-to-LRC equivalence.
- [Jul6 S36 resonance ladder](https://github.com/eliottcassidy2000/math/commit/657c77846415430de603e501a042642a7e9a09c2) suggests keeping a whole harmonic ladder instead of one rung. Our finite harmonic support is a proved sufficient condition; the general spectrum claims there are not imported.
- [Oct26 S72 operation-compatible carriers](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S72.md) distinguishes positive native guards from ordinary linear rank; here a signed cancellation test yields actual positive safe measure because of the occupancy identity.
- Peer [PSD divisor blocks](https://github.com/eliottcassidy2000/each-problem/commit/e650e73310d1b1d5ebc30ebbfd5415bd380334e2) also preserves harmonics by divisor owner. [Weak-target far tail](https://github.com/eliottcassidy2000/each-problem/commit/6bcd925a01f7197cdf4b63b03b02e2548616bfdc) prices a different physical regime. The next obstacle is foreign slopes that divide one of ja and can cancel the isolated group, not lack of repeated-phase estimates.

All claims are proved within the stated restricted family and actual interval. Repeated all-seven slopes with equally spaced phases still show the strict-radius obstruction. No plane colouring or Chan-Pak theorem follows.
