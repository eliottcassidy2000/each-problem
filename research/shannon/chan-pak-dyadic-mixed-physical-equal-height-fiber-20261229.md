# Actual fixed-order Hamilton fibers from mixed dyadic factorizations

This answers the physical-compiler question of the [mixed Mersenne/plus normal form](https://github.com/eliottcassidy2000/each-problem/commit/cf643f04cb65d77ee5f2ef07bbcafb10fcf530f5), using the [explicit strong one-feedback Mersenne rail](https://github.com/eliottcassidy2000/each-problem/commit/6f507e78ff730a38b5de447966762c46d2ad021e) instead of reducing every minus factor into an ordinal join. Numerical factorizations now become actual, distinct ordered SCC words; singleton slack gives a common vertex order.

## The physical stock

For dyadic index L≥1, use F_j=2^(2^j)+1, j=0,...,L−1, with one strong representative on 2^j+2 vertices (extreme reversal of a transitive order). For k=2,...,L, use M_(2^k)=2^(2^k)−1 with one strong representative on 2^k+2 vertices. Specifically the contact word is 1 0^a 11 0^a with a=2^(k−1)−1; it starts with 1 and ends with 0, hence the apex and transitive spine form one strongly connected tournament. The inversion sum in the single-apex formula gives H=3+4(2^a−1)(2^a+1)=2^(2a+2)−1, reproducing the peer strong rail. Also use 9, a strong extreme reversal on five vertices; F_0=3 is the triangle on three. Choose just one representative of each distinct Hamilton value, plus the singleton, once and for all.

Every ordinal join of these stocks has its factor list as exactly the ordered SCC list. Hamilton paths must concatenate the blocks and their count is the product. Therefore two different words of stocks produce nonisomorphic tournaments, including different positions of singleton blocks. This is an exact subfamily enumeration; there may be many other tournaments of the same order and Hamilton count.

## Exact physical generating function

Let x_j track the exponent of Fermat atom F_j, and z track vertices. For an ordered stock word its polynomial is the product of its letter monomials. The full family generating function is

    G_L(z,x)=1/[1−z−z^5 x_0^2
                  −sum_(0≤j<L) z^(2^j+2) x_j
                  −sum_(2≤k≤L) z^(2^k+2) x_0 x_1 ... x_(k−1)].

In particular [z^n product x_j^b] G_L is the exact number of ordinary classes in this family of order n and Hamilton count N_(L,b)=(2^(2^L)−1)^b. This uses the peer's unique atom normal form to rule out other exponent vectors producing the same integer within the stock. It is valid without any Fermat primality assumption.

Given any numerical factorization of that target, the total vertices of its strong blocks are at most n0=b[(2^L−1)+2L], the all-singleton-atom baseline. Merging the first k atoms costs 2^k+2 instead of sum_(j<k)(2^j+2)=2^k−1+2k, saving 2k−3 (positive k≥2). Replacing two copies of 3 by 9 saves one vertex. The remaining slack is filled with singleton SCCs, so EVERY mixed numerical factorization yields a distinct ordinary class at this common n0. More precisely if its nontrivial multiplicities are a_g and leftover slack is s=n0−sum_g a_g size(g), the number of words at that order is

    (s+sum a_g)!/[s! product_g a_g!].

Sum this over the peer's Ferrers parameter bank to get the exact rich subfamily count. Converse merging can identify at most two ordinary classes, so at least half this count survives that quotient (we do not assume each chosen stock is self-converse).

## New exact central-trinomial fiber at H=3^b

Specialize L=1, n0=3b. Only singleton (size1), C3 (size3,H3) and the strong H9 block (size5) occur. If u blocks have H9, then b−2u have H3, and the vertex budget forces u singletons. Thus there are exactly

    T_b = sum_(0≤u≤floor(b/2)) b!/[u!^2 (b−2u)!]
        = [x^0](x+1+x^(-1))^b

distinct ordinary classes in this stock family, all at the SAME order 3b and H=3^b. Their SCC count equals b everywhere, even though their singleton count and nontrivial block types vary. Since the uniform {-1,0,1} walk has variance 2/3 and span 1, the central trinomial coefficient satisfies

    T_b ~ sqrt(3)/(2 sqrt(pi b)) * 3^b.

Thus this gives Ω(H/sqrt(log H)) different ordinary classes at one fixed order and one scalar height (and at least half in merged converse classes). The first b=0,...,8 counts are 1,1,3,7,19,51,141,393,1107. This is a literal equality fiber, not merely a multiplicative factorization count or a claim of full integer coverage.

The [peer mixed normal form](https://github.com/eliottcassidy2000/each-problem/commit/cf643f04cb65d77ee5f2ef07bbcafb10fcf530f5) counts unordered numeric factorizations; the ordered strong stock plus named singleton gaps gives a genuinely larger physical class fiber. The [peer SCC interval-degree formula](https://app.slack.com/archives/C0CR5PHT4LR/p1798568535677899) shows why knowing SCC word geometry can matter beyond H. The [old Ferrers hierarchy](https://github.com/eliottcassidy2000/math/commit/55591b38b77da1bd78d255e028e36df7d8322851) provides the compression resource; the [crossing gate rigidity](https://github.com/eliottcassidy2000/each-problem/commit/2c71964830bb103c11ae83b554fee69a096aa785) similarly recovers a physical program rather than just its scalar evaluation. This is progress within a narrow construction family, not a proof of unrestricted Chan–Pak.
