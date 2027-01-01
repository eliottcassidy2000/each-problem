# Transfer 2268: exact signed-support compiler for the seven-sector Fourier correction

Source [mac-mini S7-angleF, HYP-2606](https://github.com/eliottcassidy2000/math/commit/ec1af55f9041debaa488dad73248449780493af4) tracks signed and absolute Fourier contributions on a truncated relation lattice. The finite code there clears rational nullspace vectors individually (not necessarily a saturated basis), truncates their coordinates and coefficient box, and uses floating point for the kernel. It therefore cannot by itself establish an exact full signed profile or a certified absolute total. We remove the lattice truncation entirely and derive a sharp closed form for support two.

Let q≥3, E={0,e_1,...,e_n}, n=k−1, all e_i distinct positive integers. For z in T^n, write F(z)=1 if the q sectors are all hit by the zero anchor and the coordinates z_i. For r independent uniform sector labels, let
f_r(j)=Σ_(h=0)^(q−1−j) (−1)^h binom(q−1−j,h)(q−h)^r.
This counts assignments hitting each of the q−1−j missing nonzero labels, when j distinct nonzero labels are already hit. The count is exact, including r=0.

## 1. Exact all-support signed sum by Boolean Möbius inversion

For a named subset J⊆[n], let P_J F denote conditional expectation over all coordinates outside J. If j_J(t) is the number of distinct NONZERO sector labels among {e_i t}, i∈J, then exactly
A_J = ∫_0^1 (P_J F)(e t) dt = ∫_0^1 f_(n−|J|)(j_J(t))/q^(n−|J|) dt.
These are rational staircase integrals. Define
C_J=Σ_(I⊆J) (−1)^(|J|−|I|) A_I.
Every Fourier mode of P_J F has its support in J; conditional expectation commutes, and Möbius inversion isolates the modes of exact support J. More explicitly, apply the finite pointwise decomposition to the product Fejér regularizations of F. Along the integer trajectory all coordinates avoid sector walls except at finitely many t; bounded convergence gives the stated integrated coefficients as limits of the support-filtered Fejér sums. The absolute convergence bound in [transfer 2261](https://github.com/eliottcassidy2000/each-problem/commit/7a43c6cbfa720f27a30d7d0996d03f4400e8d0c5) also permits ordinary absolute summation of each fixed support of the relation kernel. The rational decomposition itself needs neither that bound nor a lattice basis.

Thus C_empty=M_q(k) (the independent occupancy probability), every singleton contribution is zero, and Σ_J C_J = meas S_q(E). The signed contribution of all frequencies of support size s is Σ_(|J|=s) C_J. Unlike a frequency-truncated norm, the exact named-support sums can be grouped before taking absolute values. This is rigorous cancellation, not a numerical decay assumption.

Exact algorithm: common breakpoint grid including h/(q e_i); on each open cell record the sector labels of every i. For all subsets J compute distinct nonzero labels by bitwise unions. Multiply by the appropriate completion count and cell width; use common denominator D q^n where D is a common endpoint denominator. After these integrals a Boolean fast Möbius transform costs O(n2^n) additions. This is finite even when the lattice is large.

## 2. Closed support-two formula, all q≥3

For a pair a,b, reduce u=a/gcd(a,b), v=b/gcd(a,b). Write r=k−3, f_j=f_r(j), and define
D_same=f0+(q−3)f1−(q−2)f2,
D_diff=f0−3f1+2f2.
The pair relation is n=(v t,−u t), t a nonzero integer. The two-label DFT of f_j, at two nonzero residues m,n, is D_same if m+n=0 mod q, and D_diff otherwise. Proof: assignment (0,0) contributes f0; assignments with exactly one zero contribute −2 f1; equal nonzero labels contribute S f1, S=q−1 if m+n=0 and −1 otherwise; distinct nonzero labels contribute (1−S)f2. Multiply by the step factors (1−ζ^m)(1−ζ^n), ζ=e^(−2πi/q), and the continuous Fourier denominator. A multiple-of-q frequency gives zero because its step factor vanishes.

Put U=u mod q, V=v mod q in 0,...,q−1, M(U,V)=min(U,V)(q−max(U,V)), L=q/gcd(q,u−v). The full summed pair contribution is exactly

C_{a,b} = [ D_diff M(U,V) + (D_same−D_diff) M(Lu mod q,Lv mod q)/L² ] /(q^(r+2)uv).

Indeed the continuous factor for relation (vt,−ut) is (1−ζ^(vt))(1−ζ^(−ut))/(4π² uv t²). Sum t≠0 using the periodic Bernoulli B2 identity, which gives M(U,V)/(q²uv). The coefficient changes from D_diff to D_same precisely at multiples of L, so the second harmonic sum has scale L^−2. Vanishing step factors automatically handle zero residues. The other r coordinates contribute q^−r.

For PRIME q this simplifies: if U or V is zero, the pair contribution is zero; otherwise it is D_same M(U,V)/(q^(k−1)uv) when U=V and D_diff M(U,V)/(q^(k−1)uv) otherwise. For k≥q these coefficients have opposite strict signs. In fact f2−f1≥f1−f0≥0 by an injection: the assignments hitting q−3 prescribed targets but omitting the next label contain, after a label swap, the assignments additionally hitting a prescribed extra target but omitting the final label. The first difference is positive for r≥q−3. Hence
D_same=−(f1−f0)−(q−2)(f2−f1)<0,
D_diff=2(f2−f1)−(f1−f0)>0.
The same-residue pair can contribute negatively even at small arithmetic height. Composite q requires the extra conductor; no blanket composite sign claim is made.

Exact pair replay by direct joint sector-label integration minus independent pair average: all 1,071 cases q7, k7..13, 1≤a<b≤18 matched, plus 864 cases q3..10, k=q..q+2, 1≤a<b≤9 matched the composite formula. Independent audit checked the general derivation and every one of the AP pair rows, including the composite conductor.

## 3. Exact AP support anatomy

For q7, consecutive E={0,...,k−1}, the pair total is:

| k | D_same | D_diff | pair contribution | complete nonzero correction |
|---|---:|---:|---:|---:|
| 7 | -120 | 48 | 3904/588245 | 499417/3529470 |
| 8 | -2520 | 840 | 1952/117649 | 1068481/3529470 |
| 9 | -31920 | 9240 | 482/16807 | 35424329/98825160 |
| 10 | -317520 | 82320 | 95734/2470629 | 118461493/296475480 |
| 11 | -2739240 | 651168 | 9974386/201768035 | 2025911117/4842432840 |
| 12 | -21538440 | 4780440 | 22436534/443889677 | 63226763129/159800283720 |
| 13 | -158838240 | 33381480 | 2687998604/41523861603 | 2305865480477/6090166368440 |

The signed exact support-size totals at k=8 (s=0,...,7) are
2880/117649, 0/1, 1952/117649, 6479/117649, 35843/1176490, 53455/705894, 76997/1176490, 104878/1764735.
At k=13 they are
4115105280/13841287201, 0/1, 2687998604/41523861603, 58208693756/152254159211, -401127688826/1370287432899, 21068222234/29659901145, -6173075598923/7830213902280, 5341350062897/9135249552660, -3228907378033/7830213902280, 2291384632183/13702874328990, -851567982569/18270499105320, 44885081707/4567624776330, -1652915767/3915106951140.
At k=8 the sum of the support-two correction is only about .01659, versus the full nonzero correction .30273. The higher support contributions cannot be replaced by pair height. At k=13 the aggregate signs alternate from negative at support four to negative at support twelve; retaining only the first three supports gives about .74435, already above the exact cover .67593. Signed support truncation is not a one-sided estimate.

For k8 the sum of all named-support absolute values at sizes ≥4 is only about .25571; keeping the exact signed sums at sizes≤3 and grouping each whole higher named support BEFORE taking absolute values gives a bound about .35185, below the cap 2243/5880≈.38146. This contrasts with the archived frequency-level hybrid (~1.71), but the operation retains the actual full named subset data, so it is not a cheap pair-only certificate.

Independent audit obtained identical rational support rows from a separately implemented common-grid Möbius transform. In the original archive the quoted sin(pi/7)/pi numerical value .310 is also a typo: the constant is about .1381, as its own scripts correctly use.


## 4. Grouped absolute tail actually passes the full bounded k8 bank

Take H(E)=Σ_(|J|≤3) C_J + Σ_(|J|≥4)|C_J|. Always meas S7≤H. On every anchored primitive eight-set in [0,14] (3,431 sets, omitting the lone nonprimitive doubled AP) the exact grouped bound is below 2243/5880. The unique largest H is 1682913/4705960 at {0,1,2,3,4,5,6,8}, not the AP; the latter gives 413947/1176490. The minimum slack is 42088/1764735. The band maxima by exact maximum offset 7..14 are 413947/1176490,1682913/4705960,7204093/21176820,39089/117649,6258862/19412085,2250883/7058940,375181/1310946,1845691/7058940.

Replay uses the 448 cells of the common grid D=2,522,520 (q·lcm(1,...,14)), common denominator D·7^7=2,077,403,688,360. For each subset J and cell multiply its integer width by f_(7−|J|)(j_J)·7^|J|, then Möbius-transform all 128 integer numerators, keeping the first three signed and the rest absolute. Compare integers with 2243/5880 without rounding. Independent full-bank audit computed conditional A_I first for every global subset I⊂[14] of size ≤7, reused the 128-subset table per row, and confirmed all 3,431 rows, the unique maximum and the zero violations with BigInt cross-products. This is an exact bounded proof of the grouped certificate, not a universal cap for arbitrary heights; note it uses all named support integrals rather than just three-body data.

Archive lenses: [full Fourier support-tail bound](https://github.com/eliottcassidy2000/each-problem/commit/7a43c6cbfa720f27a30d7d0996d03f4400e8d0c5), [adaptive finite moment dual](https://github.com/eliottcassidy2000/each-problem/commit/8001de06fcb74614147c1c471bf04e801f6a21bb), [translated signed wall cancellation](https://github.com/eliottcassidy2000/each-problem/commit/4a6e1649085ca8c907ce0d8d0b7ba4f1fedc8425). The general decomposition is an exact finite signed observer, not a universal upper bound on the sector cover or proof of Lonely Runner.
