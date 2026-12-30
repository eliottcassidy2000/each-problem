# Corpus C049: no constructible odd polygon on either shore of a consecutive Heronian triangle

Read the verified owner-supplied conversation lines 24001-24500 in full, SHA256 1caebcd12ad5ff85a57081e1ab4094de4a76d9a45525e7692138751b101d4674. This note publishes the mathematical deduction, not the transcript. Prior corpus connects normalized floor rows, Fermat constructibility, Moore spectral s=15 versus 17, and consecutive-sided Heronian triangles. The new theorem removes even the possibility of a composite constructible polygon on either adjacent shore, independently of whether any further Fermat primes exist.

**Theorem.** Let (r-1,r,r+1) be a nondegenerate triangle with positive integer sides and rational area. Neither regular (2r-1)-gon nor regular (2r+1)-gon is straightedge-and-compass constructible.

Heron gives area r sqrt(3(r²-4))/4. A rational square root of an integer is integral, hence 3(r²-4)=u² with 3|u, so r²-3v²=4. Reduction mod4 forces r,v both even (if r odd either parity of v fails). Write r=2m,v=2z, so m²-3z²=1 and z>0. Conversely every such Pell solution gives area 3mz and inradius z. All positive solutions are m_k+z_k sqrt3=(2+sqrt3)^k, k>=1: multiplication by 2-sqrt3 sends (m,z) to (2m-3z,2z-m) with positive first coordinate and 0<=2z-m<z for z>=1. This gives direct descent to (1,0).

Put n_- =4m_k-1 and n_+ =4m_k+1. By Gauss-Wantzel, an odd constructible order is a product of *distinct prime* Fermat numbers F_j=2^(2^j)+1. This necessary condition is unconditional; no assumption on the number of Fermat primes is used.

1. For k odd, m_k=(-1)^k mod3=-1. Thus n_+ is divisible by3 but 1 mod4; an odd constructible order containing F0=3 is 3 mod4, contradiction. Conversely n_- is 3 mod4 but not divisible by3, another contradiction.
2. For k even, m_k is odd (the Pell matrix swaps coordinates mod2), hence n_- is 3 mod8 and n_+ is 5 mod8. Constructibility would force n_-=3 times a nonempty product of prime Fermat numbers with indices >=2 (cannot contain5); similarly n_+=5 times a nonempty product with indices >=2 (cannot contain3). For a nonempty product P of distinct Fermat numbers, its least index j gives v2(P-1)=2^j: the other factors are 1 mod 2^(2^j+1). Thus v2(n_--3) and v2(n_+-5), respectively, would be even. Yet for k=2l,
m_(2l)-1=2(m_l²-1)=6 z_l²,
so both n_--3 and n_+-5 equal 24 z_l² and have **odd** two-adic valuation 3+2v2(z_l). Contradiction. QED.

The boundary is more rigid than a prime/floor identity: every rational-area consecutive triangle on the Pell rail excludes even a hypothetical new Fermat polygon in both adjacent odd orders. E.g. (3,4,5) has 7 and 9, (13,14,15) has 27 and 29, (51,52,53) has 103 and 105. The 24 multiplier is literal, coming from doubling the Pell unit. It has the same role as a two-adic seam carrier rather than a claim about the Monster/Baby quotient.

## Floor table reformulation
For a positive odd n and x between 1 and n-1, the row sum of floor(xj/n), j=1,...,n-1, has defect (gcd(x,n)-1)/2 relative to (x-1)(n-1)/2: summing residues in cycles of length n/gcd(x,n) proves the identity. Therefore the number of zero-defect rows is phi(n). The theorem says **neither** of the two product-table row banks at n_± can have a power-of-two number of good rows. This is dual to the corpus's cyclotomic rigidity criterion. The two Descartes/Pell shores are not a proof that there are only five Fermat primes, and they do not address existence of the degree-57 Moore graph.

## Exact controls
1,000 successive Pell powers checked with integer arithmetic, both parities, equation, mod3/sign and mod8/valuation obstruction. First eight:
|k|m|r|n_-|n_+|certificate|
|---|---|---|---|---|---|
|1|2|4|7|9|mod 3|
|2|7|14|27|29|3|
|3|26|52|103|105|mod 3|
|4|97|194|387|389|7|
|5|362|724|1447|1449|mod 3|
|6|1351|2702|5403|5405|3|
|7|5042|10084|20167|20169|mod 3|
|8|18817|37634|75267|75269|9|
The all-index proof is the short congruence argument, not the finite controls.

## Archive connections
- [Fermat rigid circulant tournaments](https://github.com/eliottcassidy2000/math/blob/main/01-canon/theorems/THM-4644-fermat-primes-rigid-circulant-tournaments-wieferich-orbit-explosion.md): prime-order multiplier rigidity separates from cyclotomic constructibility at the composite shores.
- [56,63,64 and Fibonacci Fano geometry](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/f64_56_63_64_paley_and_fibonacci_fano_20261204/README.md): neighboring products 7·8 and 8·9 organize the two odd parameters, but area rationality is a different Pell invariant.
- [Pell seed fibers](https://github.com/eliottcassidy2000/math/commit/8cbe801a47a75d4252a65e59696523b2e9b30c7c): Pell doubling exposes the square factor that changes the valuation parity.

Compare Hadamard's actual fixed-free 24→20 cyclic-action obstruction: the product support and the marked two-adic carrier are independently decisive here. Compare the 24-Mondrian divisor wall: a product of distinct Fermat factors has one smallest nonzero valuation, whereas the Pell wall is a square times 24. The odd valuation mismatch excludes the entire family. No solution is claimed for Fermat-prime finiteness or the unrestricted Pollock conjectures.
