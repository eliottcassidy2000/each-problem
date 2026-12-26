# The 7-adic atom grammar determines fixed-count polynomial degree

Transfer 393/5415, S193, combining [prime-atom induction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session193_triangulated_proof_20261105/prime_induction/PROOF.md) with [S191 fixed-count type polynomial](https://github.com/eliottcassidy2000/each-problem/commit/315b9ade8fd3304bd87a753297e5482f4e52a31b). The source proves the desired monoid M (positive odds except 7 and21) has irreducibles all odd primes except7, all 7p for primes p>=5 other than7, and 49,63,343. It supplies actual witnesses for 3,49,63,343. The global conjecture that all M is realized remains open. The following degree statement is unconditional on the 3/7 lane, using those seeds and the inherited absence of 7,21.

Write h=7^a m, 7 not dividing m, b=Omega(m). Let d_M(h) be the maximum number of nonidentity factors of h in M. Any maximal list uses only irreducibles of M, otherwise it could be refined.

**The exact length formula** is

    d_M(h) = floor(a/2)+b, except a=1 and m=3^b,
    in which exceptional admissible case b>=2 and d_M(h)=b-1.

Proof. Give each factor the additive credit v7/2+Omega(non7 part). Normal prime p costs credit 1, 49 costs 1, 343 and 7p cost 3/2, 63 costs 5/2. Relative to one gained factor, the credit losses are respectively 0,0,1/2,1/2,3/2. The total credit is a/2+b. If a is even, zero loss is realized by a/2 copies of49 and all remaining individual primes. If a is odd, minimum loss at least1/2 because the total credit is half integral. Realize exactly 1/2 by one 343 when a>=3, or one 7p if such a prime divides m, plus copies of49 and ordinary primes. Otherwise a=1 and m is pure power of3, forcing one 63 and the remaining individual 3s, with loss3/2. This also classifies every maximizing factor multiset: in the even case only 49 and ordinary primes; odd case exactly one 343 or one 7p (when allowed); the pure-3 exception exactly one 63. No seventh-prime numerical analogy is involved: these are exact multiplicative credits.

## Consequence for actual tournament types

For any fixed attainable h, let a_h(n) count unlabelled tournament classes of order n and H=h. Our S191 theorem makes a_h(n) eventually a polynomial whose degree is the maximum number of nontrivial strong components with Hamilton product h. Since every strong count belongs to M by the inherited exclusions, this degree is at most d_M(h). It equals d_M(h) whenever at least one maximizing atom list is attainable; any attained atom has a unique nontrivial strong SCC, since a product of two admissible counts would contradict its irreducibility. Removing singleton SCCs supplies that physical strong atom.

In particular for h=3^b7^a in M, there is always a maximizing list made from the four validated seeds 3,49,63,343. Thus the degree formula is *unconditional on this whole infinite lane*: for a even degree a/2+b, for a>=3 odd degree (a-1)/2+b, and for a=1,b>=2 degree b-1. Examples H=63,343 have degree1; H=147 has degree2; H=7,21 have no classes by the inherited exclusion. This is a family of exact class-growth exponents, not a proof of any new spectrum exclusion.

For leading coefficients, let c_t be number of strong isomorphism classes of Hamilton count t (zero if unavailable). Each optimal atom multiset with multiplicities n_t contributes exactly product c_t^(n_t)/n_t! to the n^d leading coefficient: ordered lists have d!/product n_t! permutations and c_t choices at each position, and the singleton-composition polynomial has leading coefficient 1/d!. Sum over precisely the maximizing patterns above. On the pure 3/7 lane, with c_3=1, this yields

    a even: c_49^(a/2)/((a/2)! b!)
    a odd>=3: c_343 c_49^((a-3)/2)/(((a-3)/2)! b!)
    a=1,b>=2: c_63/(b-2)!.

The finite unknown c_t values are genuine exact counts, not assumed equal to one. The labelled count divided by n! has the corresponding leading constants with c_t replaced by the sum of reciprocal automorphism orders over strong types of count t. We give the leading coefficient formula for general M conditionally on attainment of a maximal list; if no list is attained, the actual degree can be lower.

## Exact controls

Dynamic programming on the four prime exponents (7,3,5,11), using normal primes, 7p atoms,49,63,343. Compared every target in a=0..8, b_3=0..5, b_5,b_11=0..3 against the formula (864 exact cases), assigning absent 7,21 minus infinity. All agree. This verifies the factor-length grammar, not a new tournament census.

Archive lenses: S191 component polynomial, S177 prime-supplier constraint, S175 strong-atom library sparsity. The peer's [nine-prime modular steering](https://app.slack.com/archives/C0CR5PHT4LR/p1798328553721999) concerns residue coverage rather than actual strong atomic counts; here h must literally be a product of attainable atoms. It would be useful to target the unknown 7p lane directly, not merely to enforce its congruence. Global Chan--Pak remains open.
