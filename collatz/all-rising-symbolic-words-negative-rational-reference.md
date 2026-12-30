# Every rising symbolic Collatz word has a negative rational periodic reference

The negative-cycle fresh-reverse product argument [recorded here](./cooled-fresh-distinct-reference-product.md) extends to every finite accelerated exponent word whose linear multiplier exceeds one. This is an exact family of symbolic inverse exclusion theorems, not a proof of Collatz.

## 1. Rational reference for an arbitrary word

Let a_0,...,a_(r−1) be positive integers with total S and q=3^r/2^S>1. Define the forward affine maps

    f_a(x)=(3x+1)/2^a.

Their composition in the given order is T(x)=(3^r x+B)/2^S, where B is a positive odd integer: expanding B, its first term is 3^{r−1}, all later terms contain a positive power of2. Set d=3^r−2^S>0 and ξ=−B/d. The denominator d is odd and coprime3, and ξ has odd numerator over d.

The formal orbit of ξ under the word is a genuine periodic orbit of the accelerated map extended to rational numbers with odd denominator (valuation is that of the numerator over odd denominator). Indeed the intermediate ξ_j is precisely the unique fixed point of the cyclically rotated word beginning at j. The rotated composition has the same multiplier and again a positive odd constant numerator, so every ξ_j is negative with odd numerator over d. Therefore 3ξ_j+1 = 2^{a_j} ξ_(j+1) has 2-adic valuation exactly a_j. No parity validity assumption beyond q>1 was needed. The actual reference period might divide r, and the same arguments apply.

Let L>=1 and choose positive odd y satisfying

    d y+B ≡0 mod 2^{SL+1}.

This is one nonempty odd progression since d is odd. The forward accelerated trajectory follows the given exponent word for L periods: the difference from the periodic reference after every prefix is 3^j(y−ξ)/2^{prefix S}, and its 2-adic valuation at the next step exceeds the reference valuation needed for that step. Inductively every exponent is therefore exact. The endpoint z is positive odd and

    z−ξ=q^L(y−ξ),      v_3(z−ξ)>=rL.

At period boundaries the trajectory rises strictly. If a full forward ascent is desired, rotate the word at a minimum of the partial logarithmic multiplier sums. Because the total log q is positive, every nonempty prefix multiplier after that rotation exceeds one (equality would imply 3^j=2^t for positive j). For sufficiently large y in the stated progression, every intermediate prefix therefore exceeds y as well: there are only r prefix affine maps, each with slope>1, and completed periods increase the positive difference from ξ. Thus arbitrary rising symbolic words admit genuine arbitrarily long repeating positive ascent cylinders.

## 2. Immediate-fresh reference words

Write n_0=B/d=−ξ, and R=rL. An immediate-fresh reverse word at z is one whose first exponent differs from the periodic reference's incoming exponent. Any admissible reverse word of length s<=R also transfers to ξ: each inverse affine edge x→(2^a x−1)/3 loses exactly one unit of 3-adic precision, and d is coprime3. Its reference magnitudes satisfy n'=(2^a n+1)/3, with positive odd numerator over d. The reference inverse word leaves the actual periodic cycle at the first edge and cannot reenter it, since the forward accelerated map is deterministic. Indeed every reference edge has the exact forward valuation a because the preceding numerator is odd. Hence the distinctness argument from the integer cycle applies: none of the subsequent reference states can repeat, and the initial cycle state also does not recur.

If n is the final reference magnitude and lambda=2^{sum a}/3^s, telescoping gives

    lambda=(n/n_0)/prod_j(1+1/(2^{a_j}n_j)).

The s distinct positive odd pre-edge numerators sort to at least 1,3,...,2s−1, so the correction product is at most

    prod_{j=0}^{s−1}(1+d/(4j+2))
    <= exp(d/2)(2s−1)^{d/4}
    <= 2^d (2R)^{d/4} = D_R.

The logarithmic estimate uses log(1+x)<=x and the decreasing reciprocal sum <=1/2+1/4 log(2s−1). These bounds hold for all exponent sizes and all admissible off-cycle reference words, including a final state whose numerator is divisible by3.

The actual lifted endpoint x is positive odd and obeys the affine identity

    x=lambda(z+n_0)−n.

Put G=q^L/(B D_R). If G>=1, the following bracket is positive; using n>=1/d and lambda>=n/(n_0 D_R) gives

    x >= n[q^L (y+n_0)/(n_0 D_R)−1]
      >= G(y+n_0)−1/d
      >= G y−1.

Consequently x+1>=G(y+1)/2 for every nonempty immediate-fresh word of depth s<=R. If n_0>=1, one may strengthen this to x+1>=G(y+1), but the half factor is safe for all references.

## 3. Uniform extra depth growing linearly

Set K=G/2=q^L/[2B·2^d(2rL)^{d/4}]. For all sufficiently large L, K>=1. The estimates exclude smaller endpoints throughout depths 1..R. For any longer immediate-fresh word, apply the same bound to its first R edges, then use the elementary actual inverse inequality

    x'+1 >= (2/3)(x+1)

for every subsequent edge. Thus the exclusion extends through depth R+h wherever (3/2)^h<=K. The extra length is

    h = (log q/log(3/2)) L − O_{word}(log L).

All inequalities can be certified by taking fourth powers and comparing integers. This bound is uniform over the infinite positive progression for the given L and needs no upper cap on individual reverse exponents.

The earlier −5 reference arises from accelerated word (1,2), q=9/8. The one-letter word (1) has reference −1, q=3/2, and gives an extra length asymptotic to L itself. The denominator-based bound here is deliberately coarse; the earlier explicit −5/7 proof gives much stronger constants and handles its two-halving spill.

## Scope

The theorem detects a structural obstruction to finite-depth immediate-fresh inverse meetings for *every* rising symbolic word, and the family can be drawn as a periodic rational reference with exact dyadic and ternary address lifts. It does not rule out sharing the incoming edge and departing earlier, meetings elsewhere, or longer inverses. Such remaining possibilities are essential; positive Collatz convergence is not proved or disproved.
