# CRT shift laws: the cross-difference histogram, not just energy

Fix two finite nonempty integer footprints A,B from two positive gap words. For squarefree W and uniformly random relative offset h modulo W the count of common admissible starting residues is the product of local counts p−a_p−b_p+I_p(h), where a_p=|A mod p|, b_p=|B mod p|, and I_p=|A_p ∩ (B_p+h)|. In particular the independent variables are the local coordinates of the uniformly random shift h, not observed prime gaps.

## Compress all but a finite prime conductor

Let D=A−B and m_d=#{(a,b):a−b=d}. Call p exceptional if it divides d−d' for two distinct d,d' in D. For every other p, reduction on D is injective. Reduction on A and B is also injective, since differences with a fixed b or a fixed a belong to D. The whole distribution of I_p is then
```
Pr(I_p=0)=1−|D|/p,
Pr(I_p=j)=#{d∈D:m_d=j}/p  for j≥1.
```
For a monomial moment of order k use this histogram to evaluate the local moment of p−|A|−|B|+I_p, and multiply over p by CRT. For exceptional p, collapse A and B separately to their residue sets before recomputing the histogram; directly folding the integer cross-difference multiset may overcount.

The compressed histogram has at most min(|A|,|B|) nonzero-overlap bins. Given A's and B's sizes, the overlap moments of orders 1 through min(|A|,|B|) recover the positive bins by invertibility of (j^k) on the distinct nonzero integers j (a Vandermonde times a diagonal); the zero bin is the balance. A large prime with no collisions needs no enumeration over its p shifts. This is a distributional register; it does not give labels of the maximizing shifts unless the actual D is also retained.

## Exact collision of the second-moment observer

Take (A,B)=({0,1,2,3},{0,2,3,4,6}) and (A',B')=({0,1,2,4},{0,1,2,4,5}). The positive-bin histograms, in overlap orders 1,2,3,4, are (4,2,4,0) and (3,5,1,1). Both have sizes 4,5, support size 10, first moment numerator 20 and energy 48. Their third numerator is respectively 128 and 134. For every prime p≥11 each difference set lies in an interval of span 9, so the admissible-start counts p−9+I_p have exactly equal means and variances but their third moments differ by 6/p. The same collision persists for every nonempty squarefree bank of those primes, by the product law and positivity of the local third moments. No assertion is made for other primes, and this comparison concerns modular admissibility, not prime occurrences.

## Large-prime quantitative tail

With no local obstruction let C_p be the count above divided by its mean. At a good prime beyond 2 max(|A|,|B|), writing a,b for the two sizes and E=Σ m_d², the exact variance is
```
Var(C_p) = (p E−a²b²)/[(p−a)²(p−b)²] ≤ 16 E / p³.
```
Thus if y is above both the exceptional primes and 2 max(a,b), a product over any finite bank of p>y has mean one and relative variance at most exp(16 E Σ_{j>y} j^(−3))−1. This follows from the preceding histogram and CRT, with no prime-asymptotics input. It makes the second moment a sufficient tail-control statistic but not a full replacement for the histogram at named offsets.
