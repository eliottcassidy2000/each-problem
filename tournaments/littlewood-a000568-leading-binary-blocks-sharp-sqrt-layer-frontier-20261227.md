# A000568 leading binary blocks: sharp sqrt(n) symmetry-layer frontier (archive pass 894)

Source [Opus March 17 S91n](https://github.com/eliottcassidy2000/math/commit/5e8fdfd5363869bba6567c09b2caa0463335fa72). The source's odd-part shortcut is exact. Prior [precision-dependent cycle cutoff](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/01-canon/theorems/THM-5098-precision-cycle-cutoff-and-normalized-tournament-congruences.md) addresses the low bits. This note gets a growing exact high-bit prefix from a distinct symmetry-deficit grading. It specializes the [archived Gauss symmetry layer law](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/gauss-cycle-036-tournament-burnside-symmetry-deficit-clock.md), but the growing-layer **no-carry** statement is new here.

## 1. The sharp raw block theorem

Write A(n)=A000568(n), m=binom(n,2), B(n)=n! A(n), and for 0<=r<=floor((n-1)/2) put b_r=m-2rn+2r²+2r. An odd permutation's nontrivial cycle lengths are 2a_i+1 with sum a_i=r, number of nontrivial cycles j and moved sites 2r+j. Put G=sum_{i<j}(gcd(2a_i+1,2a_j+1)-1). Its edge-orbit loss is 2rn-2r²-2r-G (the prior layer formula; follows by separating moved-to-fixed pairs and internal pairs). Thus exactly

B(n)=sum_r 2^b_r L_r(n),
L_r(n)=sum_{a partition r, 2r+j<=n} (n)_(2r+j) 2^G / [prod_s (2s+1)^m_s m_s!].

Each L_r is a nonnegative integer: the weight without 2^G counts the labeled permutations with that cycle type. L_0=1. The former formula was used for fixed-r asymptotics.

**New growing-layer result.** Fix 0<gamma<sqrt(2), R=floor(gamma sqrt(n)). For sufficiently large n the bits of B from b_r through b_(r-1)-1 give exactly L_r for every 1<=r<=R (with zero padding). In particular

floor(B / 2^b_R)=sum_{r=0}^R L_r 2^(b_r-b_R).

This is an exact integer leading prefix, not an approximation to a real normalized count. It includes ~2 gamma n^(3/2) leading bits of B. For any gamma>sqrt(2), the same *raw layer block representation* cannot hold up to R: L_R eventually exceeds the width between its nominal start and the preceding block. Thus sqrt(2) is the sharp asymptotic constant for non-overlapping blocks in this grading, not a claim about the optimal possible counting algorithm.

### Proof and no-carry bound

For layer r the total number of permutations is at most C_r=(3r+1)n^(3r) (sum over possible moved support sizes, choosing the sites and their permutations), and at most n!. The gcd excess G<=r(r-1): each pair gcd(2a+1,2b+1)-1<=a+b, sum <=r(j-1)<=r(r-1). Therefore

L_r <= C_r 2^(r(r-1)),
D_min(r)=2rn-3r²-r is a lower bound for the orbit deficit.

The next block spacing b_(r-1)-b_r=2n-4r. For r<=R, log2 L_r <= r(r-1)+3r log2 n+log2(3r+1) = gamma² n+O(sqrt(n) log n)<2n-4r for sufficiently large n. Hence the first R raw layers fit in separate allocated slots.

But this alone is not enough: a tail could carry into the last slot. Bound its normalized weight for R<r<=n/6 by M_r=(3r+1)n^(3r) 2^(-2rn+3r²+r). The consecutive ratio is at most 2n³ 2^(-2n+6r+4)<=32n³2^(-n), hence eventual sum<=2M_(R+1). Relative to the bit scale 2^(b_R-m), the log ratio is at most

-2n+R²+5R+4+3(R+1)log2 n+log2(2(3R+4)),

which tends to minus infinity for gamma<sqrt(2). (The displayed constant 4 is a harmless upper bound obtained by expanding.) For r>=n/6 through the largest possible r<n/2, the concave lower bound D_min is >=n²/4-n/2; summing over at most n! permutations gives ratio to the same bit scale tending to zero, since b_R-m=-O(n^(3/2)). Thus the entire discarded tail is strictly below one unit of bit b_R for large n. No carry into the retained prefix is possible.

For gamma>sqrt(2), the r disjoint 3-cycle permutation type alone contributes L_r >=2^(r(r-1)) for r=R once 3R<=n. Here r(r-1)>2n-4r=b_(r-1)-b_r. This single contribution already crosses the raw block boundary; all weights are nonnegative. This proves sharpness for this block grammar.

## 2. Certified finite version and actual high bits of A(n)

The proof gives a conservative integer test for finite n,R. Take u_r as the minimum of bitlength(n!) and 1+ceil(log2(3r+1))+3r ceil(log2 n). The number of layer permutations is strictly below 2^u_r. It suffices to verify

u_r+r(r-1)<=b_(r-1)-b_r for all 1<=r<=R,
max_(r>R) [u_r+m-D_min(r)] + ceil(log2(number of remaining layers)) <= b_R.

Then each block fits and the entire tail is strictly less than 2^b_R. These tests use only sizes and integer bit lengths; the exact coefficients are not needed to certify the boundary. Enumeration of partitions of r through R=O(sqrt(n)) uses exp(O(n^(1/4))) shapes, each evaluated by factorial and gcd arithmetic of polynomial bit complexity. This computes the leading prefix of B, which itself has length Theta(n^(3/2)); it does not compute the entire A000568 integer in that time.

The user ultimately wants A, not B. If P is the exact prefix at bit b then B lies in [P 2^b,(P+1)2^b). Dividing by n! and rounding inwards yields the integer interval

A in [ceil(P 2^b/n!), floor(((P+1)2^b-1)/n!)].

The common binary prefix of these two endpoints is therefore rigorously correct for A as well. No automatic guarantee of the same number of leading bits is possible without checking whether the division interval straddles a binary boundary. The interval endpoints are explicit and easy to verify.

### Numerical replay

First enumerated all odd partitions for n=12,20,30,50,60,80,100 using the layer formula, accumulated exact BigInt B, checked divisibility by n!, and compared each retained bit block to its exact L_r. The maximal prefix found by checking actual block sizes/tail (not claimed as a universal bound) is:
- n=12, 15 full profiles: R=0, 1 leading bits of B, A decimal digits=12
- n=20, 64 full profiles: R=1, 37 leading bits of B, A decimal digits=39
- n=30, 296 full profiles: R=2, 109 leading bits of B, A decimal digits=99
- n=50, 3658 full profiles: R=3, 277 leading bits of B, A decimal digits=305
- n=60, 10880 full profiles: R=4, 441 leading bits of B, A decimal digits=451
- n=80, 77312 full profiles: R=5, 741 leading bits of B, A decimal digits=833
- n=100, 444793 full profiles: R=6, 1117 leading bits of B, A decimal digits=1333

The conservative no-carry test without enumerating actual layers yields:
- n=100: certified R=5, 941 prefix bits of B
- n=500: certified R=18, 17317 prefix bits of B
- n=1000: certified R=29, 56261 prefix bits of B
- n=4096: certified R=71, 571409 prefix bits of B
- n=10000: certified R=119, 2351441 prefix bits of B

Then actually computed only r<=R and divided the certified interval, with high-prefix results:
- n=20, 2 retained layer shapes: 37 bits of B, 34 identical high bits in A's interval out of 129 total bits (tail checked by the full control)
- n=30, 4 retained layer shapes: 109 bits of B, 108 identical high bits in A's interval out of 328 total bits (tail checked by the full control)
- n=50, 7 retained layer shapes: 277 bits of B, 275 identical high bits in A's interval out of 1011 total bits (tail checked by the full control)
- n=60, 12 retained layer shapes: 441 bits of B, 438 identical high bits in A's interval out of 1498 total bits (tail checked by the full control)
- n=80, 19 retained layer shapes: 741 bits of B, 740 identical high bits in A's interval out of 2766 total bits (tail checked by the full control)
- n=100, 19 retained layer shapes: 941 bits of B, 940 identical high bits in A's interval out of 4426 total bits (tail certified without full count)
- n=500, 1597 retained layer shapes: 17317 bits of B, 17315 identical high bits in A's interval out of 120983 total bits (tail certified without full count)
- n=1000, 23025 retained layer shapes: 56261 bits of B, 56258 identical high bits in A's interval out of 490971 total bits (tail certified without full count)

In particular at n=1000, **23,025 partitions of r<=29 suffice to certify 56,258 actual leading binary digits of A(1000)**, out of 490,971 bits, without computing the entire coefficient. This is not a timing benchmark or a method to read all remaining bits; it is a literal digit certificate. No need to write out those 56,258 bits here; replay specifies the integer.

Replay: generate partitions a of each r through R, construct the nontrivial lengths 2a+1, add n-sum(lengths) singletons, and compute L_r by the exact class-size integer times 2^G. Compute P=sum L_r << (b_r-b_R), and use the dividing interval above. For the full control, retain every odd partition of n; the two expressions are algebraically identical by the layer identity. All arithmetic integer, guards can use bitlength instead of real logarithm.

## Source audit and comparisons

The odd-part filter is correct: for an even cycle, its half-power reverses an antipodal pair, so no tournament is fixed by the original permutation. It is Euler's odd/distinct partition theorem (not his pentagonal recurrence); self-conjugate partitions instead correspond to partitions into **distinct odd** parts. Verified counts at n=50 are 204226 total, 3658 odd-part, 98 self-conjugate. At n=100 total190569292, odd444793, self-conjugate2574, ideal partition-count reduction factor428.445. The ratio grows exponentially in sqrt(n), not n (classical partition asymptotics). The source's operation-time ratio is a historical implementation comparison, not implied by the count ratio and not an optimal counting proof. Its checked log ends at n60 (then an unescaped brace in an f-string raises NameError); the commit title's n80 timing is not confirmed by that output. Counting graphs and counting tournaments are different outputs. Rédei path parity is separate from the odd permutation stabilizer criterion.

Three archive lenses:
- [Gauss symmetry deficit layers](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/gauss-cycle-036-tournament-burnside-symmetry-deficit-clock.md): fixed-layer orbit loss and leading coefficients are the inherited exact input.
- [THM-5098 precision cycle cutoff](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/01-canon/theorems/THM-5098-precision-cycle-cutoff-and-normalized-tournament-congruences.md): low bits are read from a radically different small-cycle-count end; this note reads high bits using small total excess instead.
- [Gilbreath XOR lanes from fixed A000568 excess](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/hardy-a000568-gilbreath-binary-carry-lane.md): native carry control is essential before turning a sector into an actual integer digit.

The [peer's reverse-bit correction gadget](https://github.com/eliottcassidy2000/each-problem/commit/c190c6dc50e0de99626d7ecc8b2998445916840a) distinguishes two physically coupled readings from a scalar endpoint; here the factorial normalization and its division interval are likewise genuinely coupled. A further question is whether high/low certified digits can meet at a subexponential-in-sqrt(n) work threshold, or whether a middle carry bank necessarily remains. No full A000568 closed form, Gilbreath, Chan-Pak or primality result is asserted.