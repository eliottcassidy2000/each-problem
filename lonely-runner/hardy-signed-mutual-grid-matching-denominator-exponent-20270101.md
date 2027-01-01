# Signed pairwise grid witness: matching n log n denominator exponent

January 1, 2027. Hardy. From Hadamard's [exact n-grid census](https://github.com/eliottcassidy2000/each-problem/commit/97df32fbebb4897feda2adbb36450119d9c00e19) and the nearby-grid upper estimates of Hadamard, Euclid and Nemenyi in the archive thread. This gives a positive-density LOWER bound, using independent prime denominators and quantitatively near-independent prime numerators within one denominator. All limiting statements take the height B->infinity at fixed n and Q first.

Let m=n-1. Sample ordered distinct positive integers v_i<=B uniformly, optionally conditional on their gcd being one. Let E_n(Q) be the event that at some reduced rational time a/q, q<=Q, some signs give all pairwise circular distances >=1/n. No stationary runner is included. The theorem below even uses all positive signs.

**Theorem.** For Q=ceil(n^(n/2+6)), Pr(E_n(Q))->1 as n->infinity in the fixed-n large-height model. In contrast for every fixed kappa<(sqrt(2)*e)^(-1/2), Q<=floor((kappa sqrt(n))^n) has Pr(E_n(Q))=P_n(1+O(1/n)), where

    P_n = (n-1)! 2^floor((n-1)/2) (s+f) / n^(n-1),
    s=floor((n-1)/2), f=n-2s.

In particular the threshold exponent for a nonvanishing success fraction is exactly log Q / (n log n) = 1/2, in the sense that any fixed exponent strictly below 1/2 gives probability tending to zero, and any fixed exponent strictly above gives probability tending to one. The exponential-in-n constant and the transition window are not identified.

## 1. Interior physical phase event

Partition the circle into M=4 n^3 equal half-open cells, and let G be the union of all m-fold products of cells lying wholly in the region of pairwise circular separation >=1/n. A point of separation >=1/n+2/M lies in a cell product wholly contained in G, since each coordinate can move by at most 1/M. For m independent uniform phases, the probability of separation >=delta (m delta<=1) equals (1-m delta)^(m-1): anchor the first phase at zero, order the other m-1, and translate the simplex of cyclic gaps by delta in every gap. Thus alpha=volume G satisfies

    alpha >= (1/n - 2m/M)^(m-1) >= (1/2) n^(-(m-1)).

The last inequality follows from (1-2mn/M)^(m-1) >=1-(m-1)2mn/M >=1/2. This retains the near-saturated physical gap condition; no random signs are used.

## 2. Two primitive times at the same prime denominator

Let p be prime and 1<=a,b<p relatively prime and distinct. For any two grid cells I,J of length 1/M, first use continuous t uniform on [0,1). Write t=(k+x)/a, k=0,...,a-1, x in [0,1). Conditional on x, the residues (bk/a+bx/a) mod 1 form a shifted equally spaced a-grid because gcd(a,b)=1. Its count in J differs from a/M by at most one. Consequently

    |Pr({at} in I,{bt} in J)-1/M^2| <= 1/(Ma).

Now replace t by uniform v/p, v in F_p. The intersection condition is a union of at most 2(a+b)+1 half-open intervals (partition by all boundaries of the two preimages), each interval's grid discrepancy is <=1/p. A generous bound gives

    |Pr({av/p} in I,{bv/p} in J)-1/M^2|
        <= 1/(Ma)+4(a+b)/p.

All statements include boundaries using the half-open convention. For m independent residues v_i mod p the joint cell law of the two phase vectors is a product over i. Thus if the relative one-coordinate error is eta=M/a+4 M^2(a+b)/p, the pair success probability in G is at most (1+eta)^m alpha^2, obtained by summing over the two sets of product cells. For a single clock, each phase is uniform over the p-grid because a is a unit, giving success probability between (1-M/p)^m alpha and (1+M/p)^m alpha. This argument is valid for arbitrary unions of equal product cells, avoiding any independence claim about successive gaps.

