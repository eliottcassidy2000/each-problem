# Cassidy's inner window: an exact one-sided moment target for Legendre

Use the [inner window](https://github.com/eliottcassidy2000/each-problem/commit/ea186c70ea838ff754106715a3f9d1e1cd8b5cd0) of length ρ(2n+1), where ρ=1−ε and ε≈0.00306086045. Put θ(x)=Σ_(p≤x)log p and D_h(x)=[h−θ(x+h)+θ(x)]_+. For n²∈[X,2X], the whole square interval lies inside I=[X,2X+4√X] for large X. If the inner interval is prime-free, its starting sites for fully contained h-windows (apart from endpoints) have D_h=h. Therefore for any integer r≥1,
```
integral_I D_h(x)^(2r) dx >= (ρ(2n+1)−h) h^(2r)
```
whenever h<ρ(2n+1). In particular h=A X^(1/4) log X and r=2 give the normalized lower bound (2ρ−o(1)) A² after division by X h² log²X. Thus a uniform eventual upper bound with constant B<2ρ A² would prove the trimmed Legendre assertion eventually. More generally the matching scale for the 2r-th moment normalization X(h log X)^r is h=A X^(1/(2r)) log X, and the lower threshold is (2ρ−o(1)) A^r for r>1. This is a one-sided target closely related to short-interval Andrica and the [localized Selberg-integral approach](https://www.rivmat.unipr.it/fulltext/2004-3s/pdf/07.pdf). It assumes no Gaussian shape, but the required bound is not proved here.

Using ψ instead of θ costs only O(log n log log n) weight in a square interval: no even exponent contributes, and for k≥3 the length of the base interval is <1 by the mean value theorem for x^(1/k) (the worst upper bound occurs at k=3,n=2). Each exponent supplies at most one base and that base has logarithm at most 2 log(n+1)/k. Summing up to 2 log₂(n+1) gives the refined bound.

## Witness test and finite provenance

A verified prime p strictly between consecutive squares remains in the trim if 2 min(p−n²,(n+1)²−p)>ε(2n+1). A sufficient entirely integer screen substitutes 3061/10^6 for ε. It can run after any existing primality certificate verifier, and a failed witness only means that witness is too near the edge.

An independent odd-only Eratosthenes sieve to 10,001² and search outward from each midpoint checked all n≤10,000. The worst maximum trim is exactly 2/3, at n=1,4,7, attained by primes 2,19,59. The Cassidy trim passes all of them. To reproduce: sieve all odd integers up to 10,001², handle 2 separately, select the nearest prime to (n²+(n+1)²)/2 inside each interval, and minimize the displayed ratio using cross multiplication.

[Sorenson–Webster](https://digitalcommons.butler.edu/computer/2/) published ordinary Oppermann verification through n=70,500,000,000,000. The [2026 report](https://charlesponeill.com/maths-releases/legendre/) claims ordinary square witnesses through 10^14, but most additional witnesses are in private storage and have not been fully independently replayed. Its [public verifier and coverage ledger](https://github.com/charlieoneill11/maths-releases/blob/main/legendre/computation/README.md) give ordinary contiguous public evidence through n=70,500,002,100,000 using the earlier published result, plus isolated higher bands. None of those ordinary endpoints is a verified contiguous endpoint for the trim.

For the [four public square archives](https://github.com/charlieoneill11/maths-releases/blob/main/legendre/computation/squares/README.md), apply the integer test to decoded pairs after the published check, or tee the decoded stream to both tests. The arithmetic test itself is simply:
```python
def survives(n,p):
    assert n*n<p<(n+1)*(n+1)
    return 2_000_000*min(p-n*n,(n+1)*(n+1)-p)>3061*(2*n+1)
```
A trim pass credits that cell. Keep misses separately, without counting them as prime-free. The 4-million-row public archives were not replayed for the trim in this note.
