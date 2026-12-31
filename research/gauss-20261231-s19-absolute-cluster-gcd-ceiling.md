# S19: exact cluster-gcd ladder with absolute prime-power ceiling

Source [kind-pasteur S19](https://github.com/eliottcassidy2000/math/commit/269f99c18b2c6dc5bd448afa3c5eff9642efb295), actual LRCClusterGcdSharp Lean addition. Its hypothesis imports the smaller-runner margin and proves (25-4s)d <=75 sum of outsider speeds, s<=6. The same block split admits an exact circular count and a finite prime-power valuation tree, independent of outsider height. This is a proof under the source's smaller-runner margin premise, not an unconditional proof of the 12-speed spectral gap.

## Exact translated-grid count

For D>=1, w nonzero, g=gcd(D,|w|), and 0<h<1/2, among t+j/D, 0<=j<D, the number with ||w(t+j/D)||<h is exactly g times the number of points in an open arc of length 2h on the regular D/g point circle. If q=D/g, this count is at most g ceil(2hq). To see it, lift the arc to an interval of length 2hq in R; each residue mod q has at most one representative therein, and any open interval of length L contains at most ceil(L) integers. The length<q ensures even a wrapping arc is counted once, not twice. The translated-arc upper bound is attained for some phase (individual w), including when 2hq is integral.

Now fix twelve positive integer speeds with M<2/25. Assume the source's smaller-runner premise: every subfamily of <=11 has a simultaneous margin >=1/(size+1). For a divisor D dividing at least six speeds, put S={i:D does not divide v_i}. If S is empty the primitive family would have D=1. Otherwise 1<=s<=6. Pick a time t at which all the divisible speeds clear 2/25 strictly, possible by the premise since 1/12>2/25. All D translates preserve that margin. The outsiders must cover every grid point by their open bad arcs. Consequently the exact necessary inequality is

  D <= sum_{i in S} g_i ceil(4D/(25g_i)), g_i=gcd(D,v_i),

or equivalently 1 <= sum ceil(4q_i/25)/q_i, q_i=D/g_i.

In particular (25-4s)D <25 sum g_i <=25 sum |v_i|. This replaces the factor 75 and the height by the actual gcd. At s=6 the original pole survives. When all outsiders are units modulo D, the necessary condition becomes D<=s ceil(4D/25). For s=1,...,6 the largest allowed D>=2 is none,2,3,8,20,144; the largest prime is none,2,3,7,19,113. These are exact bounds for the count inequality, not existence of a physical bad tuple.

## Prime-power support ladder: uniform absolute cluster ceiling

Normalize the twelve speeds to gcd one. Suppose p^a divides at least six. For every j=1,...,a let the ages be the multiset E_j of j-v_p(v_i)>0 for outsiders to p^j. The rest are divisible by p^j; there are at least six of them. Since primitive, E_1 nonempty. At each stage ages increment by one, and zero or more new entrants appear with age one, retaining length <=6. From the exact grid inequality each allowed state obeys

   sum_{e in E_j} ceil(4 p^e/25)/p^e >= 1.

This is a finite rooted tree of age histories, not an arbitrary collection of separate p-adic congruences. At j=1 all e=1 and p<=149 because for p>=150 even six terms are strictly less than 1. The following short integer replay visits every allowable state at each level, terminating when the next level is empty. The first empty level precludes any larger a, so no empirical cutoff in a is used.

```python
from collections import Counter
def isprime(p):
    return p >= 2 and all(p%d for d in range(2,int(p**0.5)+1))
def passes(p, ages):
    den = p**max(ages)
    return sum(((4*p**e+24)//25)*(den//p**e) for e in ages) >= den
def ladder(p):
    states = {()}
    j = 0
    layers = []
    while states:
        j += 1
        states = {tuple(e+1 for e in old)+(1,)*k
                  for old in states
                  for k in range(1 if j==1 else 0, 7-len(old))
                  if len(old)+k and passes(p,tuple(e+1 for e in old)+(1,)*k)}
        layers.append(len(states))
    return j-1,layers
bounds = {p:ladder(p)[0] for p in range(2,150) if isprime(p)}
assert {p:a for p,a in bounds.items() if a>0} == {
  2:9,3:5,5:2,7:2,11:1,13:2,17:1,19:2,23:1,29:1,41:1,47:1,
  53:1,59:1,71:1,83:1,89:1,101:1,107:1,113:1}
```

All arithmetic is integral; the code above is a reproducible finite certificate, not a Lean replay. Exact JS BigInt replay independently computed states. For p=2 there are 5,13,25,36,44,44,42,27,8 nonempty states by level; p=3 has 4,8,10,8,3. Maximum-depth witness valuation profiles of the exceptions are (0,0,1,2,3,5) for 2^9 and (0,0,0,1,2,3) for 3^5. Other exponents: 2 at p=5,7,13,19; 1 at the listed remaining prime divisors. Every other prime fails level one.

Thus the gcd of ANY SIX OR MORE speeds of a primitive 12-speed family with M<2/25 divides the universal explicit integer

  C = 2^9 3^5 (5*7*13*19)^2 *11*17*23*29*41*47*53*59*71*83*89*101*107*113.

This absolute ceiling makes large shared gcds impossible without any bound on individual speeds. It improves the source's relative-height bound and supplies an independent finite reduction for the dense gcd-cluster strata. It does not exclude primitive families with no sixfold common divisor, and does not establish the conjectured second spectral value.

## Partial strengthening with seven or more shared multiples

The same recurrence with max outsiders 5,4,3,2,1 gives sharper tables for higher multiplicity clusters, and a common divisor can be checked directly using all its divisors in the exact inequality. The ages retain joint valuation ownership, analogous to the peer's 78557 joint clock and to Hardy's live-ray versus failure-stratum distinction. It is important that an admissible age history is only a count-model possibility, not an actual speed family.

Archive roots: [physical seven-power return tails](https://github.com/eliottcassidy2000/math/commit/24a4dd4e3c4ad634d66ed1cd9046f83b7e85ac60), [adaptive prefix budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51), [prime ownership](https://github.com/eliottcassidy2000/math/commit/7012d22dc60ca2ad936d6d006f6cd8ab4219d399).
