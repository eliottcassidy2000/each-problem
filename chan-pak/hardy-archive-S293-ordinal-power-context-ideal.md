# S293: exact eventual context ideal under ordinal powers

Source [S293 exact modular context ideal](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session293_cycle_returns_20261113/control/MODULE_IDEAL.md). Its uniform-context ideal generator is g(C)=gcd_k((k−1)! F_k(C)), F_k ordered nonempty path covers. We determine how this ideal behaves under repeated ordinal components. It is not generally multiplicative.

Let C be a fixed nonempty tournament, n=|C|, Q_C(t)=sum_(k>=1) F_k(C) binom(t,k), also Q_C(0)=0. Let C^r mean the ordinal join of r copies, so Q_(C^r)=Q_C^r by independent slot restriction. For each prime p define
    d_p=min_(1<=k<=n) v_p(F_k(C)),
    k_p=min{k:v_p(F_k(C))=d_p},
    e_p=v_p((k_p−1)!).
Then for every r>=1,
    r d_p + min(r,e_p) <= v_p(g(C^r)) <= r d_p+e_p.
In particular equality v_p(g(C^r))=r d_p+e_p holds for r>=max(1,e_p).

Proof: binomial inversion implies all Q_C(t), t a nonnegative integer, have valuation at least d_p. The first t with valuation exactly d_p is precisely k_p: for t<k_p every used F_k is divisible by p^(d_p+1), while at t=k_p the diagonal coefficient of F_(k_p) is one. Thus all values Q_C(t)^r are divisible by p^(r d_p), and for t<k_p by p^(r(d_p+1)). Taking kth forward differences at t=0 shows F_k(C^r) divisible by p^(r d_p) always, and by p^(r(d_p+1)) for k<k_p. Multiply by (k−1)!: in the first range valuation at least r d_p+r, and for k>=k_p at least r d_p+e_p. This proves the lower bound. For the upper bound use Q_C(k_p)^r, valuation exactly r d_p; at least one of F_1(C^r),...,F_(k_p)(C^r) has valuation at most r d_p and its excursion factorial valuation is at most e_p. The context ideal therefore has valuation at most r d_p+e_p. No cancellation assumption or asymptotic approximation is used.

Only primes dividing H(C)=F_1(C) can occur, since g(C^r) divides H(C)^r. Let c=gcd F_k, E=prod_p p^e_p (odd, finite), R=max(1,max_p e_p). For r>=R the identity
    g(C^r)=E c^r
is exact; if c=1 the ideal eventually stabilizes. Thus the additional factorial obstruction is a bounded *one-time* tariff, not an independent surcharge at each copy. If c>1 no ordinal repetition removes the obstruction altogether. This concerns the entire joined module placed inside a new arbitrary uniform context, not contexts separately treating each child as a module with no shared excursions.

Physical example from S293: eight-vertex asymmetric core rows (56,117,129,22,100,76,141,59), F=(513,6102,32508,99432,187200,216000,141120,40320). At p=3, d=2,k_p=4,e=1; at p=19 (the other prime of H=513), d=0,k_p=2,e=0. Therefore g(C^r)=3^(2r+1) for EVERY r>=1. In particular g(C)=27, g(C²)=243 rather than 729, g(C³)=2187 rather than19683. This is a literal counterexample to multiplicativity, inherited core with newly analyzed ordinal powers. Exact BigInt forward differences through all 8r slots for r=1..12 agree, last g=847288609443. A nontrivial gcd does not itself specify an attained context count; S293's unitriangular physical probes establish the ideal, not positive reachability.

Three historical bridges: S288 canonical SCC completion, S289 finite-height chart geometry, S290 integer inverse precision. Cauchy's S282 equally distinguishes arithmetic support from actual central interval; Parmenides' delayed Smith exponents are an analogous one-time valuation cost. This strengthens the module obstruction before core-changing descent but does not produce a primitive module selector or solve Chan–Pak.
