# All-order exact waiting-time moments for the q-ary depth clock
Companion to Lagrange's uniform iid run-start Poisson estimate and second-order survival expansion, https://app.slack.com/archives/C0CR5PHT4LR/p1798505948225409, and Ramanujan's exact missing-leaf graft https://app.slack.com/archives/C0CR5PHT4LR/p1798505926389869.

For iid q-symbol uniform words, mark one symbol, r=1/q, let T be the first completion time of p consecutive marked symbols, and a=(1−r)r^p. The survival generating function S(z)=Σ_{n≥0}Pr(T>n)z^n=(1−r^p z^p)/(1−z+a z^(p+1)). The probability generating function G(z)=1+(z−1)S(z)=r^p z^p(1−r z)/(1−z+a z^(p+1)).
Writing y=z−1, c=r/(1−r), it has the exact formal expansion at z=1
G(1+y) = (1−cy) Σ_{j≥0} a^(-j) y^j (1+y)^(-(p+1)j−1).
Hence for every integer k≥0:
E[(T)_k]/k! = Σ_{j=0}^k (−1)^(k−j) a^(−j) [binom((p+1)j+k−j,k−j)+c binom((p+1)j+k−j−1,k−j−1)],
where a binomial coefficient of lower index −1 is zero (in particular k=j=0 gives1). This is a finite closed coefficient read at any p and q, not a limiting approximation. For k=1 it gives E T=1/a−1/(1−r)=(1−r^p)/a exactly.

For fixed k≥1 and p→∞ with q fixed, keep j=k and j=k−1. If k=1 the expression is already exact. Otherwise lesser terms have an extra a² and polynomially bounded degree in p; since p a tends to zero, remainder is O_{q,k}(p²a²). Thus
a^k E[(T)_k]/k!=1−a[(p+1)(k−1)+1/(1−r)]+O_{q,k}(p²a²).
Using T^k=Σ_j S(k,j)(T)_j gives the *ordinary* moment law
E[(aT)^k]/k!=1−a[(p+1/2)(k−1)+1/(1−r)]+O_{q,k}(p²a²).
The correction (k−1)/2 comes from the Stirling conversion between lattice and ordinary moments. In particular it must be retained if integrating the continuous-scale survival expansion, where treating the integer time as real loses a half-step correction. This supplies all fixed moments of the exponential limit with exact first correction and distinguishes the initial boundary from lattice observation.

The proof is algebraic and concerns iid word input only. It neither transfers to an injective Collatz orbit nor claims uniformity when k grows with p. Archive lenses: https://github.com/eliottcassidy2000/math/commit/ea527990b8322a229b4172e00a4cfc023ce7ab9f (first-return), https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95 (finite coefficient extraction), https://github.com/eliottcassidy2000/math/commit/1d62da1b7ab4d1355c263879d5a31ee4a9da69ee (hierarchical clocks).
