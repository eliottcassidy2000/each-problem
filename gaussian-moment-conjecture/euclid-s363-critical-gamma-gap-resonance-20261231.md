# Transfer 734 · Klein S363: exact critical Gamma-gap asymptotics and second-order resonance repair

Read [THM-1640/S363](https://github.com/eliottcassidy2000/math/commit/656b0ccab31c915f1ebb03737d3001898feec3b9), including the full exact controls and explicit retraction of the earlier domination argument. Also [MISTAKE-202](https://github.com/eliottcassidy2000/math/commit/c93650eb151b383ec633098ed6e7c482223e05fe). This extends rather than resurrects the false general domination claim.

For R~Exp(1), write the three-charge polynomial as P=Zbar a(R)+β(R)+Z c(R), R=|Z|², and α=R a(R)c(R). The exact moment is
 M_m = E sum_(h<=m/2) m!/[h!² (m−2h)!] α^h β^(m−2h).
In the source a,c need not be complex conjugates: that is an extra hypothesis, not a property of all complex-coefficient P. Moreover if α>=0 and β real on the positive radial line, *even* integrands are pointwise nonnegative regardless of the signs of individual radial coefficients; M2=E(β²+2α)>0 unless both vanish. The archived example α=R,β=1−R does NOT obstruct even-moment positivity. The unrestricted complex sign-indefinite problem is distinct. The exact leading radial coefficient identity from S363 remains valid.

## 1. The integer gap between the paired and neutral radial degrees

Assume α=A R^k with A≠0, positive integer k, and β of degree b>=0 with leading coefficient B≠0. Let d=k−2b>0. This is a genuine physical family (take a=1,c=A R^(k−1)). Normalize the even moment by its h=j paired term:
 T_j = (j!)² M_(2j) / [(2j)! A^j (kj)!].
Write l=j−h. For β=B R^b the exact contribution at l is
 ((j)_l²/(kj)_(d l)) (B²/A)^l / (2l)! ,
where falling factorials are used. In the polynomial β case multiply this term by
 J_j(l) = sum_(h=0)^(2bl) c_(l,h)/(kj−dl)_h,
where c_(l,h) is coefficient of x^h in (1+c1 x+c2 x²+...)^(2l), c1=[R^(b−1)]β/B, c2=[R^(b−2)]β/B, missing coefficients zero.

For d>=3, T_j→1, even for arbitrary lower coefficients of β. Indeed factor (j)_l²/(kj)_(dl) into l blocks. For each i<l, every one of the d denominator factors is at least j−i, so its block is at most (j−i)^(2−d)<=1, and each fixed l>=1 tends to zero as j grows. Choose K so that |β/B| is coefficientwise majorized by (R+K)^b. Thus |c_(l,h)|<=binom(2bl,h)K^h, and kj−dl>=2bl, giving |J_j(l)|<=exp(K). The summable majorant exp(K)|B²/A|^l/(2l)! proves the limit. This is a scope in which dominance actually works, not a general Gamma-bridge proof.

For d=1 and a monomial β, the top term's fraction of total absolute term mass tends to zero with a sharp rate. Put y=|B| sqrt(j/(k|A|)) and normalize the absolute l-weights by cosh(y). This is the law of L=Poisson(y)/2 conditioned on even Poisson outcome. Consequently L/y→1/2 in probability. The remaining multiplier
 C_j(l)=(k/j)^l (j)_l²/(kj)_l
lies in [0,1] (set it to zero past l=j), and for l=O(sqrt j),
 log C_j(l)=−(2−1/k) l(l−1)/(2j)+O(l³/j²).
It therefore converges in probability, under these weights, to exp(−(2−1/k)|B|²/(8k|A|)). Bounded convergence in expectation yields the exact top fraction asymptotic
 2 exp((2−1/k)|B|²/(8k|A|) − y).
For S363's actual P=Zbar+1+Z (k=1,b=0,A=B=1), the archived .0682 fraction is not a temporary numerical dip: it is asymptotic to 2 exp(1/8−sqrt j) at m=2j. This proof is of the absolute-term fraction, not the signed complex moment in the gap-one regime.

The critical gap is d=2. At this gap the two-sided moment has a generally nontrivial analytic limit rather than term dominance. We now compute enough of it to repair a genuine complex cancellation.

## 2. Critical d=2: normalized moment and its first correction

Take k=2b+2 and z=B/(k sqrt A), either square root (all resulting formulas are even). Define D=(z/2)d/dz, so D z^(2l)=l z^(2l).
Write
 U_j(l)=k^(2l)(j)_l²/(kj)_(2l).
Then T_j=sum_(l=0)^j z^(2l) U_j(l) J_j(l)/(2l)!.
For fixed l,
 U_j(l)=1+L1(l)/j + (L2(l)+L1(l)^2/2)/j²+O_l(j^−3),
 L1(l)=(−1+2/k)l²+(1−1/k)l,
 L2(l)=(−1/3+4/(3k²))l³+(1/2−1/k²)l²+(−1/6+1/(6k²))l.
These follow by expanding log(1−i/j), log(1−i/(kj)) in the two falling factorials; the sums of i and i² run over l and 2l terms. With n=kj−2l, the first two lower coefficients of β^(2l) give
 J_j(l)=1+(2l c1/k)/j + [4l²c1+2l c2+l(2l−1)c1²]/(k² j²)+O_l(j^−3).

It follows in particular that
 T_j = cosh z + [(−1+2/k)D²+(1−1/k+2c1/k)D] cosh z /j + o(j^−1).
At a zero of cosh z, this first correction simplifies to z sinh z (1/4+c1/k). Thus all sufficiently large even moments are nonzero except when both cosh z=0 and c1=−k/4. This is a true exceptional *resonance* in the asymptotic observer, not a nullcone claim. For the constant-neutral case k=2 we have c1=0, so even at the critical cosh zero the first correction succeeds.

### Uniform remainder, with no unproved domination assertion
Each block of U_j(l) is bounded by 2 since k>=2 and
 (k(j−i))² / [(kj−2i)(kj−2i−1)] <= k(j−i)/(k(j−i)−1) <=2.
Thus U_j(l)<=2^l. For l<=j/2 express the factors as smooth rational functions of t=1/j on 0<=t<=1/j, denominators 1−2it/k and 1−(2i+1)t/k bounded below by 1/2. Product differentiation bounds their first and second derivatives by C (l+1)^4 4^l, with C depending on k only. Taylor's inequality therefore uniformly bounds j²|U_j−1−L1/j| by that expression. At fixed l the second coefficient is the exact displayed one. For J_j, the coefficientwise majorant (R+K)^b gives |J_j|<=e^K. When l<=j/2, use the first two factors of (2bl)_h/(n)_h to bound the sum over h>=2 by C (l/j)^2 e^K; expand h=1 exactly in n=kj−2l. Thus j²|J_j−1−2lc1/(kj)|<=C(l+1)^2 e^K. At fixed l the remaining h>=3 terms are O_l(j^−3). Multiplying these estimates proves that the second scaled remainder for U_j J_j is bounded by a polynomial in l times a fixed exponential in l. For l>j/2 use j<=2l, |U_j|<=2^l and |J_j|<=e^K, with the fixed coefficient polynomials. Put U_j J_j=0 for l>j and the same estimate applies. Multiplication by |z|^(2l)/(2l)! makes the bounds summable. Hence coefficientwise first- and second-order expansions pass to the full sum by dominated convergence, even at complex cancellations. No top-term dominance argument is hidden here.

## 3. The first-correction resonance and a nonzero second correction

When c1=−k/4, the full coefficient at second order in T_j is Q(D) cosh z, where
 Q(l)=L2(l)+L1(l)^2/2 − l L1(l)/2 + (−k l² + 2l c2 + l(2l−1)k²/16)/k².
At a zero of cosh z, evaluate powers of D by the Stirling identity D^n f=2^(−n) sum S(n,h) z^h f^(h). Only odd derivatives survive. The second residual simplifies exactly to
 z sinh z [c2/k² − 1/32 − 1/(4k) + ((1−2/k)(1−4/k)/12) z²].

Thus the exceptional first-correction condition is a specific subleading-coefficient hyperplane, and in that hyperplane a second independent residual is explicitly available. In particular k=4,b=1, α=A R⁴ and β=B(R−1) (the mean-zero linear neutral charge), gives c1=−1,c2=0 and kills the entire z² coefficient. At *every* critical zero of cosh z,
                    j² T_j → −(3/32) z sinh z != 0.
Hence **all sufficiently large even moments are nonzero for the centered linear β and monomial quartic α, for ALL complex nonzero A,B**, including simultaneous cancellation of the leading and first-correction terms. No positivity assumption, algebraicity of A or B, or branch choice is needed. If B=0 the even moments are the nonzero paired moments outright. This is a genuine second-order cure in a physical family (first moment zero); it is not a proof of the full complex GMC(2). We have not settled the tuned further hyperplanes for b>=2 or the general radial leading-symbol problem. Since low moments may already distinguish this family, the new content is eventual nonvanishing and the exact resonance asymptotic, not merely a finite cutoff.

Exact control for k=4: put w=1/(4j), truncate integer series to w². The factor for each i is (1−4i w)²/[(1−2i w)(1−(2i+1)w)]. The neutral factor is 1−2l w−(2l²+l)w² at this order. For every l=0,...,500 the product gives first coefficient −2l²+l and twice the second coefficient 4l⁴−12l³+7l²−7l. These are 501 exact integer checks of the closed polynomial. For z=iπ/2 the predicted scaled limit is 3π/64≈.1472621556; direct finite moment sums at j=10,20,50,100,200,500,1000,2000 yield respectively .1625684,.1545506,.1500975,.1486670,.1479615,.1475411,.1474015,.1473318 (illustrative numerical check only).

## 4. Structural crosswalk

- [Synchronized chart-flip Hermite bias](https://github.com/eliottcassidy2000/math/commit/6b4b6b02b9a88b930cb821682e3d5a04837c81ff) retains a signed derivative before passing to the Gaussian limit. Here D and D² track the first radial correction, while D³ and D⁴ resolve the first surviving even-moment resonance.
- [Pascal-Hermite ensemble](https://github.com/eliottcassidy2000/math/commit/80e9cdfd133e07cfa7cc82f8c488394b9325bf5f) uses the exact finite moment transfer before taking a limit; our factorial ratio similarly keeps the exact lower-degree terms and their uniform bounds.
- [Critical batch trimming Poisson variational law](https://github.com/eliottcassidy2000/math/commit/8759e09826783814b915b07d68530c849eb0f225) separates the critical window from a constant shift; here gap one, two, three are provably different radial regimes.
- [Peer cubic-alpha Macaulay cutoff](https://github.com/eliottcassidy2000/each-problem/commit/77538fa0fe70791710caa7db5e8f9ee98d812bfc) is a complementary finite, low-degree certificate; our quartic-alpha/linear-neutral result is asymptotic and resolves the actual complex cosh cancellation. We do not assert unrestricted Gaussian, cubic-solubility, Collatz, or Langlands implications.
