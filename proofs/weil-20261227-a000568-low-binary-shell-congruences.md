# Transfer 105 (index4750, Boxeph July21 S213): read low binary bits of A000568 from short cycle-type shells

Source [S213](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2723-from-boxeph-2026-07-21-boxeph-s213-chirality--tooth.md). The parity statement follows from a stronger direct Burnside valuation argument. This is a compact independent derivation of low-bit shell congruences, not a novelty claim about 2-adic tournament enumeration: the valuation itself is [A007150](https://oeis.org/A007150) and Robinson's 1991 paper *Exponents of 2 in the numbers of unlabeled graphs and tournaments* studies it.

Let a(n)=A000568(n), n>=3. Burnside over odd cycle-type partitions lambda=(l_1,...,l_k) of n gives summand 2^e/z, where
e=(n-k)/2+sum_{i<j} gcd(l_i,l_j), z=product_l l^{m_l} m_l!.
Reason: even vertex cycles cannot preserve a tournament (opposite points interchange endpoints), each odd l-cycle has (l-1)/2 pair orbits within it, and two cycles give gcd pair orbits. Every orbit has a compatible orientation choice. Odd parts mean v2(z)=sum_l v2(m_l!).

Since each gcd>=1 and v2(z)<=k-1, the valuation after stripping 2^floor(n/2) is at least
((k-2)^2-2)/2 when n is even, and (k-1)(k-3)/2 when n odd.
Thus for any fixed bit precision h>=1, only partitions with k<ceil(2+sqrt(2h+2)) can contribute modulo 2^h to the stripped integer (allowing k=1,2 explicitly when h small). Enumerating only these bounded-part shells and inverting odd denominators modulo 2^h reads the low h bits using O(n^{O(sqrt(h))}) arithmetic operations, without traversing tournament classes or even the full partition inventory.

## Odd order
For odd n, k=1 gives valuation exactly (n-1)/2. At k=3, denominator valuation<=1 so the stripped valuation is at least 1; k>=5 has stripped valuation >=4. Therefore v2(a(n))=(n-1)/2, including n=3.

For odd n>=5 write T_3(n) for the number of unordered triples of distinct pairwise coprime positive odd integers summing to n. Then
a(n)/2^((n-1)/2) = n^{-1}+2(n-2)^{-1}+4 T_3(n) (mod 8),
where odd inverses are taken modulo 8. The only k3 summands with stripped valuation<3 have pairwise gcds all 1. A repetition must be (1,1,n-2), contributing exactly 2/(n-2); every distinct triple contributes 4/(abc)=4 modulo8. Any nontrivial gcd adds at least2 to the exponent. In particular normalized residue is n^{-1}+2 mod4; the first two bits beyond the forced zero suffix are fixed by n mod4 alone.

## Even order
For even n>=8, every k>=4 term has stripped valuation at least3. For k=4, the generic denominator bound gives exponent>=3 unless multiplicity pattern (2,2) or (4); in a (2,2) pattern some repeated part >=3, yielding an extra gcd penalty of at least2, and in a (4) pattern all parts>=3 (n>=8), yielding still more. For k>=6 the coarse bound is sufficient. At k=2 with equal parts l>=5 odd, the stripped exponent is l-2>=3, so only unequal pairs with gcd1 or3 remain. Consequently
a(n)/2^(n/2) = sum_{a<b,a+b=n,gcd(a,b)=1} (ab)^(-1) + 4 #{a<b,a+b=n,gcd(a,b)=3} (mod 8).
The pairs are positive odd automatically in the gcd1 and gcd3 cases for n even. Mod4 all coprime products ab are -1 if n=0 mod4 and +1 if n=2 mod4. Thus the normalized residue equals -phi(n)/2 or +phi(n)/2 respectively mod4. In particular if v2(phi(n)) is 1 or2, then
v2(a(n))=n/2 + v2(phi(n)) - 1.
The n=4,6 special cases are direct a=4,56 (valuations2,3). If v2(phi(n))>=3, further shells or weighted unit sums may be needed; no uniform valuation formula claimed there.

## Replay
Exact modular odd-partition calculation (strip powers of two from each denominator and invert remaining odd factor mod8) checked 55 values n=5..60 excluding n6 against the pair/triple formulas. This does not assert that the even valuation is always determined by phi(n). For arbitrary requested bit depth the shell cutoff above gives an exhaustive exact algorithm.

The source's toothpick parity remains a geometric involution statement; this stronger divisibility does not follow merely from counting mirror pairs. It locates the binary carry in the actual permutation cycle-type inventory and explains the odd-order trailing zero pattern directly.