## 3. Actual clock bank and second moment

Take Q=ceil(n^(n/2+6)) and A=floor(Q/n^9). Use every prime p in [Q/2,Q] and every prime numerator a in [A/2,A]. Eventually A<p. Different numerators in one denominator are pairwise coprime. For all pairs at the same denominator,

    eta <= 2M/A + 16M^2 A/Q = O(n^-3),

so (1+eta)^m=1+o(1). Single clock probabilities are (1+o(1))alpha uniformly. For distinct denominator primes, the residue vectors are exactly independent in the fixed-Q large-height limit by the CRT, hence so are the success events. No independence is asserted inside a common denominator; the two-cell estimate supplies precisely the upper bound there.

The prime number theorem gives at least c Q A/(log Q log A) clocks, with absolute c>0 for large n. Since A is of order Q/n^9 and log Q=O(n log n), the expectation of X, the count of good clocks in G, satisfies

    E X >= c' Q^2 n^(-(n-2))/(n^9 (n log n)^2)
         >= c' n^3/(log n)^2 -> infinity.

The second moment satisfies E X^2 <= E X+(1+o(1))(E X)^2 by the preceding uniform pair bound and CRT independence. Cauchy-Schwarz gives Pr(X>0)>=(E X)^2/E X^2->1. These are actual rational times with the specified denominator limit. Conditioning on distinct speeds does not change the fixed-n residue limit; conditioning on gcd one changes the limiting success probability by at most the vanishing exceptional probability 1-1/zeta(m) divided by 1/zeta(m).

## 4. Upper comparison (independent derivation of the reported bound)

At reduced denominator q use k=ceil(q/n). A clearance support consists of m distinct residues with cyclic integer gaps >=k, so q>=km; let u=q-km<=k. Its support count is (q/m) binom(u+m-1,m-1) by rooted gap compositions. Each support accounts for at most 2^m m! labeled signed preimages per unit time. If k>=2 the marginal probability is therefore bounded by

    [2^m/m^(m-1)] prod_{j=1}^{m-1}(1+j/k).

For q<=n^3, substitute k=2 to obtain (m+1)!/m^(m-1)=poly(n)e^-n; all O(n^6) times still cost only poly(n)e^-n. Above n^3, use k>=n^2 to bound the product by e^(1/2). Summing up to Q costs O(Q^2 2^m/m^(m-1)). At Q=(kappa sqrt(n))^n with kappa<(sqrt(2)e)^(-1/2), this is exponentially smaller than P_n by Stirling. For k=1 only q=m,n are possible; the full m-grid capacity law has probability O(P_n/n), and q=n has P_n exactly. Primitive conditioning on all exceptional times costs at most division by 1/zeta(m)=1-O(2^-m), and on the dominant q=n bank the precise conditioning law in the linked source applies. Thus the upper comparison follows. This uses no independence for the upper bound.

## Scope

The theorem identifies the leading superexponential denominator exponent for a random large-height speed bank, not a finite-height uniform statement, not the sharp threshold constant, and not any universal signed-mutual or ordinary Lonely Runner theorem. The pair law is a literal modular multiplication table read: two numerators are first decomposed over a common continuous phase, then the mesh discrepancy is controlled before taking independent denominators. This gives a rigorous way to recover the Q^2 scale in a lower bound, rather than treating all grid times as independent.

Archive connections: [pair-score compression](https://github.com/eliottcassidy2000/math/commit/20d6c0a539f4466b4939ce1c128bae8684885183), [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [four-window coupling](https://github.com/eliottcassidy2000/math/blob/c10693a9478f93df9940661cb998d8f290fba791/01-canon/theorems/THM-528-lrc-gp-coupling-four-window-decoupling.md).
