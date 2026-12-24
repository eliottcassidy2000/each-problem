# S258: finite conductor for minimal fiber occlusions, exact four-tail classification

Rotation 108/5047, index 3672. [Opus S258](https://github.com/eliottcassidy2000/math/commit/fc877363cac3be84384ea476f841fca19c2700d2) retreats from the claim that the loose anti-concentration branch is easy. Its <=6 effective-core observation is empirical, not a universal reduction (prior S243 established the existence of DC rows with more than six globally coprime speeds). Its assumption of pairwise independent bad events is also false even for coprime speeds 1,2: at rho<1/4, their joint bad measure is rho, not 4rho^2. We attack the actual finite conditional lift problem. No conjecture closure claimed.

## 1. Fibers and induced orders
At rho=14/183 let a nonempty core-good phase t0 be fixed modulo 1/G, where G divides all core speeds. There are G actual lifted sites t0+j/G. For each outsider w_i write m_i=G/gcd(w_i,G), and x_i=w_i*t0 mod1. Its bad cylinder is
```
B_i={j mod G: ||x_i + w_i*j/G||<rho}.
```
It is pulled back from a cyclic arithmetic interval in Z/m_i with unit step and length either ceil(28m_i/183) or one less. Phase-oblivious analysis allows x_i independent; actual phases satisfy additional shared constraints. Constant order1 rows are either entirely bad or entirely good, and may be decided before the following theorem. Suppose a minimal covering subbank (no proper subset covers) has k>=2, all m_i>=2. Reduce G to g=lcm(m_i) on this minimal cover.

## 2. General all-height cylinder conductor

For any divisor f of g, freeze j modulo f. On every fiber of length g/f the effective order of row i is
```
ell_i=m_i/gcd(m_i,f).
```
Rows with ell_i=1 are constant on that fiber; every remaining row blocks at most fraction ceil(28ell_i/183)/ell_i. If the sum of these fractions over ell_i>1 is strictly less than 1, then wherever no constant row is bad, some child site survives. Thus if a full cover exists the constant rows alone must already cover, contradicting minimality. For every f<g a minimal cover MUST obey
```
sum_{i:ell_i>1} ceil(28ell_i/183)/ell_i >=1.
```
This checks all joint quotient cuts, not just the global counting bound.

For each prime p let b_p(k)=max{a>=1:k ceil(28p^a/183)>=p^a}, zero if empty. Finiteness for k<=6 follows from k*(28/183)<1. If the distinct positive p-exponents of the m_i are e1>...>es>0=e_{s+1}, with k_j rows of exponent >=e_j, then
```
e_j-e_{j+1} <= b_p(k_j).
```
Proof: take f=g/p^(v_p(g)-e_{j+1}). All nonconstant rows now have effective p-power order at least p^(e_j-e_{j+1}). If this exponent exceeds b_p(k_j), each blocks strictly less than 1/k_j. This contradicts the preceding conditional criterion. The k_j are strictly increasing, so
```
v_p(g) <= sum_{a=1}^k b_p(a).
```
The exact b table for k=1,...,6 is:
```
p2    0 1 1 3 3 4
p3    0 0 1 1 2 3
p5    0 0 0 0 1 1
p7    0 0 0 1 1 1
p11,17,23,29,41,47,53,59  0 0 0 0 0 1
all other primes: all zero.
```
Hence the minimal-cover lcm divides the following universal conductors for respective k=1,...,6:
```
1, 2, 12, 2016, 5080320, 57732437765657004134400.
```
The final bound is large but FINITE, independent of the original G or speed height. Any full cover by <=6 outsiders contains a minimal covering subbank whose effective orders divide its appropriate conductor. Large primes (>59) can never occur in an essential mixed-lift cover of this size; such rows only matter if a smaller subbank already blankets the fiber.

Further coupled improvement: for a fixed nonempty subset A of rows, collect all prime-exponent gaps whose active set {i:e_i>lower exponent} equals A. The product of their prime-power gap factors must not exceed B(|A|), where B(k)=max{m>=1:k ceil(28m/183)>=m}; B=(1,2,3,8,20,72). Indeed freeze simultaneously at the lower exponent for each such prime. Exactly A remains active, and every effective order there is at least the indicated product. This gives the same contradiction when product>B(|A|). In particular at most one prime from {11,17,23,29,41,47,53,59} can occur in a minimal six-row cover: each would have to occur with exponent1 in all six rows and their product exceeds72.

## 3. Exact phase-oblivious minimal cover profiles through FOUR tails

For k=2,3,4 enumerate multisets of orders >=2 dividing the corresponding conductor. Reject whenever any divisor-cut criterion in section2 fails. For each surviving profile enumerate actual cyclic bad masks, with unit multiplier a modulo m and translation b and length r in {ceil(28m/183),ceil(28m/183)-1}, omitting the zero-length row (cannot be essential); take its full preimage mod g. Normalize first row's step and translation to (1,0) using an affine unit map of Z/g (a unit mod m lifts to a unit mod g, and any translation lifts). Search for a covering tuple such that deleting ANY row leaves at least one uncovered site. A mask contained in the union of its predecessors can be dropped from the search, since it would be redundant. These masks are all attainable with independent phases, not just arbitrary subsets.

Exact surviving minimal cover order profiles:
```
k=2: (2,2)
k=3: (2,4,4), (3,3,3)
k=4:
(2,3,3,6), (2,3,6,6), (2,4,8,8), (2,6,6,6),
(3,3,6,6), (3,9,9,9), (4,4,4,4), (4,4,8,8),
(7,7,7,7), (7,7,14,14), (8,8,8,8).
```
Before mask search the quotient inequality leaves 1,3,16 candidate profiles respectively. Literal exact mask search used 2,8,208552 recursive nodes with early success stop. Thus the phase-oblivious FOUR-tail conductor is in fact much smaller: maximal actual lcm14, all possibilities divide lcm(2,3,4,6,7,8,9,14)=504. If no submultiset of at most four outsider effective orders matches any displayed profile (and no constant-bad row), the fiber has a safe point at rho for EVERY possible shared phase and every choice of unit multipliers. This applies at arbitrary physical G, not only those <=14. The converse is existence with independently selected phase offsets; it does not assert realizability at a specific actual core-good time.

Replay pseudocode:
```
for ms in combinations_with_replacement(divisors(conductor) excluding 1, k):
    g=lcm(ms)
    for f in divisors(g) excluding g:
        A=[m/gcd(m,f) for m in ms if m/gcd(m,f)>1]
        reject if sum(ceil(28*a/183)/a for a in A)<1
    masks[i]={ bitset(j in [0,g): (a*j+b)%m_i < r)
               for gcd(a,m_i)=1, b mod m_i,
               r in [ceil(28*m_i/183)-1,ceil(28*m_i/183)] if r>0 }
    normalize first mask to a=1,b=0
    DFS union; skip a row contained in current union;
    accept iff union full and union after deleting every row is not full.
```
The enumeration is finite by the proven exponent-gap bound; no hidden denominator or height cutoff.

## 4. A smaller exact far-peel correction
One outsider w needs not a full period but only a closed core-safe interval of length >=2rho/w: every connected open bad interval is exactly 2rho/w long, and either endpoint is safe. This improves the source's 1/w sufficient width. From the one-sided Lipschitz cone at any maximizing core t0 with clearance M_core>rho, a symmetric core-safe interval has width at least 2(M_core-rho)/B for B=max core. Thus w>=rho*B/(M_core-rho) suffices. At the assumed floor M_core=1/13, this is w>=182 B instead of ~1190 B, still a separated-tail criterion. It is independent of the new conductor result.

## Fresh archive roots
* [Exact prime-power conditional unit-child budget](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/residue-tree-precision/erdos-s168-conditional-unit-child-budget.md): it counts named child losses per depth; the present minimality argument turns gaps between active depths into an absolute conductor.
* [Shared-prime joint measure to fixed-core cyclic cover](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/shared-prime-measure-to-fixed-core-cyclic-cover.md): its exact CRT-independent components are refined here by every quotient cut inside a component.
* [14: refinement horizon vs sharp Collatz horizon](https://github.com/eliottcassidy2000/numerology/blob/main/14/20261213-refinement-replay-and-collatz-readout.md): distinguish a finite replay from a proved cutoff; 2016 is a proved conductor, 14 the exact maximal four-tail lcm after the replay.
* Peer [S264 full odd-modulus controller](https://github.com/eliottcassidy2000/each-problem/commit/9aa8dc718d00cab08581ef7627a741636bd5baf2) obtains joint CRT coverage on an actual orbit rather than independently choosing addresses. We likewise distinguish arbitrary phase coverage from the physical shared lift; and Euclid S32/S33 emphasizes the actual connected bad intervals, whose maximal width gives the corrected single-tail fee.

The remaining <=6-cover cases can now be attacked as finite mixed valuation profiles, with no a priori ambient G cap. Only k<=4 is classified here. Unrestricted LRC and the covering-min remain open.
