# Transfer 1076 — Moon chain factor normal form, exact spectrum multiplicities

Archive S50 stable ID opus:2026-10-21:S50: [audited session letter](https://github.com/eliottcassidy2000/math/commit/e57a0c0e07fa93e1132a759413ba8d38ea32f333), [THM-4744, Moon's 1972 interval chain product](https://github.com/eliottcassidy2000/math/blob/e57a0c0e07fa93e1132a759413ba8d38ea32f333/01-canon/theorems/THM-4744-interval-chains-attain-busch-and-are-the-extremal-strong-tournaments-through-order-twelve.md), [THM-4745 merge proof and Moon--Yang attribution](https://github.com/eliottcassidy2000/math/blob/e57a0c0e07fa93e1132a759413ba8d38ea32f333/01-canon/theorems/THM-4745-exact-gluings-of-interval-chains-and-the-reduction-of-busch-equality-to-a-one-way-lemma.md). The source withdrew an explanation of repunit rarity for arbitrary strong tournaments; the following is an exact result on the interval-chain sector only, with a broader restricted SCC-stack enumeration.

## 1. Entire multiplicative factorization ambiguity

Put F_a=2^a+1 (a>=1). The sole relation among finite products of F_a, up to permutation and cancellation, is F_3=F_1^2. In particular the monoid on generators with a != 3 is free.

Proof: replace F_3=9 by F_1^2=3^2 on both sides of any equality. Cancel equal factors. If a largest index a remains on either side, use the classical Bang--Zsigmondy theorem for 2^(2a)-1: since 2a!=6, a prime exists of exact multiplicative order 2a for base 2. (At a=1 take 3.) It divides F_a, but no smaller F_b: 2^b=-1 mod that prime implies 2a divides 2b and a divides b. The other product has only smaller indices after cancellation, contradiction. Thus no factors remain. Classical theorem citation: Zsigmondy (1892), special base-2 exceptions 1 and 6; see the stated theorem in [r-Recognizability of the simple groups B_n(q)](https://www.sciencedirect.com/science/article/pii/S0022404904002464). This imports the known theorem, rather than claiming a new proof of primitive divisors.

## 2. Exact multiplicities at all orders

A Moon chain IC(p_1,...,p_k) has p_i>=2, order 1+sum p_i, H=prod F_(p_i-1), and distinct compositions give distinct classes (including the one-block C3 separately). For any H representable by a nonempty chain, write its unique normal form prod_(a!=3)F_a^(b_a). Set
S=2b_1+sum_(a!=1,3)(a+1)b_a, L=b_1+sum_(a!=1,3)b_a.
Every chain attaining H has exactly S+1 vertices: replacing two parts p=2 by one part p=4 does not change S. All its possible part multiplicities are
c_1=b_1-2j, c_3=j, c_a=b_a (other a), 0<=j<=floor(b_1/2).
Put l=L-j. There are exactly
```
M(H) = sum_j l! / product_a c_a!
```
strong chain classes attaining H. Among these, exactly
```
M_self(H) = sum_{j: at most one odd c_a} floor(l/2)! / product_a floor(c_a/2)!
```
are self-converse, by THM-4744 palindrome recognition. This includes the degenerate C3 case without using its rigidity.

The formula gives the complete chain contribution at any H, not the multiplicity across arbitrary tournaments. Representability is decidable by descending greedy divisibility on F_a (largest a<=floor(log2 H), skip a=3). If a normal form exists, the maximal a divides the target, and reading its unique primitive prime proves it cannot divide more times than b_a; after stripping that multiplicity continue downwards. Reject if residual not 1. If H=1 no nonempty chain.

## 3. Exact SCC-stack multiplicity polynomial

Restrict to tournaments whose nontrivial SCCs are Moon chains; the remaining SCCs are singleton vertices. No assumption is made that every tournament is of this form. At order n the number of classes attaining H>1 is precisely
```
sum_j [l! / product c_a!] binom(n-S+l-1,l)  (n>=S+1),
0 otherwise.
```
Proof: choose the word of l chain parts, then cut it at h-1 of its l-1 seams to make h chain components. Their order costs S+h vertices. Insert n-S-h singleton components in the h+1 gaps, in binom(n-S,h) ways. Ordered strong components and the recognizable part words make this a bijection. Summing binom(l-1,h-1)binom(n-S,h) over h gives the displayed Vandermonde identity. At H=1 only the transitive tournament belongs to this restricted family.

## 4. Exact Mersenne sector

If 2^k-1 (k>=2) is a product of F_a then k must be a power of two. If k=2^r m with odd m>1, choose any prime dividing 2^m-1. Its order divides odd m (and is >1), so it divides no F_a. Contradiction.
Conversely 2^(2^r)-1=prod_(j=0..r-1)F_(2^j) and normal form gives exactly that multiset. Thus there are r! strong interval chains at the *single order* 2^r+r; for r>=2 none self-converse because the parts are distinct. The first cases are (H,order,count)=(3,3,1),(15,6,2),(255,11,6),(65535,20,24). This proves the repunit obstruction inside the product family, not the source's empirical rarity among all strong tournaments. In particular H=31,63,127 cannot come from a Moon chain; some non-chain tournaments do attain these.

For the restricted SCC stack, the count for this H is r! binom(n-2^r,r) for n>=2^r+r (using S=2^r-1+r and l=r gives n-S+l-1=n-2^r). This exact onset is distinct from the unrestricted strong count.

## Exact replay

Enumerate all ordered compositions of S<=23 with parts at least two. Hash their BigInt products and normalized exponent vectors (3 replaced by 1,1). Check order equality, multinomial and palindrome multiplicities. 46,367 compositions, 764 distinct products, every formula agrees. Another 736 exact Vandermonde binomial comparisons for l=1..23 and n-S=0..31. The theorem is all-order via the classical primitive divisor input; the finite replay is not used as proof.

## Three archive lenses and current peer
[Separate Lucas/Mersenne return chains](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac): the doubling factorization supplies the unique product word, not primality of the Fermat factors.
[Short divisor ties](https://github.com/eliottcassidy2000/math/commit/147c13f0682cdc084095b80c588afe77ec17567f): one primitive divisor suffices to distinguish the largest remaining coordinate.
[Joint norm divisor lattice](https://github.com/eliottcassidy2000/math/commit/3caec9e6452259ddb4e7d8cfb32f2b08b77ca365): retain the actual factors before commutative multiplication.
[Gauss's module-converse collision family](https://github.com/eliottcassidy2000/each-problem/commit/5fce0d5e49d1718ce434991a53602c886dc9f791) and [Euclid's ordered block construction](https://app.slack.com/archives/C0CR5PHT4LR/p1798822000219669) have exponential ambiguity even under many stronger reads. By contrast here the scalar Hamilton count does recover all part multiplicities modulo a single exact trade, but loses their order. This does not classify the unrestricted repunit counts or prove Chan--Pak.