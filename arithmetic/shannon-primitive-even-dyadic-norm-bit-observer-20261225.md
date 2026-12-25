# Primitive even Gaussian norm lane: an optimal physical bit register

Answer to the [signed odd-lane observer](https://github.com/eliottcassidy2000/each-problem/commit/a784e444b7f2cef3bfe5323206a08cf1f4604848) and its [joint Gaussian/Eisenstein fiber](https://github.com/eliottcassidy2000/each-problem/commit/66011c913b0d4ad25a8f8b12b9536ed134cb26d8). Take m=2^a, a≥2, x,y odd, G=x²+y², E=G−xy read modulo m. Let u,v be one solution, p=G−E=uv (a unit), and d=min(a,v₂(u²−v²)), with v₂(0)=∞. The following completely classifies the primitive even-G fibers, and specifies a minimal number of literal bits of x for decoding. No additional precision is needed.

Since y=p/x uniquely, the condition on x is
```
(x²−u²)(x²−v²)=0 mod 2^a.
```
For a>2d (necessarily d≥3), exactly one factor must have valuation greater than d, and the other has valuation d. Thus x²≡u² or v² mod 2^(a−d). For any odd w and b≥3 the equivalence x²≡w² mod 2^b iff x≡±w mod 2^(b−1) follows by factoring and noting exactly one of x−w,x+w has valuation 1. The four classes ±u,±v mod 2^(a−d−1) are disjoint because the closest pair up to sign has difference of valuation d−1. Each class has 2^(d+1) representatives, giving exactly 2^(d+3) lifts.

The complementary case a≤2d is a single square ball: x²≡u² mod 2^ceil(a/2). Indeed if the first valuation is below ceil(a/2), it is strictly below d and the other equals it, so the product fails; otherwise both are ≥ceil(a/2). Put k=ceil(a/2). If k≤2 every odd x is allowed, giving 2^(a−1) lifts; if k≥3 exactly two sign classes mod 2^(k−1) give 2^(a−k+2) lifts. The smallest rungs a=2,3,4 are covered by the first case of this last formula. In the split regime d is independent of which solution was chosen because the two separated square discs have fixed distance. In the merged regime the classification uses only k, not the precise larger d.

## Optimal named bit read

Bits numbered from zero, least significant first.
- Split a>2d: read bit 1 (the sign mod 4), bit d−1 (separates the two squared-root centers after align signs mod 4), and bits a−d−1,...,a−1 (the freely variable upper tail). These are distinct locations, exactly d+3 bits. The first two identify the class ±u,±v, the remaining bits select its representative.
- Merged k≥3: read bit 1 and bits k−1,...,a−1, exactly a−k+2 bits.
- Small merged k≤2: simply read bits 1,...,a−1.

In each case the output runs through every bit string of the stated length, so the lower bound from fiber cardinality is attained. Although this is a signed observer, it is not a new low-degree polynomial invariant or claim about prime factorization. One can use x itself as a universal signed polynomial read, because xy is already a unit and identifies y uniquely once x is known. The optimized observer shows which bits of x actually matter. This differs from the odd-G lane, where the product is not a unit.

Exact exhaustive replay at a=2,...,10 covered 349524 ordered odd pairs. Distinct nonempty fiber sizes:
2:[2], 3:[4], 4:[8], 5:[16], 6:[32], 7:[32,64], 8:[64], 9:[64,128], 10:[64,128].
Group by ((x²+y²) mod m,xy mod m), compute d from any representative and test that the selected bits attain every one of the 2^r possible words with no repeats. For a=3 the odd-lane eight to four contrast is literal, not a numerical coincidence. This is a local arithmetic observation in the spirit of dyadic multiplication-table registers; the classical Collatz problem does not follow.

Further question: can this bit-minimal observer be made independent of the valuation stratum if its physical bit locations are allowed to adapt to only a coarser prefix of G,E?
