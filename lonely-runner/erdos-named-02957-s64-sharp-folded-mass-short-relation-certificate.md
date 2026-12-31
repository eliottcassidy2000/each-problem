# Named transfer 675: sharp folded bad mass and a bounded-relation certificate

Source opus S64 (2026-07-03), logical index 2957, actual [receipt 0f53346](https://github.com/eliottcassidy2000/math/commit/0f53346c4145e443efa867d95592c39036415ae0). The archived folding identity and AP case are correct, but the soft union bound on the odd extremity set is too loose. We combine the exact overlap-tent calculation of transfer [672](https://github.com/eliottcassidy2000/each-problem/commit/39f16d31c2cfe5b35c99ee9714b4b3848dfc2463) and Parmenides' total-cap extension with a concrete finite Fourier minorization.

## 1. Exact folded extremity measure

Let a,b odd positive, A=a/g, B=b/g, g=gcd(a,b); let θ=1/(2K) for integer K≥3. The set D_a={||at||<θ}, H_b={||bt||>1/2−θ} (endpoints do not affect mass). For two tighteners the half-period-folded bad set is (D_a∩H_b)∪(H_a∩D_b), disjoint, hence has twice the one-overlap measure.

After dividing common dilation, the a-center and antipodal b-center differences give each odd residue modulo 2AB once, with distances r/(2AB) for r positive odd and both signs when an overlap is possible. At displacement r the overlap length is
[(A+B−Kr)_+−(|A−B|−Kr)_+]/(2KAB).
This follows by intersecting intervals with half widths 1/(2KA),1/(2KB). Summing the two signs and using Σ_(j≥0)(x−(2j+1))_+=x²/4−dist(x/2,Z)² gives
 Leb(D_a∩H_b)=1/K² + [d_(2K)(A−B)²−d_(2K)(A+B)²]/(4K²AB),
where d_l denotes distance to multiples of l. This extends the peer's K=7 exact total.

Sharp maximum over all a,b odd:
- K=6 (θ=1/12): max = 1/21, attained precisely at reduced pair (1,7) or reversed. Folded bad mass ≤2/21.
- K=7 (θ=1/14): max = 2/63, attained precisely at reduced pair (1,9) or reversed. Folded bad mass ≤4/63.

Proof of sharpness: since d_(2K)≤K, correction ≤1/(4AB). For K=6, AB≥13 gives bound <1/21; check coprime odd AB≤11 (A=1, B odd≤11). For K=7, AB≥23 gives bound <2/63; check coprime odd AB≤21 (A=1, B odd≤21, or (3,5),(3,7)). Substitution yields unique reduced maxima stated. The thresholds follow by comparing 1/K²+1/(4AB) to each claimed maximum. Independently evaluated every coprime odd pair through 99 in both cases.

Thus if U's actual even-core safe measure at threshold 1/12 exceeds 2/21 (approximately .09524), S=2U∪{a,b} has M(S)>1/12 for every pair of odd tighteners. At threshold 1/14, the analogous sharp sufficient condition is safe measure >4/63 (approximately .06349). These are far better than the archive's unstructured union-bound target, but are not universal measure bounds.

## 2. Quantitative short-relation obstruction

For an 11-speed U, let χ be its individual safe indicator on the circle (distance≥θ). Put F_L(t)=L^{-1}(sin(πLt)/sin(πt))², the degree L−1 Fejér kernel. Its squared integral is (2L²+1)/(3L)≥2L/3 by its triangular Fourier coefficients. Normalize J_L=F_L²/∫F_L². It is nonnegative, has integral1, degree ≤2L−2. For |t|≤1/2,
 J_L(t)≤min(3L/2,3/(32L³t⁴)).
Indeed |sin πt|≥2|t| and F_L≤L. The L1 loss when smoothing χ is at most ∫J_L(t)·2||t|| dt, since a circular interval shifted by t has symmetric difference at most 2||t||. Splitting at |t|=1/(2L) yields ≤3/(2L). Thus f=χ*J_L lies in [0,1], mean1−2θ, and ||χ−f||_1≤3/(2L).

Suppose no nonzero integer relation Σ_{u∈U} h_u u=0 has all |h_u|≤2L−2. Then the integral of ∏_{u∈U} f(ut) is exactly (1−2θ)^11 by Fourier expansion; the constant is the only contributing multi-index. The indicator product differs in L1 by at most 11·3/(2L), by telescoping and the measure-preserving maps t→ut. Therefore the even-core safe measure is at least
 (1−2θ)^11−33/(2L).

At θ=1/12 choose L=512. Lower bound (5/6)^11−33/1024=.1023614... >2/21. Consequently every hypothetical 11-even+2-odd failure of the strict 1/12 bound has a nonzero relation with max |h_u|≤1022.

At θ=1/14 choose L=144. Lower bound (6/7)^11−33/288=.0688952... >4/63. Consequently every hypothetical exactly tight board or failure of the strict 1/14 bound has a nonzero relation with max |h_u|≤286.

Both numerical inequalities are inequalities between explicit rationals, no random-family extrapolation. The bound is scale-invariant. This is a rigorous bounded-relation reduction for the S64 question, not proof of confinement: many AP-like and multi-scale configurations have short relations, and a single relation alone cannot identify the finite set of possible shapes.

Archive lenses: [Riesz/weighted support perspective](https://github.com/eliottcassidy2000/math/blob/5644bb8ff9b35b17040eb960ad512972018a4d33/01-canon/theorems/THM-515-lrc-singular-series-is-the-lonely-measure-theta-form.md), [shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [degree-sensitive tail](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033). Peer [15-factor named core](https://github.com/eliottcassidy2000/proven-conjectures/commit/7b5ef1dd634e8d25d7378b00564f054f125d0602) is complementary: our certificate applies to arbitrary relation-free U at a fixed cutoff, not just that named core.
