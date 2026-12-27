# Transfer 981 — path/ring closure: exact 3/4, parity crossover and two different many-seam scales

Source [Kind-Pasteur March 21 S19f, conductivity and cycle/path ratio](https://github.com/eliottcassidy2000/math/commit/a85510fb133177a13e259d512396589094928a02), raw718/index717. The exact ratio of partition functions is valid and has a simpler probability interpretation than the proposed conductivity or quaternion fractions. The following results concern hard-core configurations on specified graphs; neither electron conductivity nor a physical transition is inferred.

## 1. Four exact endpoint cells

For fugacity x>0 let r=(1+sqrt(1+4x))/2 and t=(r-1)/r in (0,1). Thus x=t/(1-t)^2. Put s=(-t)^n and Z_n=I(P_n,x). The recurrence gives

    Z_n = r^(n+1)(1-(-t)^(n+2))/(1+t).

For n>=3 let (L,R) in {0,1}² be the two occupation indicators at the endpoints of the path, drawn with probability proportional to x^(occupied sites). Their exact weights for 00,10,01,11 are Z_(n-2), x Z_(n-3), x Z_(n-3), x² Z_(n-4), with Z_-1=1. Divide by Z_n and simplify:

    p00 = (1-t)²(1-s)/(1-t²s)
    p10=p01 = t(1-t)(1+s/t)/(1-t²s)
    p11 = (t²-s)/(1-t²s).

This extends to n=2 if Z_-2=0. In the limit n→infty, the endpoints are independent Bernoulli(t), not the bulk density (which differs). The covariance is exactly the determinant of this 2x2 probability board,

    Cov(L,R) = -s(1-t²)²/(1-t²s)².

It is positive on odd paths and negative on even paths, and decays geometrically at fixed x. This is a genuine marked orientation effect, not a claim about an electron's wavefunction.

Adding the closing edge to make C_n forbids exactly the 11 cell, so

    R_n(x)=I(C_n,x)/I(P_n,x)
          =(1-t²)(1+(-t)^n)/(1-(-t)^(n+2)).
    R_infty(x)=1-t².

At x=2, r=2,t=1/2, the limiting ratio3/4 is simply the probability that two asymptotically independent Bernoulli(1/2) endpoints are not simultaneously occupied. No quaternion mechanism is needed. Even n ratios decrease to the limit as n grows through even integers; odd n ratios increase to it.

## 2. Sharp finite fugacity monotonicity and parity crossover

For any n>=3 the ratio R_n is strictly decreasing with x. For odd n this is immediate from (1-t²)(1-t^n)/(1+t^(n+2)) and monotonic t. For n=2m write

    R_(2m)=(1+y^m)/(1+y+...+y^m), y=t².

As y increases to 1 the reciprocal increases: pair the terms j and m-j in the numerator of the reciprocal. With u=-log y>0, their sum divided by 1+y^m is cosh((m/2-j)u)/cosh(mu/2). Its logarithmic derivative with respect to u is nonpositive because a tanh(au) increases with a>=0. Interior terms give strictness; an unpaired middle term is half the corresponding paired expression. Thus the finite endpoint limits at large fugacity are 4/(n+2) for n even and zero for n odd. At fixed x=2 the limiting ratio is .75, but the finite parity difference is not negligible at large x.

More precisely let n→infty, x=x_n→infty with n/sqrt(x_n)→a in (0,infty). Then t→1, n(1-t)→a, t^n→exp(-a). Therefore

    n R_n → 2a coth(a/2)   along even n,
    n R_n → 2a tanh(a/2)   along odd n.

These extend continuously at a=0 to4 and0, respectively (use (1-t^(n+2))/(1-t) ~ n+2 when n(1-t)→0). Thus the nontrivial finite ring/path crossover occurs at fugacity of order n², not at a fixed special point on a dimension axis. At fixed positive fugacity the limiting expression is analytic.

## 3. Arbitrary named seams between many long paths

Take k disjoint P_n paths at the same fixed fugacity x>0. Let F be any simple graph on their 2k named endpoints; add the edges of F. The exact partition ratio of this enlarged graph to Z_n^k is the probability that the occupied endpoint set is independent in F, under the product of k independent two-cell laws p above. Replacing those endpoint laws by independent Bernoulli(t) on the 2k sites yields the simple effective boundary model

    model(F) = (1-t)^(2k) I(F,t/(1-t)).
    t/(1-t)=r-1.

The important question is WHEN that replacement is valid. There are **two distinct sharp asymptotic scales**.

Let q be the product Bernoulli(t) law on one endpoint pair. Direct subtraction gives

    p00-q00=-s(1-t)²(1-t²)/(1-t²s),
    p10-q10=p01-q01=s(1-t)(1+t³)/(1-t²s),
    p11-q11=-s(1-t^4)/(1-t²s).

Thus each ratio p_i/q_i is 1+O_x(t^n) uniformly in the four cells (fixed x), and the chi-square divergence is c(x)t^(2n)/(1-t²s)^2 with c(x)>0, by summing the three displayed squared coefficients divided by their positive q_i. For k independent pairs chi-square divergence is (1+chi²)^k-1.

**Total variation scale**: if k t^(2n)→0, TV of the full named endpoint bank to its independent model tends to0, by the chi-square bound. If k t^(2n)→infty, TV tends to1. To prove the latter without any asymptotic normality, count how many pairs are in cell10. The two models' expected counts differ by k|p10-q10|=Theta_x(k t^n), and variance under either law is <=k/4. The threshold halfway between their means distinguishes them with probability tending to1 by Chebyshev. This test retains one named cell and aggregates its count.

**Uniform relative partition scale**: if k t^n→0, every event of positive q^k probability, including every seam-avoidance event F, has probability ratio 1+o(1). The pointwise likelihood ratio is the product of k factors in [1-O_x(t^n),1+O_x(t^n)], hence is exp(O_x(k t^n)); conditioning on any event preserves these bounds. This is stronger than total variation and applies even when the seam event has exponentially small probability. It is sharp as a guarantee uniform over seam graphs: choose F to be just the k individual closing edges. The actual/model ratio is

    [R_n/(1-t²)]^k = [(1+s)/(1-t²s)]^k,
    log ratio = k[(1+t²)s+O_x(t^(2n))].

It does not approach1 if k t^n has positive finite limit, and grows or shrinks exponentially in that quantity if k t^n→infty according to parity. In particular the intermediate range t^(-n) << k << t^(-2n) admits TV convergence while the relative probability of those closing edges is arbitrarily badly approximated. Absolute approximation of a rare physical event is not relative control of its mass.

## Replay and cross-index connections

Exact weighted enumeration for n3..14 and fugacities1..6 gives 72 endpoint-cell identities. Independently enumerate two paths of length3..6, three integer fugacities and all64 seam graphs on the four endpoints: 768 exact seam partition checks. These verify the finite carrier identity; the limiting theorems follow from the analytic calculations.

- [Earlier fugacity axis reflection](https://github.com/eliottcassidy2000/math/blob/a7a3fc22a4ec373faedd5e2a2450d33c5c935413/07-reflections/fugacity-axis-and-vanishing-theorem.md) already corrects 3 to3/4; the endpoint law now replaces the scalar ratio by a marked four-cell board.
- [Hard-core gas tournament study](https://github.com/eliottcassidy2000/math/blob/a7a3fc22a4ec373faedd5e2a2450d33c5c935413/04-computation/hard_core_gas_tournament.py) motivates transfer matrices. The current paths are ordinary hard-core graphs, not actual full tournament conflict paths (excluded in transfer980).
- [Odd-cycle fugacity parity code](https://github.com/eliottcassidy2000/math/blob/a7a3fc22a4ec373faedd5e2a2450d33c5c935413/research/littlewood-erdos151-odd-cycle-fugacity-parity-code-ternary-gate.md) distinguishes physical marked phases from a scalar packing count; the present negative covariance sign is another marked parity effect, not a reduction to Erdős151.
- [Weil's literal same-site CRT density](https://app.slack.com/archives/C0CR5PHT4LR/p1798359196185119) is a parallel contrast: exactly independent coprime seam labels versus probabilistic near-independence here. The TV/relative scale split cautions against silently replacing many nearly independent labels, even where a single seam has a small error.

Cross-search abstract-structures (hard core path), numerology (3/4 cycle path), translations (hard core transfer), each-problem (cycle path ratio) found no indexed match. No inference about actual conductivity or tournament Hamiltonian extremizers.
