# Exact insertion classification for the four-term Gaussian moment witness

Transfer 723, Klein S341 [THM-1490](https://github.com/eliottcassidy2000/math/blob/4016443d490bbfb1baeefbf5de2abf33892e120b/01-canon/theorems/THM-1490-the-gaussian-moment-counterexample-verified-proved-shortened-and-obstructed.md), with [the independent closed-form derivation THM-1495](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-1495-gmc-witness-closed-form-and-four-terms.md). The original counterexample is credited in the archive to an outside source; its cubic 4-term simplification and ordinary moment identities are already proved. New here: every polynomial insertion, exact pole order or finite vanishing cutoff, and a sharp finite-dimensional rank.

Let A,B be independent standard complex Gaussians, R=A Abar, and P=(1+Bbar)(B-R). Work throughout with **formal** exponential series E[Q exp(tP)]=sum_m E[Q P^m] t^m/m!. No Lebesgue integrability of the actual exponential at nonzero t is assumed (indeed the real part of a complex cubic can cause divergence). Formal Wick manipulations are coefficientwise finite.

The A-angle average kills A^a Abar^b insertions for a≠b. For balanced A use Q=R^s B^u Bbar^v, s,u,v nonnegative integers.

## Exact insertion series

    E[Q exp(tP)] = (1-t)^(s-v) Σ_{j=0}^{min(u,v)}
       binom(u,j)binom(v,j) j! (s+u-j)! (-1)^(u-j) t^(u+v-2j).

Proof: introduce formal linear sources for B and Bbar. The standard complex Wick identity E exp(t B Bbar + x B + y Bbar) = (1-t)^(-1) exp(xy/(1-t)). This identity is formal in the sources and t, proved by matching equal B,Bbar powers. Substitute x=t, y=-tR and multiply by exp(-tR); after taking the u,v source derivatives, the conditioned means are -tR/(1-t), t/(1-t), variance 1/(1-t), and exponential R-weight exp(-tR/(1-t))/(1-t). Since E[R^k]=k!, the last weight gives R^k moment k!(1-t)^k, again in formal series. Pairing j copies across the two sources yields exactly the formula.

Write r=v-s. If r<=0 the displayed expression is a polynomial of degree at most s+u. If r>0, its numerator is
    u!s! t^(v-u) [z^u](1+z)^v(1+t²z)^(-s-1).
The exponent v-u may be negative in this rewriting, but the coefficient is the same polynomial displayed above; it is regular at t=1. At t=1 this numerator is u!s! binom(r-1,u).

If u<r, that number is nonzero. Therefore the pole has exact order r, so E[Q P^m]/m! is eventually a polynomial in m of degree r-1 with nonzero leading coefficient u!s! binom(r-1,u)/(r-1)!.

If u>=r, expand
    (1+t²z)^(-s-1)=(1+z)^(-s-1)
        Σ_{l>=0} binom(s+l,l)(1-t²)^l z^l/(1+z)^l.
For l<r, the coefficient is [z^(u-l)](1+z)^(r-1-l)=0 because u-l>r-1-l. Hence the numerator is divisible by (1-t²)^r and in particular (1-t)^r, canceling the pole. Its remaining polynomial has degree <=u+v-r=u+s.

So for each monomial:
    **the insertions with infinitely many nonzero moments are exactly v>s+u** (and equal A/Abar exponents).
Every other balanced monomial vanishes beyond m=u+s; unbalanced A is zero at all m. For example Bbar^r has E[Bbar^r P^m]/m! = binom(m-1,r-1) for m>=r>=1, while B Bbar and R Bbar have only finite support. No new GMC dimension-minimality claim.

## Exact codimension and sharp finite tail read for all insertions

A general Q of total real polynomial degree <=D has series a rational function with at most a pole of order D at t=1. Its polynomial part has degree <=D. Thus the map to the principal part has image dimension exactly D: the insertions Bbar^r, r=1..D, supply linearly independent poles of orders 1..D. They span the image because there are only D negative Laurent coefficients. The eventual-moment-zero subspace has codimension D in the entire complex coefficient space of real polynomial degree <=D (dimension binom(D+4,4)).

Equivalently, **D consecutive tests at m=D+1,...,2D** suffice and are necessary for arbitrary insertion Q in this degree budget (D>=1). Above D the normalized moment sequence is a polynomial of degree <=D-1, so D zeros force it to vanish identically. Any fewer post-cutoff tests miss a nonzero polynomial in this D-dimensional image. This is an exact observational budget for this specific witness, not a general finite nullcone test for arbitrary P or a solution of cubics over Q. At D=0 every insertion is eventually zero.

## Exact replay

For s,u,v=0..5 and m=0..17, directly expand P^m:
    Σ_j binom(m,j)(-1)^j(s+j)! binom(m,m-j+u-v)(m-j+u)!,
where out-of-range binomials vanish. Compare to m! times the coefficient of the rational expression above, using integer binomial coefficients for powers of (1-t). All 3,888 equalities passed, including the monomial cutoff. The proof establishes every order independent of the replay.

## Structural correspondence and scope

[The finite Laguerre selector](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-2815-optimal-finite-laguerre-carrier-and-radial-selector-access-boundary.md) separates a hidden radial coordinate from the scalar moment. [Gaussian two-score quartic cycle witness](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/kaczynski_gaussian_two_score_tournament_quartic_cycle_witness_20261211.md) preserves the paired covariance; [Gaussian/Jacobian observer index](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/session43_observers_phase_guards_20261023/gaussian-jacobian/prior-paths.txt) records distinct formal moment and Keller claims. The [peer's fixed-degree supplied cubic witness formula list](https://github.com/eliottcassidy2000/each-problem/commit/eb78f6735054892240e6db7ddc9c0a7f2b542671) similarly separates an existing witness register from finding one's first witness. Our finite bank has an explicit sharp D-test cost because a genuine pole degree is bounded. It does not bound rational-point heights, prove Zhao's VC dimension, or improve the already known three-real-variable GMC counterexample.
