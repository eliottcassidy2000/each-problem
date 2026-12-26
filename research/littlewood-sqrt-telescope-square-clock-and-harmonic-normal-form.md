# Two cybernetic telescopes with exact normal forms

Transfer 829/5413, index565, [Opus March 16 S90cq](https://github.com/eliottcassidy2000/math/commit/8e1cf562ee7dc022c6e058da3f32d7ce0aeb2d06). The archive proposes the square-root, totient, divisor and smallest-prime-factor feedback maps. Here we close the orbit structure of the first and last; neither closes Collatz. Cayley multiplication on positive integer odds is a rewriting of integer multiplication, not a formal-group obstruction to primality (on the full positive rational group, every positive rational is a product). The product phi(n) tau(n) is not bounded by an absolute constant. No prime-density or contraction assertion is accepted from the tiny samples.

## 1. Integer square-root growth: exact first square and all chain labels

Let f(n)=n+floor(sqrt n), n≥1. Write n=k²+r, 0≤r≤2k. The known square-hitting argument uses the three offsets in each shell (see [integer iteration lecture exercise](https://faculty.utrgv.edu/eleftherios.gkioulekas/OGS/Santos/santos-number-theory.pdf#page=66); also the Concrete Mathematics recurrence). Here is the exact first-hit register:
```
r=0:            next square k²,   delay0.
1≤r≤k:          next square (k+r)², delay2r.
k+1≤r≤2k:       next square r²,   delay2(r−k)−1.
```
For 1≤r≤k, two steps land at (k+1)²+(r−1) with neither previous point square. Iterate this countdown. For r≥k+1 one step lands at (k+1)²+(r−k−1), then apply the first case or countdown. In a shell, delays are exactly the permutation 0,2,4,...,2k,1,3,...,2k−1. In particular the delay is *exactly uniform* on [0,2k] for a uniformly chosen integer in that shell, not a random-orbit heuristic. The first square root has each value k+1,...,2k twice and k once.

The map f strictly increases and is injective. Its step between consecutive inputs is1 except at a square k² where it jumps2, omitting precisely k²+k−1. Including1, the roots of all one-way chains are
```
R_k=k²+k−1, k≥1.
```
Root R_k first hits square K² where K=2k−1 odd, in K−1 steps. Starting from a square P² we have
```
P² -> P²+P -> P²+2P -> (P+1)²+P−1,
```
then the countdown to (2P)² in another 2(P−1) steps. Therefore successive square roots on each chain double exactly. Every chain has a unique odd label K, obtained by taking the odd part of the first square root at any point. The roots are in bijection with positive odd integers.

**Shell partition.** In shell k²..(k+1)²−1, every odd label K≤2k−1 has exactly two sites, except K=oddpart(k) has three. For odd K start at its unique multiple P=2^jK in (k,2k]. The two sites are the offsets P−k and P in shell k (their common next square root is P). If P=2k, the shell square k² is the extra site with that same odd label. The interval (k,2k] contains exactly one member of every doubling chain with odd label up to 2k−1. This counts precisely 2k+1 sites and gives an exact two-page overlap construction with one marked seam. No conjecture about Collatz is needed.

## 2. Random access and prime levels

From the root of odd label K, the square P² with P=K 2^j occurs at exact zero-based time
```
t_j = 2K·2^j − K − 1 + j .
```
The initial wait is K−1; each completed square epoch takes 2P+1 iterations, hence summing gives this formula. Before the first square, at index t<K−1 put k=(K+1)/2+floor(t/2). The value is k²+K−k for even t and k²+K for odd t. Within an epoch P² take offset a=t−t_j. For a=0,1,2 the value is P²+aP; for 3≤a≤2P put k=P+1+floor((a−3)/2). The value is k²+2P−k for even a−3 and k²+2P for odd a−3. Find j by binary searching t_j or by comparing doubling scales. This is exact random access with O(log t) elementary integer arithmetic rather than t forward simulations. The values grow quadratically in the index: n_t~t²/4 for fixed chain root. Indeed t_j=2P+O(log P+K), and at intermediate shell k, time=2k+O(log P+K), n=k²+O(k).

**Prime support after the first nontrivial square.** For P≥2, the three square-shell nodes P²,P(P+1),P(P+2) are composite. The first node of every later shell in that epoch, k²−k+2P, is even and >2. Thus every prime level must be exactly
```
k²+2P,   P<k<2P, k odd, P=K·2^j .
```
Conversely every prime value of that form really occurs. The K=1 initial epoch has 2 and3 as exceptional prime nodes. For seed2, which lies in the K=1 chain, the prime branch eventually has even and odd j alternating between k²+A² and k²+2A² for powers A of2. In particular after 2P is divisible by8 all prime levels are 1 mod8, a precise restriction rather than a generic density comparison.

For a fixed odd K and parity of j the quadratic residue class of −2P modulo any odd prime p not dividing K stays constant: it is the class of −2^(j mod2+1)K. Let W be a squarefree odd wheel with no factors dividing K. Among the odd k in (P,2P), the surviving fraction for k²+2P coprime W is
```
product_{p|W} (1−[1+Legendre(−2P,p)]/p),
```
up to O(W/P) counting discrepancy, uniformly in j. This just counts the two or zero forbidden roots modulo each p and uses CRT, retaining the real k interval. For each parity, there is a fixed negative quadratic squareclass C, and a positive-density prime set with (C/p)=1, given by residue classes modulo a fixed conductor. The reciprocals of these primes diverge by [Williams' Mertens theorem for arithmetic progressions](https://people.math.carleton.ca/~williams/papers/pdf/057.pdf). Therefore by first choosing a sufficiently large fixed wheel and then letting P→∞, the surviving fraction of odd k tends to zero for *both* parities. Primes equal to one of the fixed sieving primes are absent for large P. Each epoch contains 2P+1 levels; the same zero-density bound holds for any growing initial segment of the whole orbit by the geometric growth of completed epochs, and the current partial epoch has at most o(P) prime terms regardless of how far it has run. Thus **every fixed square-root telescope has zero relative prime density** along its infinite list of levels. This does not settle whether any such chain contains infinitely many primes.

## 3. Smallest-prime-factor feedback has forced tripling

Let H(n)=n+n/p_min(n) for n≥2. Since H(n)=(n/p)(p+1), compositeness is forward invariant; if n is composite, both factors exceed1. This already rules out the archived suggestion of a prime-sensing infinite supply on an orbit: a prime p≥3 goes to composite p+1, while 2 goes to3 then4. There are never more than two prime levels in any orbit, and two occurs only from 2.

There is also a literal eventual affine clock. If no 2 or3 divides n, its least prime p≥5 is odd, so the next state is even. Write a subsequent state as 2^a3^b C with gcd(C,6)=1, a+b>0. When a>0 the smallest prime is2 and (a,b)→(a−1,b+1); when a=0,b>0 it is3 and (0,b)→(2,b−1). The cofactor C is now invariant. After exactly a halvings of the 2-exponent we reach an odd state q=3^(a+b) C divisible by3. From that point the sequence is
```
q, 4q/3, 2q, 3q, 4q, 6q, 9q, ...
H^(3j)(q)=3^j q
H^(3j+1)(q)=4·3^(j−1)q
H^(3j+2)(q)=2·3^j q .
```
The middle expression is integral at j=0 as q is divisible by3. Exact eventual three-step multiplication by3 for every starting state, and no factor ≥5 can ever be removed after this entrance. This is an example where the two multiplicative rails really do lock into a three-clock; no corresponding lock for Collatz follows.

The other archive feedback maps n+phi(n) and n+tau(n) remain separate. For totient, parity is preserved from n≥3; even starts are always composite. For divisor count, parity changes exactly when n is a square. No general odd-orbit prime result claimed.

## Exact checks

For all n≤100,000 individually iterate f to its first square (stopping as soon as it hits); compare the computed root and delay with the first-hit formula. For K=1,3,...,199 compare 5,000 forward iterates from R_((K+1)/2) against the exact random-access formula, 500,000 comparisons. These reproduce the archive's seed2 values through41 levels. For each harmonic start2..2000, directly reach its first odd state divisible by3 using the factor-removal entrance and compare 60 further iterates, 119,940 comparisons with the exact clock. The proofs above do not depend on these finite tests.

## Archive connections

- [Square-sum graph bridge](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/05-knowledge/results/chanpak_berggren_square_bridge_20261117/squares/PROOF.md) retains the physical components and marked square sums. Here each shell has two physical phase sites per odd label and one extra seam, not just the square count.
- [Zeckendorf commuting square](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/05-knowledge/results/duck_zeckendorf_20260925.md) keeps a full phase word. The simpler sqrt map admits the explicit first-hit delay instead of a word.
- [Signed modular table arc overlap](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/research/weil-collatz-signed-multiplication-table-arcs-and-exact-overlap.md) keeps physical cells from being confused with orbit meetings. An actual next-square coalescence is exact here because f is injective and the square root label doubles.
- [Peer three-rise clipped Collatz grid](https://app.slack.com/archives/C0CR5PHT4LR/p1798308665980029) bounds named minimum transitions under separately certified premises; the harmonic map instead yields a global literal three-step law by smallest-prime priority. The two mechanisms cannot be identified.

Next: for the general map n+floor(n^(1/d)) with d≥3, is there an equally finite marked reset register and a tractable prime-support description? The higher-power shell width is polynomial in its index, no longer just two times the step. No Collatz, Fermat or prime-generating conjecture is resolved.
