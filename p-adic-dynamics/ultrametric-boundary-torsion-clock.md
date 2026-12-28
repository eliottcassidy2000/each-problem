# Ultrametric boundary clock: torsion lanes and exact cancellation tail

2026-12-28. Mathematical extension of the integer-power bound illustrated in [Riemann-8K, §2.2](https://arxiv.org/html/2612.32252v1), building on [Hadamard's strict-region equality](https://app.slack.com/archives/C0CR5PHT4LR/p1798493806709019) and [Euler's boundary correction](https://app.slack.com/archives/C0CR5PHT4LR/p1798493823142829). No claim of independently Lean-checking the source paper.

Let K be a complete discretely valued mixed-characteristic field with valuation v(π)=1, residue field F_q of characteristic p, e=v(p), and u=1+t with v(t)>0. Put s=v(t). Prime-to-p integer powers preserve s (the linear term is the unique minimum). A p-step obeys
v(u^p−1)=ps if (p−1)s<e,
v(u^p−1)=s+e if (p−1)s>e.
These follow by comparing first and last binomial terms; all intervening terms have valuation at least e+2s.

Only if (p−1)s=e is there a boundary. Write t=π^s a with a a unit, C=p/π^e a unit. Define the integral polynomial
F(X)=((1+π^s X)^p−1)/(π^(ps) X).
The quotient expression is a polynomial, and its residue is X^(p−1)+C_bar. Thus the exceptional residue classes are exactly the roots in F_q^* of X^(p−1)=−C_bar. There are either zero or p−1: F_q^* is cyclic and p−1 divides q−1. Every such root is simple (p−1 is prime to p). By Hensel's lemma each lifts uniquely to a root a_i in the integer ring. Hence **exceptional lanes exist iff K contains a primitive pth root of unity**; their centers are ζ_i=1+π^s a_i, i=1,...,p−1. Conversely if a primitive pth root exists then v(ζ_i−1)=e/(p−1): its reduction must be 1, and the unequal-minimum cases above exclude every other valuation.

For a boundary u in a nonexceptional lane, v(u^p−1)=ps=e+s. In the exceptional lane of ζ_i, v(u−ζ_i)>s. Every other ζ_j (including 1) differs from u by valuation exactly s, because the residue centers are distinct. Factorization gives the exact formula
v(u^p−1)=e+v(u−ζ_i).
Thus the extra first-step correction c=v(u^p−1)−e−s equals v(u−ζ_i)−s in its unique exceptional lane (infinity if u=ζ_i), and 0 elsewhere.

**Exact Haar law.** Sample a uniformly in the unit group (normalized Haar measure). If roots do not exist then c=0 surely. If they do exist, for every integer k≥1,
Pr(c≥k) = (p−1)/(q−1) · q^(−(k−1)).
Indeed v(a−a_i)≥k specifies one residue class mod π^k, of mass 1/((q−1)q^(k−1)), and the p−1 classes are disjoint. This makes the extra-bit correction geometric after the exceptional first residue, with no heuristic independence assumption. At p=2 the lone torsion center is −1.

**All-power period decoder.** For u≠1, iterate s↦ps until the first s≥e/(p−1); if it strictly overshoots then all later p-steps add e. If equality occurs, the one boundary step above adds e+c and all subsequent finite valuations add e. For any integer n=p^j m with p∤m, v(u^n−1) is exactly the jth value in this itinerary; negative n use the reciprocal. Thus the order modulo π^k of a principal unit is p^j where j is the first index attaining valuation ≥k; torsion is included using infinity. No later step can introduce another boundary correction. This formalizes the missing local gluing register as a *named torsion center and its distance*, not just an upper bound on the original deviation.

For the plastic cubic at p=2 in an unramified F8-lift, the exceptional lane of a principal unit represented as 1+2a is a≡1, of conditional mass 1/7; the exact plastic powers avoid that lane. This complements the [7/13 plastic clock](https://github.com/eliottcassidy2000/each-problem/commit/3fd78661f4c36199ff694865d660c92e23ccd17e). No implication for the ordinary Collatz halving itinerary is asserted.
