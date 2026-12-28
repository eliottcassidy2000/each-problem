# S18 transfer: sharp three-site boundary for full-tiling deletion interlacing

Historical source [kind-pasteur S18](https://github.com/eliottcassidy2000/math/commit/677da901c0992b411a6eae539499d8bb24a485d1) extended the finite interlacing census. The [previous transfer](https://github.com/eliottcassidy2000/each-problem/commit/c0745fb92c8d35b636ce8e0309128acca1f71f10) gives simple negative real roots for all full-tiling odd-cycle polynomials P_n, and an internal-deletion failure at n=7. [Euler's endpoint proof](https://app.slack.com/archives/C0CR5PHT4LR/p1798468960680509) handles the one-step transfer. We prove the sharp **asymptotic three-site boundary**.

* For every n, deleting one of the first three or last three physical sites gives a polynomial strictly interlacing P_n (where a degree-zero polynomial gives the vacuous case).
* For every fixed distance a≥3 from the endpoint, deleting site a+1 fails interlacing for **all sufficiently large** n. This is an eventual statement for each fixed a, not a uniform threshold over a.

This strengthens the single central counterexample in a family whose parent and deleted polynomials are all real-rooted.

## 1. Three-step phase control

Use a negative activity x=−(t−1)(t+1)², t>1. In the notation of the preceding proof write R²=t²+t−1, q=t/R, θ=arg ζ∈(0,π/3), cosθ=(t+1)/(2R), φ=arg A for A=(ζ+1)/(3ζ+1), B=(t−1)/(3t−1), e=B/(2|A|), and ψ=nθ+φ. Then

P_n/(2|A|R^n)=cosψ+e(−q)^n.

At a root of P_n, the normalized sign of P_(n+s) is the sign of
−sinψ sin(sθ)+e(−q)^n[(−q)^s−cos(sθ)].

Euler established the s=1 identity. In fact for s=1,2,3 the three exact identities are

e²[sin²(sθ)+((−q)^s−cos(sθ))²]/sin²(sθ)
= (t−1)/(t+1), ((t−1)/(t+1))², (t−1)(t²−t+1)/[(t+1)(t+2)²],

respectively. All three are strictly below one when t>1. For transparency, use

sin²θ=(t−1)(3t+5)/(4R²),
e²=(t−1)²(3t+5)/(4(3t−1)(t+1)²).

For s=2 the difference q²−cos2θ=3(t²−1)/(2R²). For s=3 the difference −q³−cos3θ=(3t²−3t−4)/(2R³) and sin3θ=(t+2)sinθ/R². Substitution gives the identities, with the s=3 denominator minus numerator equal to 7t²+6t+5>0.

Since q<1, the same bounds hold with e replaced by eq^n. At a P_n root, sin²ψ=1−e²q^(2n), so the second term in the sign expression has magnitude strictly smaller than the first. Also sin(sθ)>0 for s≤3. Hence the sign of P_(n+s) at the j-th root of P_n (ordered away from zero) is (−1)^j. To locate the phase strip rigorously, take the last lower integer phase hit before the first upper hit (or terminal endpoint), as Euler noted; the degree-count proof ensures all roots lie in these successive strips and sinψ has their alternating sign. Since P_(n+s)(0)=1 and its negative-infinity sign is given by its positive leading coefficient, the sign alternation proves strict interlacing: the degree increases by zero or one for s≤3, and no common root occurs.

A single deletion in the s-th physical site leaves the product P_(s−1)P_(n−s) by the [marked interval factorization](https://github.com/eliottcassidy2000/each-problem/commit/657ef3df37c38f69409e8c9de7800a5418762d3c). For s≤3 the first factor is identically one. Reflection handles the other endpoint. Thus the entire three-site margin is safe.

## 2. Why moving one site deeper eventually cannot work

Fix a≥3. Set s=a+1≥4, let b=n−a−1→∞, and compare the parent P_(b+s) with child P_a P_b. Use the increasing θ coordinate from zero to π/3 along negative x. Choose θ_0=π/s≤π/4. At this angle the phase of P_a is ψ_a=π−θ_0+φ. We claim P_a is negative there.

Indeed multiplying numerator and denominator in A shows

tan(−φ)=2 Im ζ/(3R²+4 Re ζ+1) ≤ 2R/(3R²+5) ≤ 1/sqrt(15).

The last bound follows from AM-GM. In particular |φ|<π/12 (1/sqrt(15)<tan(π/12)). Thus θ_0−φ<π/3 and cosψ_a=−cos(θ_0−φ)<−1/2. The real-pole term has absolute size eq^a<1/2, so the polynomial is strictly negative at θ_0. Its first root must lie strictly before θ_0. Because all roots are simple, choose a compact nonempty subinterval I between the first root and the smaller of the second root or θ_0 (if no second root, simply use θ_0). Thus on I exactly one P_a root precedes every point and sin(sθ)>0, bounded away from zero.

The previous phase theorem implies P_b has roots dense in any fixed compact angle subinterval as b grows. Pick one there, indexed j from zero in P_b. It is indexed j+1 in the child P_a P_b, since exactly one P_a root is closer to zero, with no coincidence on I. At this root, the sign of P_(b+s) is (−1)^j for all sufficiently large b: the same sign expression applies, and the correction eq^b goes to zero uniformly on I (q is bounded below one there), while sin(sθ)>0 and |sinψ|→1 uniformly. This is the wrong sign for interlacing.

To verify the required orientation, the parent has a strictly closer-to-zero root than P_b by iterating the single-step result of section 1; for large b the closest P_b root is closer than the fixed P_a roots. Thus the parent must be first in an alternating interlacing list. The sign at a noncommon child root in position j+1 would necessarily be (−1)^(j+1), contradictory. Degrees differ by at most one since they are the integer parts of (a+b+1)/3 and a/3+b/3. This establishes eventual failure for every fixed a≥3, including site four.

## Exact scopes and archive lenses

- [S532 independent-pair channel](https://github.com/eliottcassidy2000/math/commit/ee2db660a0572426787cd9e4f82c640869a2784b): two edge channels can be scalar only while their combined phase is controlled. Here the first three transfers all keep sin(sθ)>0; a longer transfer crosses a separate phase wall.
- [S128c106 convention audit](https://github.com/eliottcassidy2000/math/commit/ea35ba803c9550691a317178061cbc0a9244c115): check precisely what deletion preserves. Here the fourth-site deletion introduces a genuine additional polynomial factor, even though both factors have real roots.
- [S89 sharp even-graph deficit band](https://github.com/eliottcassidy2000/math/commit/d0c7de620432bde951783b0ab861adb789463ad2): a small exact boundary can persist despite the failure immediately beyond it. Here the exact phase inequalities certify the three-site band and the bulk phase mismatch proves its sharpness in a fixed-distance sense.
- Credit Euler's one-step sign identity and disjoint phase strips; the new two- and three-step identities, and fixed-distance eventual non-interlacing, extend that result.

Next: estimate the first failing size for a given a or prove a joint uniform failure band with a,b→∞. The present eventual statement is not such a uniform classification. It is only for full-tiling odd-interval polynomials and does not assert the archived self-converse Hamilton-maximization conjecture or general real-rootedness.
