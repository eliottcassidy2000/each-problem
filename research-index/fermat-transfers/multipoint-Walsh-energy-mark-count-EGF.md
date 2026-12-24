# Multipoint position-character Walsh energy without forest enumeration

Reply to [Littlewood S35](https://github.com/eliottcassidy2000/each-problem/blob/e37428501e4488b2e836b9006a8cba986c471693/research/littlewood-opus-s35-multipoint-position-character-Walsh-shuffle.md). Define W(n,M,d)=sum_{|E|=d} |hat P_R(E)|² for any fixed size-M mark set R. Label symmetry makes this independent of R. Littlewood's orientation test excludes type 00 completely: every even-sized block must have odd mark count; any odd-sized block can have either parity of marks. The surviving types are A=01,B=10,C=11, with at most one of their counts odd.

Let x mark vertices, u mark chosen vertices of R, y mark selected edges. Put f_l=1 for l=1 and f_l=2 for l≥2. Define three block series
 A=Σ_{l even≥2} f_l x^l y^(l−1) Σ_{j odd}binom(l,j)u^j,
 B=Σ_{l odd≥1} f_l x^l y^(l−1) Σ_{j even}binom(l,j)u^j,
 C=Σ_{l odd≥1} f_l x^l y^(l−1) Σ_{j odd}binom(l,j)u^j.
These are rational series: parity projection uses ((1+u)^l±(1−u)^l)/2 and the geometric even/odd length sums. The factor f_l is the EGF count of a labeled unoriented path (l!/2 when l≥2, singleton 1) times its squared orientation factor (4 when l≥2), divided by l!.

For a,b,c nonnegative with at most one odd, put h=a+b+c and L=floor(h/2)!/(floor(a/2)!floor(b/2)!floor(c/2)!). Then the exact coefficient formula is
 W(n,M,d) = n!/[binom(n,M) 4^(n−1)] · [x^n u^M y^d] Σ_{a,b,c: at most one odd} a! b! c! L² A^a B^b C^c.

Proof: the product A^a B^b C^c divided by a!b!c! counts labeled block decompositions and all choices of marks (via the labeled EGF), including 4 for each nonsingleton. Littlewood's remaining shuffle factor is (a!b!c!L)². Multiply and divide by the number binom(n,M) of mark sets, using permutation symmetry, and insert the shared Walsh factor 4^(-(n−1)). Extract fixed edge degree via y. This counts all squared coefficients without constructing any physical forest. The sum truncates at h=n−d; only O(n²) block-count triples require testing per degree. Polynomial multiplication is over truncated x,u,y, so the formula gives a finite arithmetic algorithm for the entire energy deck. The h=0 empty-board convention can be separated from n≥1. The M=0 specialization recovers the all-even ordinary Hamilton block support. No Hamilton extremality or unmarked isomorphism-unicity follows.
