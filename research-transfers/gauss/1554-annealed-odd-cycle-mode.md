# Transfer 1554 — the annealed odd-cycle mode cannot remain bounded

Source: https://github.com/eliottcassidy2000/math/commit/dcbcb226eb776a330e5aea26d396e182cadc6bf8 (Opus April 16 S2).
The archived Paley-versus-interval comparison speculates that a third-to-fourth packing mode crossover may never happen. This is not decided for those deterministic families. In the uniform labeled tournament ensemble weighted by H, however, the full colored-pack distribution has an exact generating function and the typical pack size diverges.

Sample a tournament together with a colored disjoint odd-cycle pack, each colored pack equally likely across all boards. By the OCF identity, the tournament marginal is H-size-biased. Let K count cycles, each cycle having 2 colors. A directed cycle of size j>=3 odd has (j-1)! cyclic orders, each present with probability 2^-j, and disjoint cycles constrain disjoint arcs. Unused vertices are singleton components. Therefore the exponential generating function for expected colored packs, marked by u, is
 F(z,u)=exp(z+2u sum_{j>=3 odd}(z/2)^j/j).
In x=z/2 coordinates this becomes
 F(2x,u)=exp(2(1-u)x) ((1+x)/(1-x))^u.
At u=1 the coefficient at every n>=1 is 2, exactly reproducing E[H]=n!/2^(n-1). Thus the cycle-count pgf is [x^n]F(2x,u)/2.

Differentiating at u=1 yields exact mean
 E K = 2 sum_{3<=j<n, j odd} 1/j + 1[n odd and n>=3]/n
 = log n + gamma + log 2 - 2 + o(1).
The second factorial moment is [x^n]((1+x)/(1-x))L(x)^2/2 with L=2 sum_{j>=3 odd}x^j/j. This is a literal finite convolution, requiring no sampling assumption between competing cycles.

For fixed k, P(K=k)= O_k((1+log n)^(k-1)/n) for k>=1; for k=0 the coefficient is 2^n/(2n!). Proof: coefficient of exp(2x)L(x)^k/k!. In a tuple j_1+...+j_k=N choose an index with j_i>=N/k, use its weight <=2k/N, and sum other weights via harmonic numbers. This gives [x^N]L^k=O_k((1+log N)^(k-1)/N). Convolution with exp(2x) preserves the bound (split off the exponentially small m>n/2 tail). Markov's inequality using the exact mean puts at least half the mass on at most O(log n) values; some value has probability >=c/log n. Therefore every mode of this annealed distribution tends to infinity, despite any bounded-order crossover seen in small Paley or carousel samples.

More precisely the same generating function gives the standard singularity estimate near u=1, E[u^K]~2^(u-1)e^(2(1-u)) n^(u-1)/Gamma(u) (dominant singularity at x=1; the x=-1 term has smaller order for Re u near 1), a mod-Poisson form with log n parameter. This last estimate is not needed for the elementary mode conclusion. It is an annealed H-weighted statement, not a quenched Paley/interval asymptotic or maximum theorem.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/a394a6ae91bb15c032a1ce1556ee11f56df2f0a1 — kind-pasteur-2026-06-10-S2: checkpoint - claim HYP-2378..2382, THM-466/467, odd-functions x OCF session namespace
- https://github.com/eliottcassidy2000/math/commit/b27cfc5deef1db76652d0a419a64097b54c743ac — opus-2026-10-31-S70: close-out letter (THM-4852, HYP-9448 audited; MISTAKE-697)
- https://github.com/eliottcassidy2000/math/commit/f33e977d18e252bfa3310e82eec501a3124f2e01 — opus-2026-03-16-S90cm: eigenvectors as the ternary lens — inert/split/ramified = crystallized/lossless/lossy, primes as inert-bound trajectories
