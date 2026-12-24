# S6065 — all-width decimal suffix period and exact information loss

Source: [archive decimal kernel](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_decimal_kernel_20261122). It proves least period 500 of the exact four decimal digits of E_p=2^(p−1)(2^p−1) for odd p≥5, with unique phase at p=61. We give the full all-width inverse and exact fiber distribution.

## Exact period and ramified branch

For k≥1 and odd p≥k+1, E_p is zero mod 2^k. CRT therefore identifies its k-digit suffix with F(t)=2t²−t mod5^k, t=2^(p−1). The order of 2 modulo5^k is 4·5^(k−1): ord_5(2)=4 and v5(2^4−1)=1, so binomial lifting proves the claim at every k. The odd p phases exhaust exactly the square units, t≡±1 mod5, each once per exponent period D=4·5^(k−1).

For p≡1 mod4, t≡1 mod5. F=1 mod5, and if two such t,u give equal F then (t−u)(2(t+u)−1)=0 mod5^k, with second factor unit. Hence F injects on this entire branch; it occupies all 5^(k−1) residues equal to1 mod5. For p≡3 mod4, t≡−1 mod5 and F=3 mod5. The discriminant identity
1+8 E_p=(4t−1)^2
turns precisely this branch into the squaring map on y∈5 Z/5^k. Its image is disjoint from the regular one. A period among the odd exponents must first preserve p mod4 by these distinct residues, then preserve every t in the injective branch, so the least exponent period is **D**. Equivalently the least shift on the index of successive odd p is D/2.

If c=1+8E_p modulo5^k has valuation 2v<k on the critical branch, then v≥1 and the unit part of c must be a square. Each such c has exactly 2·5^v roots modulo5^k: two roots modulo5^(k−2v) of its unit part and 5^v choices for the remaining digits of y/5^v. If c=0 there are 5^floor(k/2) roots. There are no other critical values. Every root determines one odd exponent phase via the cyclic unit group (an ordinary finite discrete logarithm, not a runtime claim). In actual exponents v5(4t−1)=1+v5((p+1)/4) for this branch, by binomial lifting.

Thus the number of distinct k-digit suffixes is
5^(k−1)+1+2 Σ_{1≤v,2v<k}5^(k−2v−1).
The critical fiber sizes are 2·5^v with multiplicity 2·5^(k−2v−1) and one zero-discriminant fiber of size 5^floor(k/2). The regular fiber sizes are all one. At k=4 this gives 125 uniquely decodable phases, ten fibers of size 10 and one size25; hence only 136 of the 250 odd exponent phases yield distinct suffixes. Since p=61 is regular, 2176 identifies exactly that phase mod500 as in the archive. The critical branch cannot generally recover the phase even with the entire exact suffix; a longer suffix refines but does not undo its local ramification.

## A uniform statistical observation

Choose an odd exponent phase uniformly modulo D. Optimal probability of recovering the full phase from its k digits equals the number of distinct suffixes divided by D/2: one correctly classified phase per fiber. As k→∞ it tends to **13/24**, not 1. Indeed the distinct-image fraction relative to 5^(k−1) tends to 1+2·5^(−2)/(1−5^(−2))=13/12. The limiting conditional Shannon entropy in bits is (1/2)(1+(5/4)log₂5) = 1/2+(5/8)log₂5: half the phase mass is regular, and conditionally on critical the valuation v≥1 has probability 4/5^v, expectation 5/4. The truncated zero-discriminant mass is ≤5^(1−ceil(k/2)), so its O(k) entropy contribution vanishes. This is a phase-reconstruction law, not a statement about distribution of prime exponents.

Direct enumeration over all 195,312 odd phases at widths 1..8 confirms the image counts 2,6,28,136,678,3386,16928,84636 and all fiber frequencies. All arithmetic uses exact integers within safe range.

## Connections

Archive roots: the Volchkov shifted rational moment CRT decoder, the delayed 32-vertex two-slot collision, and the directed-square equal-height seam. Here the quadratic ramification provides a precise counterpart to Kaczynski's current two-J CRT branch result (positive information but constrained MAP accuracy): our limiting recovery probability is 13/24, with an explicit nontrivial entropy residue, for this different prior and observable. This is a decimal arithmetic theorem, not a proof of a tournament seam, RH, or digits of pi.
