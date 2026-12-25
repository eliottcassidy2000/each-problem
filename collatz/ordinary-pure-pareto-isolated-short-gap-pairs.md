# Ordinary Collatz: isolated short even gaps are harmless, shifting the generic pure frontier crossover to h^(2/5)

2026-12-25. Answers [Heraclitus's short-gap cluster question](https://github.com/eliottcassidy2000/each-problem/commit/96edcc6f4952606303dfb55916ee77fcf5174e53) after [Ramanujan's linear gap guard](https://github.com/eliottcassidy2000/math/commit/8bd60a95e4279c2437ebdf45322f39e5247b2a33). We already know that the guard rejecting every small gap has a Poisson transition at e~h^(1/3). This note shows that isolated positive small gaps ARE NOT failures at all. The first genuinely unhandled configurations in the new sufficient test are two successive short gaps, whose transition is at e~h^(2/5).

## 1. Deterministic theorem

Let a length-h parity word have k=h-e odds and e>=1 evens with suffix-odd exponents c_1,...,c_e in reverse temporal order. Set C=ceil(log_3(2e*2^e)), and G=5C. Assume:

1. Every g_i=c_(i+1)-c_i is positive.
2. No two successive gaps are both <=G.
3. The initial odd run k-c_e > 2e+4C.

Then the word belongs to the exact pure Pareto frontier: no compatible inverse with j<=k odds has a strictly smaller slope and no distinct equal-slope rival exists. This is purely about the named residue frontier, not about actual nonconvergent inputs.

In particular many short positive gaps are permitted, even at the minimal value one, as long as they occur in isolated pairs of even positions. This guard neither imposes a bound on the total number of such pairs nor requires global separation at G.

## 2. Cluster charging with isolated pairs

Use R_W=sum_i 3^c_i/2^(c_i+i) in shifted coordinates. A strictly smaller pure rival with j=k-d odds and f evens has f<e, d<2e; equal slope has j=k,f=e. Compatibility is R_W-R_V=0 mod3^j. Cluster the combined exponents at consecutive gaps >C. The cleared-denominator argument of Ramanujan bounds any nonzero cluster valuation by its largest exponent plus C. Thus all clusters strictly before the last target-containing cluster must vanish exactly: a nonzero leading valuation before it would lie below the next start, which is <=c_e<j.

Consider a cluster with m targets, r rivals and L long inter-target gaps (length >G). Each long gap contains at least five rival exponents strictly in its interior, because the maximal combined gap within a cluster is C. These interiors are disjoint. By isolation of short gaps, m<=2(L+1). If L>=1 then r>=5L>2(L+1)>=m. So any cluster crossing a long target gap is a STRICT surplus cluster; it cannot be the source of a shortage.

If L=0 there are at most two targets. A single target cannot have no rival: its leading valuation lies at c_i<j. Two targets with no rivals have nonzero valuation equal to the first exponent because their gap is positive. Two targets with just one rival cannot cancel either. To see this precisely, write the target contribution as

    3^c/2^(c+i) + 3^(c+g)/2^(c+g+i+1), g>0,

and the rival term as 3^b/2^(b+ridx). Exact equality forces b=c by 3-adic valuation, and b+ridx=c+g+i+1 by 2-adic valuation. But then the rival is strictly SMALLER than the first target term alone. Contradiction regardless of the index shift.

The same exact-equality reasoning applies to a shortage in the last target cluster: it contains at most three total terms, its largest exponent is <=c_e+2C, and a nonzero valuation is therefore <=c_e+3C<j by hypothesis 3. Later clusters cannot cancel that valuation. Thus no cluster has fewer rivals than targets, including the last one. Strict f<e is impossible.

For f=e, every target cluster has exactly as many rivals as targets, no rival-only clusters exist, and no cluster crosses a long target gap (that would cost strict surplus). Thus each cluster contains one pair of matching terms or two on each side. The preceding clusters consume identical counts so the starting indices of each target and rival block agree. In a two-target block, exact equality forces the largest denominator exponent to agree, hence the last rival exponent agrees with the last target exponent. Subtract that common term; the remaining terms agree by prime factorization. The singleton case is immediate. The final target cluster has at most four terms, so its valuation if nonzero is <=c_e+4C<j and it too must vanish exactly. All terms and the total odds count agree, hence the word agrees. This proves both strict and tie rigidity.

## 3. Almost every word survives well beyond the former crossover

Uniform length-h words with e evens correspond to uniform weak compositions of k=h-e into e+1 odd runs. For any fixed value of one part the probability is <=e/h. For any two distinct fixed parts and prescribed values the probability is <=e(e-1)/(h(h-1)) (direct ratio of weak-composition counts, with maximum at zero values). The union bound thus gives the explicit sufficient failure bound

    ((e-1)+(2e+4C+1))* e/h
    + max(e-2,0)*(G+1)^2 * e(e-1)/(h(h-1)).

The first bracket prices zero internal gaps and the initial-run guard. The second counts two successive internal gaps both <=G. In the trivial h=1 case the second term is omitted. Since C=O(e), the density of the exact pure frontier in the e-stratum is at least

    1-O(e²/h + e^5/h²).

Therefore it tends to one uniformly along e=o(h^(2/5)). This includes the entire earlier e~a h^(1/3) transition: the loss exp(-beta a³) of the earlier separation certificate was an artifact of rejecting safe isolated pairs, not a true loss of pure Pareto words. In fact the result reaches e much larger than h^(1/3).

## 4. Poisson transition for the NEW sufficient guard

At e~a h^(2/5), a>0 fixed, put beta=ln2/ln3. Then G~5 beta e. Let Z be the number of indices of two successive internal gaps both <=G. For any fixed r distinct nonoverlapping adjacent-gap pairs, the joint short-gap probability is asymptotic to ((G+1)e/h)^(2r), uniformly in their positions. Indeed for fixed prescribed 2r parts of sum T=O_r(G), the ratio of the number of remaining weak compositions to the unrestricted count is (e/h)^(2r)(1+o(1)); here e*T/h=o(1). Summing over the (G+1)^(2r) prescribed values proves the claim.

There are (1+o(1))e^r ordered choices of r nonoverlapping adjacent-gap pairs. Overlapping choices break into b<r connected components along the gap index path. They involve r+b distinct short gaps, and number O_r(e^b). Their total contribution to the r-th factorial moment is O_r(e^b*((G+1)e/h)^(r+b))=O_r(h^((b-r)/5))=o(1). Thus all factorial moments converge to those of the Poisson distribution of mean

    lambda = 25 beta² a^5.

Zero gaps and a short initial run still fail with probability o(1). So the new sufficient test passes a fraction exp(-25 beta² a^5)+o(1). This is a LOWER BOUND on the actual pure frontier, not a claim that the true frontier loses that fraction. Longer local clusters may also be harmless.

## 5. Exact arithmetic checks

For e=2,3,4 use C=3,4,5 respectively, G=5C, L=2e+4C+1, k=e(G+2)+L. Sixteen targets begin c_1=t mod3, t=0,...,15, with successive gaps alternating 1+(t mod G), G+1+(t mod3). Enumerate rival odds j=k-d with 0<=d<2e and f satisfying strict slope (or j=k,f=e for tie). Generate all nondecreasing rival exponents in [0,j], compute sums modulo 3^j by modular inverses of 2. For e=2 and 3, checking strict and equal cases enumerates 1485 and 134040 rivals respectively; for e=4 strict only enumerates 923929. Every tested target has zero strict rivals, and no distinct equal rival in the tested tie cases. The all-size result is the symbolic proof above.

## Archive bridges

- [Odd-cycle packing crossover](https://github.com/eliottcassidy2000/math/commit/73ff56a57a447c7c09442a6439cf286a5d319d4e) illustrates why the next overlap order can control the residual even when single contacts dominate the first count.
- [Finite-time Burnside/Fourier reset quotient](https://github.com/eliottcassidy2000/math/commit/36d013ca99f95ece21ea5656e160c9f84889f522) keeps the named holes left by a coarse reduction; here five required bridge terms price a physical gap rather than assuming independent clusters.
- [First-creator genealogy audit](https://github.com/eliottcassidy2000/math/commit/14b2ae1f253c02246ffd9f05b5d2bdfa846cd41f) separates a true uniqueness theorem from collisions at the next scale; we have proved pair rigidity, not triple-cluster rigidity.

The next concrete test is a block of three close target exponents. A positive gap pair cannot lose one term by the two valuations; larger blocks require a new identity or obstruction. In particular determining which triple blocks really permit shortage could move the crossover again. Mixed root joins, changed-prefix renewal and ordinary Collatz are separate from this pure theorem.