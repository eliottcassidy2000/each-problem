# Exact packing of generating pairs in a two-prime thin-strip bank

For the [thin protected gap model](https://github.com/eliottcassidy2000/math/commit/25ca6ed5f3882940ddf261c21e1b6136df261cf2), the free toggle at marked index j contributes w_j=(-Z_j/2,Z_j^-1) modulo M, with Z_j a unit and M coprime to 6. Let N be the number of eligible indices, counting repeated labels as distinct switches. In the [prime-square visibility formula](https://app.slack.com/archives/C0CR5PHT4LR/p1798280538384839), Delta is the largest square-class multiplicity mod any prime p dividing M, and the minimum number of active switches on a nontrivial character is b=N-Delta.

**If M has one or two distinct prime factors, the maximum number of disjoint two-switch generating banks is exactly min(floor(N/2), N-Delta).** A bank generates when its switches span (Z/M)^2 additively. At two primes both exponents are arbitrary. At more primes, there need not be any generating pair even when the full bank generates.

## Pair packing by equitable edge colors

The determinant of two switch vectors is a unit times Z_i²-Z_j². A pair generates exactly if the two indices disagree in squared value at every prime dividing M. For two distinct primes make a bipartite multigraph whose left and right vertices are the square classes at the respective primes and whose edges are the physical switches. A generating pair is exactly two disjoint edges. For a single prime use its square classes on one side and a private vertex for each switch on the other. An empty bank has packing zero.

The maximum degree is Delta. No pair can use two edges from a maximum star, so there are at most N-Delta pairs, and at most floor(N/2). Put t=max(Delta,ceil(N/2)). Properly edge-color the bipartite multigraph with t colors: pad the two shores to equal size, fill degree deficits using parallel edges until it is Delta-regular, use Hall's theorem to remove one perfect matching at a time, and discard added edges. Add empty colors if needed. Whenever two color classes differ by at least two, switch their two colors on an alternating path with one extra edge of the larger color. This path exists because their edge-count imbalance is the sum of the path imbalances, each in {-1,0,1}. Each swap decreases the sum of squared color sizes. At termination sizes differ by at most one and t lies between ceil(N/2) and N, so exactly N-t colors consist of two disjoint edges. This attains the bound.

## More primes

A bank generates exactly when it is nonmonochromatic in the square classes at every prime. Indeed the determinant criterion over each residue field lifts by a unit determinant to each prime power, then CRT glues the spans. In a minimal generating bank of size at least three, every essential index must be the unique outlier at some prime: removing it leaves that coordinate monochromatic. Each prime can witness at most one index because the bank has at least three indices. Thus every generating bank contains a generating bank of size at most max(2,omega(M)). Greedily remove such banks until the remainder fails generation. The remainder is contained in a single square class at some prime, so at least b indices were removed. This packs at least ceil(b/max(2,omega(M))) disjoint generating banks.

Already at three primes a pair need not exist: the four tuples 000,011,101,110, using two actual distinct nonzero squares at each prime, give an abstract CRT residue bank. Every pair shares one coordinate, but the whole bank (indeed any three) generates. This is a witness for supplied unit labels, not a claim that those marks occur in one physical Collatz strip.

## Refine the rate by conductor

At a divisor d>1 of M let Delta_d be the largest multiplicity of one squared residue mod d, and b_d=N-Delta_d. Among characters of exact order d the least active count is b_d. In fact for a primitive coefficient pair (a,b') mod d, vanishing at a mark requires a Z²=2b'. If it vanishes anywhere, the two coefficients have equal valuations at each prime dividing d and hence are both units by primitivity. Exactly one square class can vanish; each square class occurs for some primitive character. With J2(d) the number of primitive pairs modulo d, the product bound on character magnitudes and Parseval give
```
TV <= (1/2) sqrt(sum_{d|M,d>1} J2(d) exp(-pi² b_d/d²)).
```
The worst-prime visibility is exact, but the mixing estimate can still benefit from retaining the separate conductor budgets. This is a finite modular observer, not a cycle or convergence assertion.
