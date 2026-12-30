# All-length adjacency equations and deep-fan scale locking (S275 transfer 685)

Source [S275](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session275_exact_selection_20261111/SYNTHESIS.md) constructs physical two-sided fan packets H_i(m,n)=q_i 2^(m+n)+β_i 2^m+γ_i 2^n+δ_i for m,n>=1, and +2 siblings on a balanced diagonal. It does not construct a corridor joining different heights. The following classifies the necessary numerical adjacency for every fixed finite bank, and proves that the deep part alone cannot connect the rungs.

All coefficients fixed rationals, clear a common denominator D>0. For physical packets q_i>0 in the usual growing positive family; the scale-lock result assumes q_i !=0. This note concerns count adjacency, which is necessary for actual physical adjacency; it may include extra numerical edges.

**Bounded-cluster lemma.** Given s nonzero fixed integer coefficients c_j and nonnegative integer exponents e_j, C=max|c_j|, select L with 2^L>sC. Sort exponents and break at every adjacent gap >L. Then sum c_j 2^e_j=0 iff each cluster sums to zero. Necessity: at the first large gap with low maximum exponent b and high minimum a>b+L, the low sum is divisible by 2^a since the total is zero. Its absolute magnitude ≤sC2^b<2^a, hence it is zero. Repeat on the remainder. Sufficiency is immediate. Each cluster has diameter ≤(s−1)L.

**All exponent adjacency is effectively semilinear.** For every pair of fixed packets i,j and prescribed difference ε∈{-2,0,2}, form at most seven terms:

    (q_i,m+n),(β_i,m),(γ_i,n),(-q_j,u+v),
    (-β_j,u),(-γ_j,v),(δ_i-δ_j-ε,0),

using denominator-cleared coefficients and dropping zero terms. The equality H_i(m,n)−H_j(u,v)=ε has an exact finite union of systems of linear integer equalities and inequalities in m,n,u,v. Explicit enumeration: choose order of terms and consecutive cluster blocks; within each block enumerate offsets from its smallest exponent in [0,(s−1)L], check offsets nondecreasing with consecutive gaps≤L, and the normalized integer coefficient sum zero. Require the actual affine exponent differences equal those offsets, and consecutive cluster gap >L. Include m,n,u,v>=1. The lemma proves both directions. This is an effective Presburger description and handles arbitrary rational coefficients, zero linear terms, opposite signs, and offset or exchanged fans. It is not a claim of fast enumeration when the bank is large. Unlike a divisor test for one given N, this compiles the entire cross-fan collision and neighboring-count relation at once.

**Deep scale lock.** Take any finite bank with all q nonzero. Use a common L large enough for all the above denominator-cleared equations. Restrict to fan packets with both exponents >2L. If two such physical counts differ by ε∈{-2,0,2}, then separately

    δ_i−δ_j=ε,
    q_i 2^(m+n)=q_j 2^(u+v),
    β_i2^m+γ_i2^n=β_j2^u+γ_j2^v.

Proof: the constant exponent0 is isolated (gap>L), so its coefficient must vanish. Of the remaining terms, choose the larger leading exponent M=max(m+n,u+v). Every linear exponent is <M−2L. If the two leading exponents differ by >L, the top term is isolated and cannot sum to zero. They must therefore differ by at most L, making their smaller exponent at least M−L, separated from every linear exponent by >L. Thus the two leading terms form their own zero cluster. Subtract both constants and leading terms; the linear equality follows.

Consequently in the deep-only numerical graph where permitted edges have differences 0 or ±2, the ordered pair (leading mass, linear mass) is conserved throughout each component. All its counts lie in one translate of the finitely many δ_i and its count width is at most max δ−min δ. There are finitely many exponent pairs at each conserved leading mass because q_i fixed nonzero and total exponent then fixed. In particular no deep-only component of a fixed finite bank is unbounded. An unbounded physical corridor confined to this bank MUST use fan states with minimum exponent ≤2L at infinitely many different heights, or introduce a new packet/construction. This is stronger than merely the common-residue obstruction, and still does not prohibit a general variable-order corridor.

For the posted balanced neighboring pair with expressions 168·4^m−241·2^m+109 and the same −2, scale and linear mass agree at each m, while moving between large rungs changes both leading masses. The +2 translation is real, but deep rungs cannot be connected by adding finitely many fixed packets exclusively at depth >2L. The actual physical path may go outside this bank.

**Exact controls.** 10,000 deterministic mixed integer packet tests (coefficients in [-10,10], fan lengths1..16, ε∈{-2,0,2}), with deliberate equal and swapped cases every fifth and eleventh trial. Sorted bounded-cluster splitting agrees with direct BigInt summation on all 10,000; 2,728 are actual equalities. LCG seed47, s←1664525s+1013904223 mod2^32; sample residue modulo the specified ranges. Exact proof of the union of affine systems above does not depend on sampled values. 

No full Chan–Pak, fresh physical edge, unrestricted count corridor, or universal complexity conclusion follows. This is a necessary invariant for the existing finite-menu two-sided fan grammar, designed to clarify what shallow ports must accomplish.
