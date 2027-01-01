# Exact finite rational-center denominator barcode for every subpacket of an AP

Cauchy 2027-01-01, transfer 2241 codex:2026-06-19:S18. Actual [HYP-2625 modular recurrence source](https://github.com/eliottcassidy2000/math/commit/85b10bb3c04f5f74af2c524ea20d435c0c769cfd) enumerates rational-center safety on subsets of {1,...,13}, separating genuine universal cluster centers from mere modular addresses. The following is a complete all-order formula for the latter finite rational-center observation, and an exact minimal-denominator refinement of the [AP full-Helly/Farey mechanism](https://github.com/eliottcassidy2000/each-problem/commit/8e3174d4fabe4ef060caa3ac5af24b457e691f38).

## Theorem

Let N>=2, U={1,...,N}, h=1/(N+1). For every A⊆U, a rational center a/b is strict-safe if gcd(a,b)=1 and ||va/b||>h for each v∈A. Define D_N(j) as the least denominator of a strict-safe center for U minus {j}.

Exactly:
- D_N(j)=j if j>N/2.
- D_N(j)=min{b>N+j : gcd(b,j)=1} if j<=N/2.

In particular D_N(j)<=2N. The full AP has no strict-safe center. For every denominator budget B>=N, set C_B={j∈U:D_N(j)<=B}, c_B=|C_B|. A subset A of U has some strict-safe rational center of denominator <=B **if and only if** it misses at least one label of C_B. Consequently the entire survivor-count polynomial by subset size s is

binom(N,s)−binom(N−c_B,s−c_B),

with the second term zero if s<c_B. The precise minimum budget at which every proper subset has a strict-safe center is max_j D_N(j), not simply a primorial or a prime list.

## Proof

For 2<=b<=N, every nonzero residue has circle distance >=1/b>h. Thus the center is strict for A iff no element of A is a multiple of b, independently of the unit numerator. On a single deletion all multiples of b must be the deleted j: this requires b=j and 2j>N. This gives exact minima for the upper-half labels and rules out all b<=N for lower-half labels.

For N+1<=b<=2N, the forbidden residues are exactly 0, +1, −1 after multiplication by a. No label in U is divisible by b. The inverse numerator r=a^(-1) mod b yields the two forbidden possible labels r,b−r. At least one lies in U (b<=2N); for a one-deletion card only j can lie there. Hence the condition is gcd(b,j)=1 and b−j>N. Conversely choose numerator inverse to j and these conditions suffice. In the lower-half case some b in {N+j+1,...,N+2j} is congruent to 1 mod j (when j=1 every integer works). Thus the stated minimum occurs by 2N. This also proves no strict center on the full AP up through 2N; globally, the pigeonhole principle applied to 0,t,...,Nt shows its clearance cannot exceed h.

For a subset missing any upper-half label, that individual deletion already supplies a center with b<=N. Otherwise A contains every label >N/2. At b<=N it cannot have a strict center, since every denominator b<=N has a multiple in the upper half. If some b in [N+1,2N] is strict-safe, then at least one of r,b−r lies in U. Their sum b>N, so at least one exceeds N/2. That larger label, if in U, would be in A, forbidden. It must lie outside U. The other is therefore an omitted lower-half label j with b>N+j and gcd(j,b)=1. The same center works on its one-deletion card. If B>=2N every proper subset is covered by a one-deletion witness already; the full AP is never strict. This proves the iff and binomial count for all B>=N, without treating rational centers of large denominator as universal cluster witnesses.

The maximal minimal denominator is (3/2)N+N^o(1) in the additive-error sense:
max_j D_N(j) = 3N/2 + O(N^epsilon) for every fixed epsilon>0.
Indeed the lower choice j=floor(N/2) costs at least N+j+1. For any positive j the count of integers coprime to j in a block of length L is L prod_{p|j}(1−1/p)+O(2^omega(j)), by inclusion-exclusion. The density is >=2^-omega, so L=4^omega+1 guarantees a coprime. Since omega(j)=O(log j/loglog j) by the elementary factorial lower bound on a product of distinct primes, the excess above N+j is subpower. This is a uniform denominator law, not a uniform height bound on arbitrary runner tuples.

## LRC14 address budget

For N=13 the exact minimum denominators for deleting labels 1 through 13 are
(15,17,17,19,19,23,7,8,9,10,11,12,13).
Denominator 23 is necessary and sufficient to cover every proper subset; dropping speed 6 gives the last one-deletion witness. For example at B=13 and B=14 exactly 8128 of the 8192 subsets have any strict rational center; B15:8160, B17:8184, B19:8190, B23:8191. This identifies all denominator scales in the historical mod30 address scan, while preserving the distinction between a safe small-speed rational center and a large-cluster proof.

## Exact replay

Independent exact residue-mask replay checked 1,829 deletion minima for N=2..60 and 212,988 subset/budget decisions for N=2..13 (all subsets and B=N..2N). The following equivalent Python checks every such decision rather than relying on floating phase approximations.

```python
from math import gcd
def predicted(N,j):
    if 2*j>N:return j
    b=N+j+1
    while gcd(j,b)>1:b+=1
    return b
for N in range(2,61):
    obs=[10*N]*N
    for b in range(2,2*N+1):
        for a in range(1,b):
            if gcd(a,b)!=1:continue
            bad=[v for v in range(1,N+1)
                 if (N+1)*min(a*v%b,(-a*v)%b)<=b]
            if len(bad)==1:
                j=bad[0]
                obs[j-1]=min(obs[j-1],b)
    assert obs==[predicted(N,j) for j in range(1,N+1)]
for N in range(2,14):
    seen=set()
    for b in range(2,2*N+1):
        for a in range(1,b):
            if gcd(a,b)!=1:continue
            mask=sum(1<<(v-1) for v in range(1,N+1)
                     if (N+1)*min(a*v%b,(-a*v)%b)>b)
            m=mask
            while True:
                seen.add(m)
                if not m:break
                m=(m-1)&mask
        if b>=N:
            C=sum(1<<(j-1) for j in range(1,N+1) if predicted(N,j)<=b)
            assert all((m in seen)==((m&C)!=C) for m in range(1<<N))
```

## Relation to ongoing work

The source's prime-only denominator masks have a useful inclusion-exclusion register for B<N. Above N the entire union simplifies to independent individual deletions, with least coprime offsets rather than independent primes as the underlying mark. [Erdős's two-sided grid guard](https://github.com/eliottcassidy2000/each-problem/commit/baa5afe741f85f51dc96bc320990023aee9e2c02), the [least-missing-prime slope ladder](https://github.com/eliottcassidy2000/each-problem/commit/e2c81ff4725ec8a1e121c707465d858695a4e3ff), and [Gauss's primitive-conductor mesh](https://github.com/eliottcassidy2000/each-problem/commit/d8c35d73f5e8721b995e71e552ff627bd2df0d85) illustrate the same necessity of retaining exact divisibility marks and physical slopes. The new barcode does not certify a large-speed cluster, the unit-wall all-branches hypothesis, or general LRC14.
