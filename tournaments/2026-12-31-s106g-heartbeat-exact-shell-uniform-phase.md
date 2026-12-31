# Transfer 576 (S106g): exact heartbeat phase law on realizable small-SCC Hamilton heights

Source [S106g](https://github.com/eliottcassidy2000/math/commit/71caa915f3ea116e98ddfdbc12d0def07d19c00c), actual numbers_through_tau.py. Its coordinate theta(h)={log(h)/(3 log tau)} admits a rigorous distribution law on an explicit tournament spectrum. Numerically 21 is not the closing endpoint of heartbeat 1: tau^6 is about 38.72, so the integer 38 closes that interval. The exact ratio 21/7=3 establishes only a logarithmic distance, not a characterization of forbidden H.

Let B=tau^3, tau the tribonacci unit. For the restricted grammar in [S106d transfer](https://github.com/eliottcassidy2000/each-problem/commit/e0dec411fc36255ca9463fb50701d170bec3b220) (SCCs of at most five vertices), write h=3^a5^b11^c13^d, all exponents nonnegative. The minimum order is
w=3a+4b+5c+5d-2min(a,b)-floor((a-min(a,b))/2).
Let E_n be distinct heights of minimum order exactly n in this grammar. The convention at h=1 only affects order zero or one.

**Exact shell oscillation.** Its generating function is
G(z)=(1-z^5)^(-3)[(1-z^4)^(-1)+(z^3+z^5)/(1-z^5)].
The first chamber has a<=b, b=a+u, cost=5(a+c+d)+4u. The second has a=b+v, v>=1, cost=5(b+c+d)+ceil(5v/2), giving the two residues 3 and 0 mod 5. Expanding the denominator or counting chamber points gives
|E_n| = n^3/3000 + 1_{n mod 5 in {0,3}} n^3/750 + O(n^2).
Indeed the first term has a single fourth-order pole at z=1 with leading coefficient 1/(4*125); its other poles are at most third-order. The second contributes binom((n-3)/5+3,3) or binom((n-5)/5+3,3) on its two residues. This refines the previously derived cumulative 13n^4/60000 height law with a genuine exact-shell five-period.

**Uniform heartbeat phase on EVERY shell.** For every fixed nonzero integer m,
(1/|E_n|) sum_{h in E_n} exp(2pi i m theta(h))=O_m(1/n).
Proof: fix a,b and set r=c+d as forced by w=n, if nonnegative integer. Sum over c=0..r; after a common unit phase factor this is a geometric sum of ratio exp(2pi i m log(11/13)/(3 log tau)). That ratio is never one: if log(11/13)/(3 log tau) were rational, clearing denominators would yield a nontrivial rational power of 11/13 equal to a power of the algebraic unit tau, and taking the cubic field norm is impossible. The geometric sum is bounded by a constant depending only on m, while there are O(n^2) possible (a,b). Divide by the uniform shell lower bound of order n^3. Weyl's criterion proves uniform distribution, despite the five-period shell cardinality oscillation. The same holds for the union of heights realizable at order <=n by summing numerator and denominator.

**Effective discrepancy.** An elementary norm estimate gives |1-exp(2pi i m log(11/13)/(3 log tau))| >= exp(-C m) for m>=1 with some absolute C. Choose k nearest m log(11/13)/(3 log tau); k=O(m). The nonzero algebraic integer 11^m-13^m tau^(3k) has integer norm of absolute value at least one. The other two conjugate absolute values are bounded by exp(C' m) (also for negative k because tau is a unit). Thus its real absolute value is bounded below exponentially, and division by 13^m tau^(3k) plus the bounded real logarithmic difference yields the desired estimate. Applying the usual Erdos-Turan discrepancy inequality with cutoff c log n for a sufficiently small c proves O(1/log n) interval discrepancy, for exact shells and cumulative heights. No transcendence assumption is needed.

**Contrast with uniform ordinary integers.** On a complete heartbeat [B^j,B^(j+1)) of integers, the proportion with fractional phase in [s,t] subset [0,1] tends to (B^t-B^s)/(B-1), by counting integers in [B^(j+s),B^(j+t)]. This is NOT uniform. The uniform phase theorem for distinct attainable heights arises from the two freely exchangeable prime exponents c,d at identical minimal vertex cost. It is a marked lattice structure, not a mystical preference for any particular floor. It does not claim uniformity for unrestricted tournament counts, for labeled-tournament-weighted sampling, or for prime-factor distributions of arbitrary integers.

Three archive lenses: [rigid-stratum counts](https://github.com/eliottcassidy2000/math/commit/2d6d6de533058930de152794bca33c92ce012de7), [finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), [separate Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac). This is an exact asymptotic for an explicit realizable grammar, not Chan–Pak surjectivity.
