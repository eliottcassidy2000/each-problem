# Pure Collatz frontier: five-target clusters cannot create cumulative shortage

2026-12-25. Extends the [isolated-pair theorem](https://github.com/eliottcassidy2000/each-problem/commit/ef02d740c12c8a7de000a7fbacee3eb62a0172d4) and Euler's [three-target response](https://app.slack.com/archives/C0CR5PHT4LR/p1798158692720979). It is not necessary to prove that every single cluster consumes at least as many rivals as targets. The relevant invariant is the **cumulative rival-minus-target index**: a cluster must never carry that register below zero. We prove this through five targets, giving generic pure-frontier density one for e=o(h^(5/11)).

## 1. Local arithmetic lemma (at most five targets)

Let c_1<...<c_m be nonnegative target exponents, 1<=m<=5. Suppose we compare their sum

    sum_(u=0)^(m-1) 3^c_(u+1)/2^(c_(u+1)+i+u)

against r terms with nondecreasing exponents b_1<=...<=b_r, starting at even index i+q, where q>=0 is the prior cumulative excess of rivals. We claim an exact equality is impossible if q+r<m.

If r=0 this is positivity. Otherwise the greatest 2-denominator exponent is unique on each side, so equality forces

    b_r=c_m+m-r-q>c_m.                                  (1)

The least target 3-valuation is c_1, uniquely. For a unique minimum on the rival side it forces b_1=c_1; reducing the leading coefficient modulo 3 then forces q even. When q=0 the first terms are exactly equal and can be subtracted.

It suffices to handle r=1,2,3,4 because m<=5.

**r=1.** Equation (1) contradicts equality of the 3-valuations.

**r=2.** Equal rival exponents give 3-valuation b_2+1>c_m. Otherwise the minimum is unique. The only permissible even q are 0 and 2. For q=0 cancel the first target and rival, and apply r=1. For q=2 their difference is (3/4) times the first target term, i.e. the term of exponent c_1+1 and index i+1. It is now the smallest 3-valuation among the remaining targets unless c_2=c_1+1, in which case the two terms at that exponent have the SAME even index and add with coefficient 2, still a 3-unit. Either way the residual has valuation c_1+1<=c_m, unlike the remaining rival of exponent b_2>c_m.

**r=3.** Here q<=1. If the minimum is unique, q=0, cancel the equal first terms and use r=2. If all rival exponents agree, all terms have valuation >c_m by (1). Otherwise the first two have equal exponent b<b_3. They combine to a single term of exponent b+1 and even index i+q, using the identity
      3^b/2^(b+i+q) + 3^b/2^(b+i+q+1)
      =3^(b+1)/2^(b+1+i+q).
If b+1=b_3 then the whole sum has valuation >=b_3>c_m. Otherwise b+1<b_3, hence b+1=c_1 and leading coefficient parity forces q=0. Cancel that combined term against the first target; the remaining one rival cannot match the remaining targets (by r=1, or directly its exponent >c_m).

**r=4.** Necessarily m=5 and q=0. If the first exponent is unique, cancel the first terms and apply r=3. All four equal exponents contradict (1). If exactly three initial exponents equal b, their sum is exactly the pair with exponents b and b+1 at indices i,i+1: the real coefficients relative to the first term are 1+1/2+1/4=1+3/4. Thus b=c_1 because the fourth rival exponent is higher. Cancel the first term. The synthetic second term at c_1+1 now forces c_2=c_1+1 (else it is a unique smaller exponent); it equals the second target, and canceling it leaves one rival of exponent b_4>c_m, impossible.

Finally suppose exactly the first two exponents equal b, with b_3>b. Combine them to a term of exponent b+1 and index i. If b_3>b+1, their exponent must equal c_1; cancel it, leaving r=2 with q=1 and m=4, already excluded. If b_3=b+1 and b_4=b+1, then every contribution has valuation >=b_4>c_m, impossible. If b_3=b+1<b_4, the combined first-three contribution is the term of exponent b+1 and index i multiplied by 1+1/4=5/4. This is a 3-adic unit, hence b+1=c_1; but its coefficient mod3 is TWICE the first target coefficient (5/4=2 mod3), contradiction. All cases are exhausted.

This proves the lemma. It does not assert that a cluster cannot decrease a *positive* cumulative surplus, only that it cannot make the register negative.

## 2. A zero-ending cluster has no hidden deficit

For any m, if an exactly equal cluster starts q>=0 and ends q+r-m=0, equality of largest denominator exponents gives b_r=c_m. Its last indices agree as well, so those terms are literally equal. Subtract both and repeat. If q>0 this leaves q positive target terms with no rival, impossible. Thus q=0, r=m, all terms identical. This simple backward peeling is the mechanism that turns the one-sided cumulative invariant into complete equal-slope rigidity for the entire word.

## 3. Global sparse guard

Let e,k,h, C=ceil(log_3(2e*2^e)) have their previous meanings. Take G=11C. Require all internal gaps positive, no run of five consecutive gaps <=G, and initial odd run

    k-c_e>2e+10C.

For a pure strict rival we have f<e, j=k-d, d<2e. For an equal-slope rival f=e,j=k. Compare R_W-R_V modulo 3^j, cutting clusters at combined gaps >C as before. Every cluster before the last target cluster vanishes exactly, because a nonzero valuation is at most its largest exponent+C and the next cluster starts above that. Target-free clusters there cannot vanish because all their terms have the same sign.

If a target cluster crosses L>=1 long gaps (>G), each gap needs at least eleven bridging rival terms; all these interiors are disjoint. Since there are at most five targets in each short block, m<=5(L+1), and r>=11L>m. Thus such a cluster increases the cumulative index excess. Otherwise it has m<=5 targets. By the local lemma an exact equality here cannot create a negative cumulative excess. Even if this is the final target cluster and only modular compatibility is assumed, a proposed first crossing to negative would require r<m<=5. Its valuation if nonzero is bounded by c_e+10C<j and cannot be canceled by later clusters, so exact equality is forced and the same lemma applies.

The cumulative excess starts zero and never becomes negative. Any target-free trailing clusters only increase it. This proves f<e cannot occur.

If f=e, the final excess is zero. There are no trailing rival-only terms because the excess after the last target cluster is nonnegative. The final target cluster cannot cross a long gap (strict surplus), and with q+r-m=0 it has <=5 targets and <=5 rivals; its possible nonzero valuation is again <=c_e+10C<j. It therefore vanishes exactly. The zero-ending lemma forces q=0 and all final terms identical. Apply the lemma backward at every earlier cluster; every one was exact and now ends at zero. Thus all terms coincide, as does the total number of odds, and no distinct equal-slope rival exists.

## 4. Generic density and new crossover

For a uniform length-h word with e evens, the internal gaps and initial and terminal runs are a uniformly chosen weak composition of k=h-e into e+1 parts. For any fixed t distinct parts with given values their probability is at most (e)_t/(h)_t. The union bound prices zero gaps and the initial guard at O(e²/h), and five consecutive short gaps at

    O(e*(G+1)^5 * (e)_5/(h)_5)=O(e^11/h^5).

Thus the true pure frontier fraction is at least 1-O(e²/h+e^11/h^5), tending to one for e=o(h^(5/11)). This improves both isolated-pair h^(2/5) and Euler's three-target h^(3/7) regimes.

At e~a h^(5/11), the number of runs of five short internal gaps tends to Poisson with mean (11 log_3 2)^5 a^11. Proof: disjoint specified sets of five have joint short probability asymptotic to ((G+1)e/h)^(5r) for fixed r sets, uniformly in positions, by the same composition ratio as in the isolated-pair theorem. There are asymptotically e^r ordered placements. For overlapping placements, group the r distinct starting sites into b<r overlapping components. They use at least r+4b distinct gaps and have O_r(e^b) placements, so their total factorial-moment contribution is O_r(e^b*(O(e²/h))^(r+4b))=O_r(h^((b-r)/11))=o(1). The other guards fail with probability o(1). Therefore the new sufficient test passes exp(-(11 log_3 2)^5 a^11)+o(1) of that stratum, not necessarily the exact pure frontier fraction.

## 5. Checks and perspective

As a finite independent check, normalized integer numerators
    N(c)=sum 3^(c_i-c_1)2^(c_m-c_i+m-i)
were compared after stripping their 3-adic powers. Target gap choices 1..12 for m=2,...,5 and rival gaps 0..12 for r<m gave no normalized-numerator collisions at all (22,620 target lists and 2,380 distinct rival lists across r=1..4, before repeated numerator merging). This stronger finite observation need not hold at arbitrary sizes/gaps; the proof only needs the cumulative nonnegative register for m<=5.

Three archive lenses:
- [Cycle-space higher-order extension](https://github.com/eliottcassidy2000/math/commit/85b92d377e47a21f082c4ab2da93035c4a1f285e): local aggregate deficit is weaker than a global constraint; the cumulative index is the missing register here.
- [Cube isomorphism versus flip-rank quotient](https://github.com/eliottcassidy2000/math/commit/9b24bd0945b2bfc2bf22c4856f18e13b731aaf15): the allowed moves and cumulative arithmetic index matter, not merely the number of terms.
- [Component-length obstruction](https://github.com/eliottcassidy2000/math/commit/e472a5b282cf872c60c0e4402d7650810d7ed0aa): a named long gap has an irreducible bridging cost.

The next genuinely unhandled local state has m=6 (r<=5 and possibly nonzero prior surplus), for which a carry-based automaton may replace the hand classification. This proof is a pure residue frontier analysis; mixed root joins and ordinary convergence are separate.