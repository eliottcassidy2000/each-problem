# Exact ternary reservoir grammar and the four-exponent stationary cusp

Corpus C086 (lines 34001–34400) suggests using the joint quantities a=v2(u+1), b=v3(u+1) on the positive accelerated Collatz map u'=(3u+1)/2^k. This is a necessary valuation relation, not a descent theorem.

For a k=1 step, (a,b)->(a-1,b+1). For k>=2 one has a=1 and
```
u'+1 = [3(u+1)+2^k-2]/2^k.
```
Thus for even k, b'=0. For odd k>=3 define r=v3(k-1); LTE gives v3(2^k-2)=1+r. If b!=r, b'=1+min(b,r). If b=r, writing w=(u+1)/3^b and c=(2^k-2)/3^(b+1), the exact remaining debt is b'=b+1+v3(w+c). This equality seam genuinely depends on the named next trit. Under ternary Haar conditioned on b=r (independently of the dyadic k condition), v3(w+c)=0 with probability 1/2, and equals t>=1 with probability 3^-t. These are conditional one-step Haar probabilities, NOT an independent sequence under iteration.

There is a stronger deterministic constraint on actual positive odd trajectories after the first odd step: u is always a ternary unit, and its residue mod3 is 2^(-k_previous). Reduce 3u+1+2^k mod9. If k≡3 mod6, it is 3u mod9, hence always v3(u'+1)=1. If k≡5 mod6, b'>=2 iff k_previous even, otherwise b'=1. If k≡1 mod6, b'>=2 iff k_previous odd, otherwise b'=1. This provides a literal two-symbol read, and explains why the valuation b alone is not sufficient for the general signed carry update.

**Exact finite-alphabet grammar.** For k in {1,2,3,4}, on ternary-unit states the reservoir has deterministic transitions
```
1: b -> b+1
2,4: b -> 0
3: b -> 1.
```
They hold for any ternary unit input, even in a hypothetical counterexample's trajectory segment. For the stationary 3-adic law of the four contractions with independent equal probabilities (the [Hadamard multiplicity law](https://app.slack.com/archives/C0CR5PHT4LR/p1798515974085939)), this gives an *exact cusp* at -1:
```
Pr_mu(v3(u+1)>=B) = (1/2)4^(-(B-1)), B>=1.
```
At B=1 just require the last symbol odd. For B>=2 the final B-1 symbols must be 1, and the previous symbol odd; independence of the contraction choices for this stationary process proves the formula. More generally with symbol probabilities p1,p2,p3,p4, replace the right side by (p1+p3)*p1^(B-1). In particular the multiplicity M_r at the stationary cylinder -1 mod3^(r+1) is exactly one (since its probability is 1/(2*4^r)). The local mass exponent there is log_3 4, greater than 1, rather than the worst-case global Frostman exponent. In terms of the [collision-density ledger](https://github.com/eliottcassidy2000/each-problem/commit/84cb3aefa077caf3d808525e29f34a9e8e11ef1f), the average density on this cylinder is (3/4)^r, tending to zero. This is an exact example of non-Haar local geometry, but does not prove global L2 absolute continuity or ordinary Collatz convergence.
