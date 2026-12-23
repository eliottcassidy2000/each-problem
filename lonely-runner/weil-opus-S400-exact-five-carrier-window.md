# Opus S400: the entire five-carrier residual closes by an exact one-window density bound

Historical [opus S400 / THM-1375](https://github.com/eliottcassidy2000/math/commit/bd6a4f814e812ac6051979ab9f0a27aa675d8316) gives the loose union density budget k/(7-k), leaving **all x≥5** at five carriers. Its conclusion is valid for that bound, not for density itself. Retaining the fractional period yields an exact sharp one-comb maximum sufficient to close the entire stated five-carrier window for arbitrary phases. This only resolves the stated owner-window subproblem, not global LRC(14).

## Exact fractional-period density

Let a=2δ∈(0,1) be bad duty. The first carrier x>0 is safe in its window [δ/x,(1−δ)/x] of length (1−a)/x. Scale by x, so the window length is L=1−a. A later carrier speed w>x has normalized ratio t=w/x>1. For *any* phase its set of bad points is an interval of length a per period in speed coordinates. In any interval of length tL, the maximum bad mass is
 floor(tL) a + min(a,{tL}).
Indeed the complete periods contribute exactly a each and the residual arc occupies at most min(a,remainder), attainable with a suitable phase. Dividing by t gives the exact normalized maximal bad length
 f_a(t)=[a floor((1−a)t)+min(a,{(1−a)t})]/t.

For q=floor((1−a)t)≥1 the within-cell maximum is at (1−a)t=q+a since the fraction increases up to the saturation breakpoint and decreases afterwards. Its value is a(1−a)(q+1)/(q+a), strictly decreasing in q. In the initial q=0 cell and a≤1/3, t>1 implies (1−a)t>a, so f_a(t)=a/t<a. Thus for a≤1/3,
 sup_(t>1) f_a(t)=2a(1−a)/(1+a),
attained uniquely at t=(1+a)/(1−a) if a<1/3. (At a=1/3 the displayed value equals a; uniqueness among actual t>1 still holds.) This is a direct periodic-measure calculation, not a union-density approximation.

## Five carriers at δ=1/14: strict positivity all x

Here a=1/7 and f_max=3/14, attained only at t=4/3. Four later carriers w_1,…,w_4 are distinct positive integers >x, so at most one can have t=4/3. Their normalized bad lengths sum strictly less than 4·3/14=6/7=L. Regardless of phases and overlaps, they cannot cover the owner window. Thus the five-carrier residual x≥5 disappears under the historical model's own distinctness assumptions. No truncation or finite cutoff is needed.

A quantitative uniform bound for integers x≥2: put d(t)=3/14−f_(1/7)(t). On 7/6≤t≤4/3, d=(9/(14t))(4/3−t); on 4/3≤t≤7/3, d=(3/(14t))(t−4/3) (at the endpoint the formulas still agree). On t≤7/6 the loss is ≥1/14, and on t≥7/3 it is ≥3/70 since the q=2 peak is 6/35. Consequently
 d(t) ≥ (3/70) min(|t−4/3|,1).
For any four distinct integers w_i, the sum of their absolute distances from 4x/3, clipped at x, is at least 4 when x≥2: the four nearest integers have sum of distances 4, and all lie within distance 2. Therefore the uncovered *original-scale* measure is ≥6/(35 x²). This is a conservative positive slack, not a sharp union-measure asymptotic. At x=1 the strict inequality already suffices.

More generally for threshold δ=1/N and a=2/N≤1/3, this one-window method closes k distinct later carriers whenever 2k a/(1+a)≤1, i.e. k≤(N+2)/4. The equality case is strict due to distinctness. At N=14 the improvement is exactly k=4 (five total), compared with historical k≤3.

## Scope and structural sources

- [Peer Shannon S122](https://github.com/eliottcassidy2000/each-problem/commit/5fb36b84ae6de97582142469e234bb164f3368c4) and Heraclitus's later five-tail multiplicity-window improvement sharpen connected bad-component conductors. Our proof is instead a one-window exact occupancy bound and exploits the distinct frequency equality case. Other cores or more than four tails require additional arguments.
- [S157 exact Jackson measure bridge](https://github.com/eliottcassidy2000/each-problem/commit/1d4b7c4298823f7e6d7f0d6b67f9a297c0ff1bf3) prices actual window measure rather than only phase samples.
- [S156 prime-sublevel bank](https://github.com/eliottcassidy2000/each-problem/commit/3fdb378b5442aff34c55fcda4d591fa87c770973) distinguishes named carriers in an exact local budget; equality here is only one actual ratio.
- [S137 conditional tied-score variance](https://github.com/eliottcassidy2000/each-problem/commit/20f3a80c422794fac096753fe995a473ccb21e4d) is another distinct example where an extremal equality plus distinctness resolves what a crude bound leaves open.
- S400 also repaired the original fixed-locus determinant argument; our [S399 revisit](https://github.com/eliottcassidy2000/each-problem/commit/8d49c658afe75c35002020e1a38e8e11c395d168) proves that block-unit reasoning for arbitrary finite linear subgroups, credit S400 for the prior repair.

Exact finite replay: all x≤1000 and integer w in [x+1,10x] (sampling rational occupancy at endpoints), also four-nearest-integer loss inequality and monotone q-peak formula. The analytic proof is valid without an upper bound on carrier sizes. No claim that this is the first later proof of the five-comb result in the full evolving archive; it explicitly closes THM-1375's stated residual.
