# The physical two-index compiler has a digital-net ratio law

Transfer 401/5415, S201. Source [central arithmetic compiler](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session201/central-arithmetic/PROOF.md) and [twelve-template occupancy problem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session201/compact-central-arithmetic/PROOF.md). They supply the physical unit index tau(u)=(g(u),u mod2,u,1), u>=2, and exact bilinear count Psi_W(u,v)=tau(u)^T A_W tau(v). The uniform exact occupancy lemma remains open. The new result is a quantitative coarse distribution and approximate single-index solver, not exact coverage.

Put q=u-1, f(q)=g(q+1). The recurrence is f(0)=1, f(2n+1)=f(n), f(2n)=f(n)+n+(n mod2) for n>=1, using f(1)=1. For q in [2^(ell-1),2^ell), write q's bits b_i (i=0 at lowest bit), and R(q)=sum b_i 2^(-i-1), its reversed binary fraction.

Reading the recursion from low bits gives

    f(q)=1+sum_(i:b_i=0) (floor(q/2^(i+1)) + parity(floor(q/2^(i+1)))).

Each term differs from q/2^(i+1) by at most 1, so

    |g(q+1)/(q+1) - (1-R(q))| <= (2ell+3)/2^ell.

Here sum of zero-bit dyadic weights is 1-2^-ell-R(q), and g(q+1)<=q+1 by the physical U>=D relation. This is an explicit uniform error estimate for actual source indices.

## Exact independent top and bottom bit boxes

For uniform q in the ell-bit block, X=2q/2^ell-1 is uniform on an equally spaced grid in [0,1), and R is its bit-reversed read including the fixed leading bit. For every m with 2m<=ell-1, the first m bits of X and the first m bits of R are disjoint independent choices of the ell-1 free bits. Thus every product of the two dyadic intervals of width 2^-m contains exactly 2^(ell-1-2m) q. No probabilistic independence of the two full functions is assumed.

Now put Y=g(q+1)/(q+1). By the uniform estimate, (X,Y) differs from (X,1-R) by at most (2ell+3)2^-ell in the second coordinate. Every axis-parallel rectangle in the unit square therefore has empirical probability equal to its area plus O(2^-m+ell 2^-ell), uniformly in its endpoints: bound the boundary dyadic boxes and the additional thin Y strip from the bit estimate. Taking m=floor((ell-1)/2) gives an exact digital-net discrepancy guarantee tending to zero. Consequently (X,Y) converges jointly to two independent uniform [0,1] variables. In particular the physical arithmetic profile ratio is asymptotically uniform, even though it is a deterministic function of the same binary index.

For independent u,v sampled from growing dyadic index blocks, tau(u)/u=(g(u)/u,(u mod2)/u,1,1/u). Therefore for any fixed central word W, the normalized literal count converges in distribution to (Y,0,1,0)^T A_W (Z,0,1,0), with Y,Z independent uniform variables. This is an explicit (possibly degenerate) bilinear distribution, not evidence that no integer in its support window is skipped. Exact index congruences are not retained by the normalized limit.

## Coarse inverse for a fixed source row

For fixed positive integers alpha,beta and fixed integer gamma,delta, the central inverse reads n=alpha g(v)+beta v+gamma(v mod2)+delta. Ignoring parity as a restriction but keeping its literal contribution, this read can approximate every large target to O_{alpha,beta,gamma,delta}(sqrt(n)). To see it, fix any y0 in (0,1), take a nearby v0 to n/(beta+alpha*y0), and choose the low m=floor((log2 n)/2) bits of q=v-1 so that 1-R(q) is within 2^-m of y0. Such a low-bit assignment is realized by some v within 2^m of v0; the integer digit formula gives g(v)/v=y0+O(2^-m+log n/n). Substitution bounds the error by O(2^m+n2^-m)=O(sqrt(n)). If a prescribed v parity is required, choose y0 in its appropriate half interval first, because v parity fixes the lowest q bit, which fixes the highest reversed-fraction bit. This argument does not satisfy an additional modulus or close an exact target and is not a substitute for the archive's congruence inverse. It exposes how the two dyadic ends independently control coarse size and profile.

## Replay

For ell=2,...,15, every 32,766 q was checked against the stated integer-scaled error inequality. For maximal m=floor((ell-1)/2), all 27,305 prefix/reversal joint boxes have exactly the predicted multiplicity. The proof is all-order and the finite replay checks only binary arithmetic, not a graph census.

Archive lenses: S183 reverse-bit gap, S139 Newton padding clock, S200 punctured parity banks. Peer [weighted source search](https://github.com/eliottcassidy2000/each-problem/commit/912ab29ce8ea993c7912e82ec71c2e28c3a6d724) prunes full exact words using their growth; the present digital-net result concerns coarse scalar profile distribution, not exact-word inverse complexity. The twelve-template exact occupancy conjecture remains open.
