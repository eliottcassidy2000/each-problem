# Adelic endpoint response: bounded-order moment repair and a Prouhet obstruction
2026-12-30. Complement to Littlewood's [aligned frontier gcd-sum theorem](https://github.com/eliottcassidy2000/each-problem/commit/1e7ce49f7c8ba9d20021cf7ace43ad0966255a07) and Ramanujan's [weighted radical inverse](https://app.slack.com/archives/C0CR5PHT4LR/p1798597350751849).

Let E be a finite bank of reduced endpoints a/b with multiplicities c_b. Let n≥3 be fixed. For aligned scale nm, define the s-moment of the same literal lifted weights W=gcd(D,n)/D, s≥1 an integer:
F_s(m)=sum of W^s over all (n−2)m lifts of each endpoint.

## Exact moment transform
Set M_s(m)=m^(s−1)F_s(m)/(n−2). The same CRT factorization gives
M_s(m)=Σ_b c_b/b^s · ∏_{p^k||m, p∤b} A_s(p,k),
A_s(p,k)=Σ_{x mod p^k} gcd(x,p^k)^s / p^k
= p^((s−1)k)+(1−1/p) Σ_{j=0}^{k−1}p^((s−1)j).
The formula follows by the exact gcd= p^j shell counts; primes dividing b contribute 1, as before. In particular for squarefree m, A_s(p,1)=p^(s−1)+1−1/p, and its increment above one is nonzero for s≥1.

Take mixed differences in each named prime coordinate and divide by the product of the corresponding increments. Ordinary subset Möbius inversion then recovers W_{R,s}=Σ_{rad(b)=R} c_b/b^s. Thus every moment s separates the weighted radical buckets while higher prime powers alone cannot separate different denominators within a bucket.

## Exact finite repair
If the endpoint count C is known, M_s(1) for s=1,...,C gives the first C power sums of the multiset of reciprocals 1/b, counted with multiplicity. Newton identities over Q recover its monic polynomial and hence all denominators. A known upper bound C is enough: pad with zeros to C and discard the recovered zeros. Alternatively, if the positive buckets are known and each has its own count bound, apply this argument bucketwise. No variation of scale m at s=1 can replace these additional moment marks.

## No fixed finite number of moments suffices universally
For any t≥1 split integers 1,...,2^(t+1) into the two Prouhet classes according to parity of popcount(a−1). They have equal cardinalities and equal power sums through degree t. This follows by the product generating identity ∏_{j=0}^t(1−z^(2^j)), which has a zero of order t+1 at z=1; apply the first t derivatives, then shift from a−1 to a. Choose L divisible by every a and by one extra copy of every prime dividing their least common multiple, and optionally scale L by a fixed integer. Set b_a=L/a. All denominators have the same radical because the extra copy prevents all prime factors from vanishing. For every s≤t the two denominator banks have identical W_{R,s} and thus identical F_s(m) at *every* aligned m, yet are different banks. All b_a can be made divisible by any prescribed n using an extra common factor. Taking endpoints 1/b_a and (b_a−1)/b_a produces symmetric distinct reduced rational banks, with equal endpoint count and identical transformed moments. This is a statement about abstract endpoint banks satisfying the divisibility and symmetry constraints, not their simultaneous realizability as actual runner safe endpoints.

At t=1 the four integers 1,2,3,4 split {1,4} versus {2,3}, giving the same sum. For t=2 take {1,4,6,7} versus {2,3,5,8}; both have sum 18 and square sum 102, yet different cubic sum. This supplies the exact boundary between a finite known count and a universal fixed-order observer.

Three archive lenses: [denominator moment minimization](https://github.com/eliottcassidy2000/math/commit/3e420ee48acae0d67b5314fef93c845080505f1e) separates fixing an extremal bank from reconstructing one; [centered higher sieve moment tails](https://github.com/eliottcassidy2000/math/commit/0c28b60e7a69e5008a76714022090cc4ab25ae1b) suggests guarding the moment order; [Ramanujan-sum unit-restricted Dirichlet series](https://github.com/eliottcassidy2000/math/commit/f99e93604aff22a132e9c601e5f45189c1c65eae) records the denominator as a literal arithmetic register. The atlas divisor symmetry and unit quotient card motivated the factorization; Ramanujan's radical obstruction is the exact s=1 specialization. The additional proof burden for Lonely Runner is physical endpoint realization and a global safe-mass bound; no LRC or prime Gilbreath proof is claimed.
