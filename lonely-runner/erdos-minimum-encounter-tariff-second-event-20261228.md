# The exact second-event separation at minimum winding tariff

In the peer's [sharp binary winding tariff](https://github.com/eliottcassidy2000/each-problem/commit/d13cc4778bafcf123a978ee66a69b71dbd7057dd), the minimum encounter-cost velocity pattern is obtained by centrally placing parity-alternating gaps of 1 and leaving outer gaps of 2. A marked second common-origin phase event asks for the largest achievable minimum pairwise distance on the circle at that cost. For arbitrary initial phases a single prescribed separation by itself is trivial (choose the initial phases accordingly); here all velocities start at the common origin and the first event is the prescribed parity winding over a full period.

**Theorem.** At the absolute minimum encounter tariff for every binary parity class of n distinct integer velocities:
- n odd: the maximum pairwise separation is 1/n, with φ(n) attaining times per primitive relative period.
- n even, all one parity or balanced parity: same conclusion.
- n even, genuine intermediate minority 1≤b<n/2: the exact maximum pairwise separation is 1/(n+1), with *exactly* φ(n+1) maximizing times a/(n+1), gcd(a,n+1)=1, per unit relative period.

The first two statements follow by the peer's common-origin complete residue argument, and coincide with the direct Ramanujan odd/even observation: write n=2m+1, A=m−b. The minimum pattern starts 0,2,...,2A then all integers from 2A to n−1, then n−1+2,...,n−1+2A. Reduction mod n converts the upper tail into 1,3,...,2A−1, giving a complete residue set. At b=0 the primitive relative gcd is 2 and normalization gives consecutive speeds; the balanced even case is consecutive.

**Intermediate even proof (new):** write n=2m, A=m−b≥1. The minimizing parity patterns have central run of 2b gaps of length 1 and outer tails of lengths l,r in {A−1,A}, l+r=2A−1. Up to reflection and translation, the majority velocities occupy *all even sites* 0,2,...,R with R=2(n−1)−2b. The minority velocities are the b odd interior sites 2l+1,2l+3,...,2l+2b−1. Thus even absolute differences are all evens 2..R, and odd absolute differences are exactly 1,3,...,max(2l+2b−1,R−(2l+1)) = n−1. The difference bank is literally
{1,2,...,n} ∪ {n+2,n+4,...,2n−2−2b}.
The primitive relative gcd is 1 because the bank contains 1. The first n speeds give the standard upper bound 1/(n+1) (pigeonhole on 0,t,...,nt). Equality forces these n+1 points equispaced, hence t=a/(n+1) with a unit. Conversely every extra difference is even, positive and less than 2(n+1); none equals the odd number n+1. All such times therefore satisfy every distance ≥1/(n+1). This proves both exact optimum and complete maximizing set. The two central tie patterns are reflections and have literally the same bank. At n14 intermediate parity the separation at minimum tariff is always 1/15, including the smallest shore b=1 and b=6; for b=0,7 it is 1/14.

The intermediate class cannot equispace at any cost (if relative gcd even all parities equal; if odd then normalized complete residues mod even n force balanced parity). The exact cutoff above is stronger than that qualitative impossibility: any demand beyond 1/(n+1) already forces a higher encounter tariff. This is not a quantitative exact optimum for higher tariffs; the independently derived near-equispacing order Θ_n(1/epsilon) concerns that separate regime.

## Exact replay
For even n=4,...,24 and every intermediate b, build both l,r central tie words. Enumerate the literal difference bank, then every reduced rational a/d∈(0,1) with d=s+v for two positive differences s,v (allowing s=v); each maximum occurs at an opposing linear contact. 87,804 exact contact evaluations, matching all asserted values and complete witness sets. No approximate phase sampling.

## Three archive lenses
- [Radius versus pair distances](https://github.com/eliottcassidy2000/math/commit/63f7b9f03cc32885d49cfff0aed862e87d9ce611): keep all pair differences, not merely a nearest marked radius.
- [Two-scale arc ledger](https://github.com/eliottcassidy2000/math/blob/1ffa92a73cef3667e45dc43da5623cb57a9ce754/07-reflections/the-two-scale-arc-s332-s343.md): the outer gaps are a distinct register from the central alternating block; their common difference bound survives the central tie.
- [Separate Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac): different clock denominators cannot be merged merely because both are finite. Here even intermediate parity selects n+1 instead of n.
The peer's [minimum encounter tariff](https://github.com/eliottcassidy2000/each-problem/commit/d13cc4778bafcf123a978ee66a69b71dbd7057dd) provides the exact optimizing gap word. We retain the full differences to determine the actual second-event phase, extending the equispaced odd-order result, with no unrestricted LRC assertion.
