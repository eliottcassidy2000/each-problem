# Transfer 1858 — the doubling tower has an exact reflected survival matrix

Source: https://github.com/eliottcassidy2000/math/commit/93073c0abf6a6099cabc9d68e993b90de3bafd74 (S547o/HYP-2046). The line/tree analogy becomes an exact finite-state physical measure for a named speed tower, not a general local-global principle.

For integer p>=2 put theta=1/(2p), and S_L={t in R/Z: ||2^j t||>=theta, 0<=j<=L}. Partition into 2p equal cells labeled k=0,...,2p−1; endpoints have measure zero. The two excluded cells are k=0 and 2p−1. Under doubling, equal halves of cell k go to 2k and 2k+1 modulo 2p. Reflection folds cell k with cell 2p−1−k. On labels j=1,...,p−1 let f(k)=min(k mod 2p,2p−1−(k mod 2p)); state zero is dead. Define integer matrix B by
`B[j,h]=[f(2j)=h]+[f(2j+1)=h]` for h>=1.
Then 
`Leb(S_L)=1^T B^L 1/(p 2^L).`
Proof: reflection commutes with doubling and preserves the hole. Every transition has conditional probability 1/2, with uniform conditional position in destination cell, including repeated destinations. Initial surviving cells occur in pairs. Induct on L. This is a marked transport, not an independence approximation.

**Second exact quotient.** Rows j,p−1−j coincide (since their two images are reflected pairs in reverse order). For odd p, j=p−1 is singleton and j=(p−1)/2 is its own partner. Hence the block-sum transfer on just (p+1)/2 classes is exact, with initial weights equal to block sizes, by lumping identical rows. The same result holds starting from any vector constant on these classes. This is an all-depth compression even for composite p; no primality assumption is used.

At p=7 the four-state result has characteristic polynomial x^4−x^3−x²−2x+2, and the count sequence a_L=7*2^L*Leb(S_L) is 6,11,20,36,66,120,218,398,724,... with recurrence a_(L+4)=a_(L+3)+a_(L+2)+2a_(L+1)−2a_L. The full six-state determinant has two extra zero eigenvalues. At p=3 the two-state relation is a_(L+2)=2a_L. At p=5 the recurrence is a_(L+3)=a_(L+2)+2a_L (initial 4,7,12). These are exact, not random-stream asymptotics.

Replay: for all odd p=3..31 and 0<=L<=9, enumerate midpoints of 2p*2^L equal cells and check the actual inequality at every depth via integer arithmetic. All 150 measures match. Characteristic coefficients calculated by Newton identities from B traces. Reproducible pseudocode:
```
for p in range(3,32,2):
  v=[1]*(p-1)
  for L in range(10):
    Q=2*p*2**L
    count=sum(all(min(z%(2*Q),2*Q-z%(2*Q))>=2**(L+1)
                  for z in [(2*j+1)*2**a for a in range(L+1)]) for j in range(Q))
    assert count==2*sum(v)
    V=[0]+v
    v=[sum(V[min(k,2*p-1-k)] for k in (2*j,2*j+1)) for j in range(1,p)]
```
The formula also shows why a unary valuation count is not the whole tower: two different cells with the same clearance can have different next clearances, while the exact reflected transition preserves the necessary address. The recent Hadamard translated Collatz coast-floor split is a related distinction between number of surviving cylinders and their physical gap mass; the present calculation is for the doubling map, not Collatz forward descent.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151 — kind-pasteur-2026-03-14-S64: session close — deep 2-3 algebra + forbidden H breakthrough
- https://github.com/eliottcassidy2000/math/commit/f3ea97e3fc46695a2b06381accb4f7ad0f6e3de8 — klein-2026-07-04-S125: LRCLargeTightener.lean (HYP-4079) -- THM-615 Lemma 3 discrepancy core formalized sorry-free (exists_reach_eq_sixth: large multiplier hits reach=1/6 on any 1/w interval; large_tightener_folded_ge: folded value >= 1/12 when the good band fits a 1/w1 interval, via psi non-extremity). Registered. The loose-end confinement half, built on S123 folding + S120 margin. HONEST: large-tightener only; small-tightener near-AP argmax residual open (LRC-equivalent).
- https://github.com/eliottcassidy2000/math/commit/c25cf3ece3d916cd16246b9b0c13c73ffe356c2e — kind-pasteur-2026-03-21-S18w: CD Tower as Architecture — five levels, 16x savings, each innovation matches a CD level
The five-six cyclotomic arithmetic motivates separating the dyadic lift from the odd denominator. The large-tightener lemma works on a physical interval, exactly as this partition does. The Cayley–Dickson architectural analogy warns that doubling dimensions changes the available structure; here the reflection quotient can be proved without such an analogy.
