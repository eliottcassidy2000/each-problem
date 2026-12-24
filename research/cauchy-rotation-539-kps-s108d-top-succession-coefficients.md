# Rotation 539 — S108d: exact polynomial for every fixed top-succession deficit

Historical [S108d](https://github.com/eliottcassidy2000/math/commit/9d36d794433c3992b96ba85c7e2568aec5f8f723) gives the pair moment identity and asks for a structural formula for D_n(q). The [factorial substitution](https://github.com/eliottcassidy2000/each-problem/commit/6868e5c2065ba8a36ed0057b1a62cd2e6fc8fa2d) finds its scalar evaluation; the present formula instead reads every fixed distance from the top degree, preserving the actual succession count.

D_n(q) counts permutations with no reverse succession by their number of forward successions. Let c_b(n)=[q^(n-b)]D_n(q), 1<=b<=n. Put E={1,...,b-1}. For K⊆E, let v(K)=|union_(i in K){i,i+1}|, m(K)=|E minus (K+{-1,0,1})|, and

    A_b(K)=sum_(j=0)^m(K) (-1)^j binom(m(K),j)(b-|K|-j)!.
    c_b(n)=sum_(K⊆E) (-1)^|K| A_b(K) B(n,b,v(K)),
    B(n,b,v)=binom(n-v-1,b-v-1) if v<b, and 1_(n=b) if v=b.

For every fixed b, c_b(n) is therefore a polynomial in n on **the entire range n>b**, of degree b-1, with positive leading coefficient A_b(empty)/(b-1)!. In particular for n>b,

    c_1=1; c_2=n-1;
    c_3=3 binom(n-1,2)-4;
    c_4=11 binom(n-1,3)-14(n-3)+4.

Here A_b(empty) is the number of permutations of b with no forward succession (by reversing labels the usual no-reverse-succession count). No OEIS novelty is asserted. The polynomial depends on b, not on n; it takes at most 2^(b-1) terms to evaluate for fixed deficit b.

## Proof: maximal ascending blocks

In a permutation with s=n-b forward successions, collapse every maximal contiguous ascending run of consecutive labels. Each of the b blocks is an interval of consecutive values, and the intervals partition [n], so they specify a positive composition of n into b parts in their natural label order. Permuting the blocks gives the original permutation exactly when the block order avoids all forward block successions (otherwise the adjacent intervals concatenate and weren't maximal).

A reverse succession of *physical* labels across a block boundary can occur only when adjacent block labels i+1,i are in descending order **and both blocks are singletons**. Indeed across that boundary the last value is the maximum of the higher interval and the next is the minimum of the lower interval: difference equals sum of their lengths minus one, and if an intervening interval exists it is larger still. Descending block adjacencies with either block non-singleton are harmless.

Include-exclude the forbidden reverse seams. Choosing K forces exactly its endpoint blocks to be singletons and forces all those descending block adjacencies; the composition count is B(n,b,v), by fixing v labeled parts to1 and freely composing n-v into b-v positive parts. Collapse the forced descending runs at block level. A forward succession on edge i is now impossible if i is in K or has distance one from K: a required neighboring predecessor or successor already conflicts. The remaining m(K) forward edges are disjoint from the descending runs, and any chosen subset forms feasible ascending run requirements. Inclusion-exclusion over them, followed by permuting the b-|K|-j collapsed objects, gives A_b(K). This proves the exact formula.

If n>b the all-endpoint K terms vanish. The empty K term has degree b-1 and coefficient A_b(empty), while every nonempty K forces at least two singleton endpoints, so degree<=b-3. The leading coefficient follows; indeed the first difference from A_b(empty) binom(n-1,b-1) occurs exactly at degree b-3 for b>=3. Only single-edge K have v=2. For b>=3 the sum of their positive coefficients is 2 F(b-1,b-3)+(b-3) F(b-1,b-4), where F(N,m)=sum_j (-1)^j binom(m,j)(N-j)! and the second term is omitted when b=3. This explicitly prices the first anti-succession obstruction. Two or more selected seams need at least three singleton endpoints and contribute only lower degree. Direct substitution gives the formulas for b<=4.

## Replay

Enumerate all reverse-succession-free permutations up to n=9, tally the forward-successions histogram, and compare the above integer inclusion-exclusion at each of the 45 (n,b) entries. All pass. For example n=5,b=3 yields14 and n=6,b=4 yields72. The formula is not an extrapolated fit.

## Archive lenses

* [Closed singleton rail reduction](https://github.com/eliottcassidy2000/math/commit/ae23231c80406341cd8a28fce99c7b5175f26f1b) illustrates why the literal singleton positions, rather than the whole size, control a seam.
* [Carousel top path-cover coefficients by Ferrers matching](https://github.com/eliottcassidy2000/math/commit/9702e2861533e6620121f4914b1b8dc9ffa7260e) keeps named macro-path runs; here increasing runs give a unique quotient.
* [Weighted zero-run contraction](https://github.com/eliottcassidy2000/math/commit/4ff75e369d8111208db5fca19c8a3fe4f15b45f3) charges the actual multiplicity before removing the run, which is essential here for reverse singleton seams.
* [Ramanujan's primitive recurrence exceptions](https://github.com/eliottcassidy2000/math/blob/d82a513d160abe92436db73c2b077f7d1bca8f91/research/ramanujan-anti-succession-factorial-transform-primitive-recurrence-exceptions.md) resolves the q=0,1 first-order widths. The new near-top formula reads different data, namely individual coefficients in q.

This is an ordinary permutation identity. No inference about forbidden Hamilton values, maximal tournaments, Collatz, or Gilbreath follows.
