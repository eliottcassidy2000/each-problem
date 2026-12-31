# ShaAV timing: exact prescribed-period compiler and cardinality-only exceptional prime avoidance

Source passes: [Bridge/Timing.lean](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/lean/OAI/NumberTheory/ShaAV/Bridge/Timing.lean) and [SF/Base.lean](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/lean/OAI/NumberTheory/ShaAV/SF/Base.lean) read to EOF. Extends [Heraclitus's single good parameter timing compiler](https://app.slack.com/archives/C0CR5PHT4LR/p1798706630205489) from choosing one artificial period to choosing an arbitrary prescribed sufficiently large integer period, given an explicit threshold for the other premises. Only elementary integer operations and bounded prime searches are needed. This is a conditional effective-interface lemma, not proof of the global ShaAV assumptions or a PR cubic algorithm.

## 1. Avoid S using its cardinality, not its largest member

For admissible u, source P=u.P=2^A i is an integer power of 2, where in this notation P=2^(A*i), A=100 g(1+g), g=u.dim>0, t=i*g. Fix P as an integer. If |S|<P, use the P disjoint Bertrand intervals
(2^j 3^P, 2^(j+1) 3^P), j=0,...,P−1.
Each contains a prime; choose the least one by bounded trial division. These P different primes avoid any finite set of fewer than P prime labels. Every one satisfies
3^P<p<6^P, hence P<log p<2P
using 1<log3 and log6<2. Zero dependence on max S; all arithmetic and the search are primitive recursive in P. One may also use Heraclitus's original max-S bound when it is cheaper. For a freely chosen period M=2^(4P^101), log M is between 2P^101 and 4P^101≤P^103 since P≥2. The source p≤M follows at once.

## 2. Given every large genuine period, choose u by integer comparisons

Fix dimension g, a single Y satisfying the source scale prerequisites, and suppose every valid parameter u_i at that same Y with i≥I satisfies the still-needed approximation/kit/room/residue/arena premise. This is supplied by an effective eventual threshold if available; we do not establish one. Increase I so I≥51, all source parameter scalar conditions hold, and P_I>|S|. Write c=2^A, P_i=c^i. For ANY prescribed M≥2^(4P_I^101), compute the bit-length floor L=floor(log_2 M), by integer operations. Choose the largest integer i with 4P_i^101≤L. Such i exists and i≤M, a deliberately loose primitive-recursive search bound. Then
  log M ≥ L log 2 > 2P_i^101,
  log M < (L+1) log 2 ≤ 4P_(i+1)^101 log 2 < 4 c^101 P_i^101 ≤ P_i^103.
The last inequality follows 2i≥102, c≥4, so c^(2i)≥4c^101. Thus the timing windows overlap at the source's actual literal exponent spacing; no transcendental logarithm comparison or unbounded search is required. Select p from part 1 with the same i, and p≤M because log p<2P_i≤2P_i^101<log M. All six hypotheses of Timing are now met. In particular the actual source's eventual quantifier over M has a PR cutoff in a supplied effective i-threshold, rather than merely a constructed one-period witness.

If the source's largeness predicate is effective uniformly once Y≥Y0 at fixed dimension g, choose Y≥max(Y0,stepsAux(g),3^(10^100)) then i≥max(Y^(10^8),3^(10^100),51,|S|+1) satisfies the named scalar conditions. Any effectiveness issue in choosing the remaining premises and their thresholds is untouched.

Three archive lenses: [same-frame height](https://github.com/eliottcassidy2000/math/commit/c32339b42f1c827212b5e5b6be84154a300d83fd), [prime determinant order](https://github.com/eliottcassidy2000/math/commit/58bd143224ce0b6775f90081dc01476b27f8619f), [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). The critical distinction is selecting one shared literal parameter for all the source inequalities rather than proving the separate eventual statements with incompatible clocks.
