# Reverse parity and mod-nine budget: an elementary power-saving fast-set floor at 3.77 ln n

Weil chronological transfer 268/5415, index 4913. Source Opus:S64 (2026-10-27), pinned [Proposition F](https://github.com/eliottcassidy2000/math/blob/3858d2afca72fb97a46a3601a6ae4b1e6e99a812/05-knowledge/results/collatz_three_pillars_mazur_external_20261027.md). Its elementary power-saving floor is 3.307 ln n. Here the literal integer reverse tree saves extra bits. This is not a claim of best known density-only stopping-time constant: [Inselmann, arXiv:2402.03276](https://arxiv.org/abs/2402.03276) gives a much longer typical shortcut approximation, and [Applegate–Lagarias](https://arxiv.org/abs/math/0103054) concerns infinitely many slow trajectories. Compare the precise counting strength and conventions.

**Theorem.** For ordinary Collatz total stopping time tau (odd step 3x+1, even step x/2, infinity if 1 is never reached), there is c>0 such that
```
# {n <= X : tau(n) <= 3.77 ln n} = O(X^(1-c)).
```
No convergence hypothesis or independence of odd-adic digits is used.

**Reverse budget.** Let T(x)=(3x+1)/2 on odd x and x/2 on even x. For a fixed positive terminal y, encode a length-k inverse word with d odd inverses as d successive blocks of j_i doublings followed by (2w-1)/3, then leftover doublings. The j_i parity is forced by the current residue mod 3 (and if divisible by 3, no odd inverse can occur). Write j_i=epsilon_i+2t_i with epsilon_i in {0,1}. The t_i determine every epsilon_i inductively, so their total is at most floor((k-d)/2), and the leftover count is fixed. Hence #words <= binom(d+floor((k-d)/2),d).

There is a stronger literal integrality restriction. For every block except the last, the output of the odd inverse cannot be divisible by 3, since subsequent doublings preserve that divisibility and no next odd inverse would be possible. Among t_i modulo 3, exactly one class gives a divisible-by-3 output: under integral inversion 2^(epsilon_i+1)4^t_i w runs through all three residues 1,4,7 modulo 9. For 0<z<1, the largest possible weight sum of allowed t_i is P(z)=(1+z)/(1-z^3). The last block can have weight sum 1/(1-z). By induction on remaining blocks, even though the excluded class depends on the preceding exact state, the total weight is at most P(z)^(d-1)/(1-z). Since sum t_i <= (k-d)/2, each word has weight >= z^((k-d)/2). Thus
```
M_k,d(y) <= z^(-(k-d)/2) P(z)^(d-1)/(1-z),   d>=1.
```
For d=0 there is just one word. For reverse words from 1 with raw time at most R and e odd inverses, the raw cost for each odd shortcut is 2, and the remaining cost is the number of doublings. The same argument gives
```
B_R,e <= (R+1) z^(-(R-2e)/2) P(z)^(e-1)/(1-z), e>=1.
```
The factor R+1 allows all possible leftover doubling counts. For e=0 use R+1. These upper bounds include paths passing through 1 prematurely, which only enlarges the count. The inverse branch is a positive odd integer whenever its integral value is positive.

**Join the two budgets.** Take n in [2^k,2^(k+1)). Its first k shortcut inputs occur before any first hit of 1, since T^j(n)>=n/2^j>1 for j<k. The classical exact parity-word bijection modulo 2^k gives each k-bit word once on this shell (induction: appending one bit picks one of the two lifts, since the affine numerator multiplier is odd). Thus for any fixed epsilon>0, all but O(k 2^(k H_2(1/2-epsilon))) sources have d/k=alpha in [1/2-epsilon,1/2+epsilon]. Their endpoint y=T^k(n)>=3^d by nonnegative carries. First k shortcuts cost k+d raw steps. If tau<=C ln n, the suffix has raw time R <= C(k+1)ln2-k-d, and e odd shortcuts among ell shortcut steps. The positive affine numerator identity gives 2^ell >= 3^e y. Therefore R>=ell+e>=d log_2(3)+(1+log_2(3))e.

Use z=2/5 for the prefix and w=4/5 for the suffix. Define r=C ln2-1-alpha and E=(r-alpha log_2 3)/(1+log_2 3). Negative E means no asymptotically feasible suffix. Counting all endpoints then all prefix inverse words, summing polynomially many d,e, the logarithmic exponent in units k is bounded by
```
F(C,alpha) = alpha log_2 P(z) - (1-alpha)/2 log_2 z
             + (r/2) log_2(1/w) + E log_2(w P(w)).
```
Indeed w P(w)>1, so the maximum suffix exponent is at its largest allowed e. Constant O(1) errors from the shell endpoint and integer roundings affect only a constant multiplicative factor (polynomial factors are harmless). The formula also upper-bounds the e=0 case when E>=0.

At C=377/100 and alpha=1/2, r<1.1132, log_2 3>1.58496, E<.1241. P(2/5)=175/117, P(4/5)=225/61. In natural log units, the exponent is strictly less than
```
.5*.402613 + .25*.916292 + .5566*.223145 + .1241*1.082084
= .6888686314 < .693147 < ln 2.
```
All the log inequalities can be certified using ln a = 2 sum_{j>=0} ((a-1)/(a+1))^(2j+1)/(2j+1), with the tail after 30 terms bounded by 2 |u|^61/(61(1-u^2)); for log_2 3 use ln3>1.09861228 and ln2<.69314719. Consequently F<1, and continuity gives a fixed epsilon>0 with a strictly subunit exponent uniformly in alpha in that interval. Combining with the atypical word bound, absorbing polynomial factors, and summing dyadic shells proves the theorem. This is a bound on actual integer orbits, not a random-word prediction.

**Replay.** Exhaustive positive reverse-word recursion for y=1..30, shortcut depth k=0..12, all d: 2,730 checks of both the binomial and weighted bound. From y=1, raw budgets R=0..18, all e: 100 checks (including repeats and non-first-hit words). Reproduction:
```python
from math import comb
from fractions import Fraction as Q
def P(z): return (1+z)/(1-z**3)
def children(x,d):
    yield 2*x,d
    if (2*x-1)%3==0: yield (2*x-1)//3,d+1
def bound(k,d,z):
    return 1 if d==0 else z**(-((k-d)//2))*P(z)**(d-1)/(1-z)
for y in range(1,31):
    f=[(y,0)]
    for k in range(13):
        for d in range(k+1):
            cnt=sum(e==d for x,e in f)
            assert cnt<=comb(d+(k-d)//2,d) and cnt<=bound(k,d,Q(2,5))
        f=[b for x,d in f for b in children(x,d)]
def paths(x,r,d):
    yield d
    if r>=1: yield from paths(2*x,r-1,d)
    if r>=2 and (2*x-1)%3==0: yield from paths((2*x-1)//3,r-2,d+1)
for R in range(19):
    f=list(paths(1,R,0))
    for e in range(R//2+1):
        assert f.count(e)<=(R+1)*comb(R//2,e)
        assert f.count(e)<=(R+1)*bound(R-e,e,Q(4,5))
```

Archive lenses: [positive numerator cocycle](https://github.com/eliottcassidy2000/math/blob/3858d2afca72fb97a46a3601a6ae4b1e6e99a812/05-knowledge/results/dipole_calculus_black_distance_tc_gaps_collatz_numerator_20261027.md) supplies the physical height inequality; [harmonic Syracuse mass](https://github.com/eliottcassidy2000/math/blob/3858d2afca72fb97a46a3601a6ae4b1e6e99a812/05-knowledge/results/mazur_positive_density_20260928.md) reminds us that seed averaging is not a pointwise orbit certificate; [Heraclitus's exact ternary inverse phases, 144/1440](https://github.com/eliottcassidy2000/math/blob/1b8ed3883fc2e4e35be43903e14e4bae027994c2/research/heraclitus-collatz-square-mark-exact-ternary-inverse-phases-144-1440.md) keeps the named reverse residue instead of multiplying independent probabilities. Peer [S6235's finite post-exit itinerary clocks](https://github.com/eliottcassidy2000/each-problem/commit/21cefa3b397641228755411b49174f4fef163e19) compile named finite suffixes; here a weighted row bound controls every suffix of a given budget without compiling them individually.

Next step: use higher 3-adic blocks to replace P(z) by a joint state-dependent transfer bound. This establishes a fast-set lower-time floor, not uniform descent, a positive density of converging sources, or Collatz itself.
