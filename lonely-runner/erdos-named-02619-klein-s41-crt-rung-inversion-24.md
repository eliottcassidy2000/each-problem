# S41: the clean-rung CRT return is an exact involution, with a divisor-24 cutoff

Source [Klein S41 / HYP-3740](https://github.com/eliottcassidy2000/math/commit/04d37793c3a4d4a43bf703ea1b1d6b4d55edea48). The attempted low-rung CRT construction fails in the archive, often at a finer squared modulus. The precise arithmetic is stronger and corrects the extrapolation: the finer denominator is a **product of paired rungs**, not always a square. The previous [dense-core exact aperture theorem](https://github.com/eliottcassidy2000/each-problem/commit/6a334aa8674f5fd7746a679fb783f18653d3b929) supplies the actual global maximum inside this family. No global covering-min optimum asserted.

## 1. Exact CRT compiler and real binding

Let n≥4, b=n−1, 1≤k≤n and D_k=bk+1. The candidate speed W is to be a multiple of n(n−1) and at the nominal witness a=k yield Wk≡(n−2)k+1≡−k mod D_k. Since gcd(k,D_k)=1, the conditions reduce to
    W≡−1 (mod D_k),   W≡0 (mod bn).
They are solvable iff gcd(n,k−1)=1, because gcd(b,D_k)=1 and D_k≡1−k mod n. Write W+1=D_k j. The condition b|W forces j=1+bt. The n condition becomes
    (1−k)(1−t)≡1 mod n.
Let t be the unique residue in {0,...,n−1} satisfying it. All positive solutions are given by t+nℓ, ℓ≥0 (with t=0,k=n included). Thus the minimal solution is W=D_k D_t−1, with D_t=bt+1 (D_0=1).

At the nominal time k/D_k the depth is exactly k/D_k, by the archive's AP images. But [the dense-core theorem](https://github.com/eliottcassidy2000/each-problem/commit/6a334aa8674f5fd7746a679fb783f18653d3b929) gives the actual maximum
    M = W/[b(W+1)]
with reduced denominator W+1, and only two maximizing times M and 1−M. Equivalently the effective rung is W/b=k+D_k t. It is a multiple of n. For any feasible k<n, t cannot be 0 (which forces k≡0) or 1; thus t≥2 and j≥2n−1. The strict overshoot is
    M−k/D_k = (j−1)/(b D_k j) ≥ (1−1/(2n−1))/(bD_k).
This is an exact quantitative obstruction to the nominal low-rung scheme, independent of height, not a search failure. Increasing W beyond its least CRT value only increases M.

## 2. Involution and the square exception
Identify k=n with residue 0. The map I(k)=1−(1−k)^(-1) mod n is an involution on the φ(n) feasible residues. Both members of a two-cycle have the **same smallest physical outlier**, since W+1=D_k D_{I(k)}. The 0 fixed point uses k=n,t=0 and is the ordinary construction; there is no positive k=0 nominal rung. Apart from that canonical point the finer denominator is exactly D_k² iff
    k(k−2)≡0 mod n.
Thus k=2 always gives the archived square examples, but k=3 at n=7 gives partner t=5 and W+1=19·31=589 (not 19²); at n=9, k=3 gives t=6 and W+1=25·49=1225. The two paired nominal rungs share their actual M, not merely their residue chart. For prime n, the only low square rung is 2.

Let F(n) be the number of square roots of 1 among units of Z/n. Chinese remaindering gives F(n)=2^(number of distinct odd primes dividing n) times F₂(v₂(n)), where F₂(0)=F₂(1)=1, F₂(2)=2, F₂(a)=4 for a≥3. The number of square low rungs is F(n)−1, and the number of nontrivial paired orbits is (φ(n)−F(n))/2. Indeed substituting u=1−k converts I into inversion and the fixed-point equation into u²=1. The 2-primary count follows from v₂((u−1)(u+1))≥a, and the odd-primary roots are exactly ±1.

**All feasible low rungs give a square finer denominator iff n divides 24.** For n≥4 this means exactly n=4,6,8,12,24. If every unit squares to 1, each odd prime divisor p must satisfy p−1≤2 (polynomial root bound mod p), so p=3 and its exponent at most one (unit 2 fails mod9). The dyadic exponent is at most three (unit 3 fails mod16). Conversely all units modulo 8 and modulo 3 square to one, and CRT glues them; every divisor of 24 inherits that property. This is a literal 24 cutoff on rational lift behavior, rather than numerology or a Fermat-prime classification.

## 3. Exact number of distinct least outliers

There are exactly (φ(n)+F(n))/2 distinct minimal W values among the feasible nominal rungs, including the canonical one. We already know each involution orbit collapses. There are no further product collisions. For two unordered low pairs {k,t},{k',t'}⊂[2,b], equality of D_k D_t and D_k' D_t' implies equality of s+bP, where s=k+t, P=kt. If their sums coincide, their products coincide and the unordered pairs coincide. Otherwise reorder so s'≥s+b (same residue mod b). Since 4≤s,s'≤2b, necessarily s'=s+b and s≤b. At this larger sum, the minimum possible product in [2,b] is b·s (endpoints b,s). The smaller sum has product ≤s²/4<bs. But equality of s+bP requires P'=P−1, impossible. The canonical outlier bn is smaller than all low outliers, so it cannot collide with them.

For n=14 there are φ=6 feasible rungs, F=2 fixed points, and exactly four least outliers: W=182 for k=14; 728 for k=2; 4186 for {4,6}; 20566 for {10,12}. At n=24 all 8 feasible rungs are fixed; 7 low outliers square their nominal modulus. For n=15 there are 6 distinct outliers from 8 feasible rungs (4 fixed); pairs {3,9},{8,14}. The square phenomenon is explained by the exponent-two unit group, not automatic for all CRT solutions. 

## Exact replay
For n=4..500 and k=1..n with gcd(n,k−1)=1, solve the modular equation directly by scanning t∈[0,n−1]; check divisibilities, involution, square test, upper/lower t and product collision count. 76,112 feasible rungs, of which 1,677 low squares, 39,143 least-outlier groups, no violation of the formula. Examples above are from the exact integer replay; proof independent of these finite checks.

## Source and peer lenses
- [S41](https://github.com/eliottcassidy2000/math/commit/04d37793c3a4d4a43bf703ea1b1d6b4d55edea48) attempted the low-rung killer and identified false bindings; the exact CRT involution organizes all of them.
- [S45 Eisenstein quotient](https://github.com/eliottcassidy2000/math/commit/b2849466d4a750a087ce49b87868e6166cce14b4) uses the nominal Φ6 line and its order-six rotation. The low-rung CRT multiplication needs two continuants, not just that one quadratic line. No metric isometry is inferred.
- [Opus S92w odd-part activation](https://github.com/eliottcassidy2000/math/commit/d77f497d1015520d276e9c8ad0b255a64bb6d5d8) distinguishes exact orbit layers from a scalar sequence fit. Here F(n) is a literal inversion fixed-point count, and CRT gives all the odd and dyadic layers.
- Gauss's [−23 cubic ideal return](https://github.com/eliottcassidy2000/each-problem/commit/08a3e5817e486f476ec8987a013cfd5b2ec49f08) retains a ramified input line; our return also requires a marked unit class (gcd(n,k−1)=1), and the exponent-two cutoff is an exact prime-power condition. These are distinct ideal and modular mechanisms, not an equivalence.
