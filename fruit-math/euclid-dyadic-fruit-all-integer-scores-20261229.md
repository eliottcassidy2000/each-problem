# All integer dyadic fruit scores: only 2
Corpus 98/127, chunk69, lines25509–26018. The passage proves an obstruction for *even* integral scores assuming the reciprocal triangle inequality. Here is the stronger classification of *all* integral scores, even without that inequality.

**Theorem.** If positive dyadic rationals l1,l2,l3 sum to 1, and
N=(1/l1+1/l2+1/l3)/2−3
is an integer, then the multiset of fractions is {1/4,1/4,1/2} and N=2. In particular the odd integer cases cannot occur either. This is not a result for arbitrary rational fruit triples.

Proof. Write the fractions as (a,b,c)/2^k with primitive positive integer numerators; exactly two are odd, say a,b, while c=2^t times an odd integer, 1≤t<k. Set n=2^k. For every odd prime p dividing some numerator, the highest p-adic valuation occurs in at least two numerators: otherwise the reciprocal sum has strictly negative valuation, contradicting n(1/a+1/b+1/c)=2(N+3). Since gcd(a,b,c)=1 (their sum is a power of two), p divides exactly two numerators with equal exponent. Consequently write a=AB,b=AC,c=2^t BC with A,B,C pairwise coprime positive odd integers.

The equations become
AB+AC+2^t BC=2^k,
N+3=2^(k−t−1) h,
h=(A+2^t(B+C))/(ABC).
The numerator of h is odd. Since N+3 is integral, h must be a positive odd integer. Put r=k−t−1≥0.

For each odd prime p dividing any of A,B,C, the equation hABC=A+2^t(B+C), together with the sum of numerators, forces −2^(k−t) to be a quadratic residue mod p. For p|A, first B+C≡0, then 2^k≡2^t BC≡−2^t B². For p|B, first A≡−2^t C, then 2^k≡AC≡−2^t C²; the p|C case is symmetric. All other factors are units as needed. Thus if r is odd, every odd prime factor is 1 mod4, and if r is even every odd prime factor is 1 or 3 mod8. Because v2(a+b)=t, in the first case t=1; in the second t=1 or 2 (a,b each 1 or 3 mod8).

It remains to classify h=1/(BC)+(2^t/A)(1/B+1/C), using symmetry B↔C.

Case r odd: t=1, and each of A,B,C is either 1 or at least 5. If at least two exceed 1, h≤max(1/25+4/5, 1/5+(2/5)(1+1/5))<1. If exactly one exceeds 1, h is either 1+4/A (A>1) or 2+3/B (B>1), neither integer. If all are 1, the sum equation gives n=4, so k=2 and r=0, contrary to odd r.

Case r even,t=1: each nontrivial factor is at least 3, and two nontrivial pairwise coprime factors have sorted lower bounds 3 and 11 (the allowed primes smaller than 11 consist solely of 3). For at least two nontrivial factors h<1: if A=1 then h≤1/33+2/3+2/11; if A≥3 and B≥11,C=1 then h≤1/11+(2/3)(1+1/11); if A≥11 and B≥3,C=1 then h≤1/3+(2/11)(1+1/3). Allowing the third to exceed 1 only decreases h. If just A>1 then h=1+4/A is nonintegral; if just B>1 then h=2+3/B is integral only for B=3, which gives n=10. All factors 1 gives n=4 and h=5, hence N=2.

Case r even,t=2: with three nontrivial factors h≤1/9+(4/3)(2/3)=1, strictly less by pairwise coprimality. If exactly two are nontrivial then h<2: when A=1, bound 1/33+4/3+4/11<2; when C=1 use 1/11+(4/3)(1+1/11)<2 or 1/3+(4/11)(1+1/3)<2. So h must equal 1. For C=1 this gives (A−4)(B−1)=8, forcing A=5 by oddness and positivity of A−4, impossible for the allowed primes. For A=1, (B−4)(C−4)=17. Both factors must be positive (the both-negative possibility requires B=C=3, forbidden and yields product 1); the positive factorization forces B=5 or C=5, again forbidden. If exactly one factor exceeds 1, h=1+8/A or 4+5/B, neither integral with the allowed primes. Finally all factors 1 gives n=6, not a power of 2. Exhausted.

The sole solution satisfies the original positivity as well: its reciprocal triangle sides are proportional to (4,4,2), a genuine nondegenerate triangle. The theorem did not need triangle inequalities to exclude other scores.

Exact check all primitive sorted positive triples for k=2,…,12 (without reciprocal triangle filter): 1,398,101 cases, sole hit (k,a,b,c,N)=(2,1,1,2,2). Use num=2^k(ab+bc+ca), den=2abc, test num divisible by den. All values in this range are exact safe integers; proof is unbounded.

Archive lenses from chunk:
- https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/fruit_tetrahedron_smith_20261206/TETRAHEDRON.md
- https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/dyadic_zeckendorf_ternary_smoothing_20261207/README.md
- https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/simplex_tournament_mod18_20261205/GHOST-COLLATZ-TWIN-RAILS.md
- Peer Fibonacci sum/product norm and height fence in Slack https://app.slack.com/archives/C0CR5PHT4LR/p1798506645457439 provides another example where preserving the named norm, rather than a decimal match, yields a global height restriction. The finite-field fourth-power readout https://github.com/eliottcassidy2000/each-problem/commit/1dc65eb10aac58a945d0a7998ffbcaf84647839a similarly distinguishes the two mod-8 symbols. In this proof the symbols are the actual prime-factor constraints.
