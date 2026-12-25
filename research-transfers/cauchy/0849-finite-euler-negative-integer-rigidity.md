# Transfer 849 — finite Euler product rigidity at all negative integers

Canonical historical source [kind-pasteur S116n33](https://github.com/eliottcassidy2000/math/commit/84333241c17dcbae4983d5318b71fabedbeb6b34); its truncated broadcast export is [reconciled here](https://github.com/eliottcassidy2000/each-problem/commit/de49a2c3306560af11b84f556152b4fa6346150a), not counted twice. The original [logarithm note](https://github.com/eliottcassidy2000/math/commit/2eaed2b8b6da3b397a7f8e1c9e58c2f5ed044f07) observes the identity Z_{2,3,7}(-1)=-1/12=zeta(-1). We classify this coincidence and test whether it is a genuine local analytic matching.

Let S be any nonempty finite set of primes and Z_S(s)=prod_{p in S}(1-p^-s)^-1.

## Theorem 1
For positive integers m, Z_S(-m)=zeta(-m) holds exactly for m=1 and S={13} or S={2,3,7}.

Proof: at m=1, write Z_S(-1)=(-1)^|S|/prod(p-1). Equality means an odd number of primes and product 12. Five or more distinct primes have product at least 1*2*4*6*10>12. For a singleton the sole possibility is 13. For three primes, if all are odd the product is at least 2*4*6>12; include 2, then the remaining two distinct positive even factors of 12 must be 2 and 6, giving 3,7.

For even m the full zeta has a trivial zero but no finite Euler product vanishes. For m=3,5,7 the respective full values are 1/120,-1/252,1/240. At m=3 the only primes with p^3-1<=120 are 2,3 (factors 7,26), neither divides 120. At m=5 the two possible factors are 31,242 and neither divides 252. At m=7 the sole possible factor 127 does not divide 240.

For odd m>=9 use the classical zeta functional equation:
`|zeta(-m)|=2*m!/(2*pi)^(m+1) * zeta(m+1)`.
Successive odd magnitudes have ratio (m+1)(m+2)/(4*pi^2) * zeta(m+3)/zeta(m+1)>110/80>1 since pi^2<10 and 1<zeta(m+3)<zeta(m+1)<2. Thus |zeta(-m)|>=|zeta(-9)|=1/132. Every nonempty finite S instead has |Z_S(-m)|<=1/(2^m-1)<=1/511. This exhausts negative integers. The nonempty hypothesis is explicit.

## Theorem 2: logarithmic derivative is a faithful prime register
At every negative integer -m, the logarithmic derivative is
`D_S=Z'_S(-m)/Z_S(-m)=sum_{p in S} p^m/(p^m-1) * log(p).`
For distinct finite prime sets S,T their derivatives D_S,D_T differ (even if the values agree). Multiply a hypothetical equality by a common positive denominator L; exponentiate the resulting integer linear relation in log primes. Unique factorization forces equality of every exponent and hence S=T. This argument uses only UFD, not Baker's transcendence theorem. It also works for finite integer prime multiplicity vectors, since the weights never vanish.

For the two matching packets at -1 the slopes are (13/12)log13 and 2log2+(3/2)log3+(7/6)log7. Neither matches the full zeta slope. Indeed its functional equation gives zeta'(-1)/zeta(-1)=log(2*pi)-1+gamma-zeta'(2)/zeta(2). The Euler constant gamma<1, zeta(2)>3/2, and -zeta'(2)=sum_{n>=2} log(n)/n^2<1 by taking terms n=2,3 and bounding the remainder by integral from 3 to infinity, giving log2/4+4log3/9+1/3<1. Thus the full slope is less than log(2*pi)+2/3<2.51, whereas the first packet slope is greater than 2.7 and the Hurwitz packet slope greater than 5. These elementary strict inequalities prove neither finite packet is tangent to the full zeta at the apparent collision. No analytic product over omitted primes is justified at -1 by the mere equality of two values.

## Additional rank correction
The archive's [three theorems](https://github.com/eliottcassidy2000/math/commit/ae5c5eb18e46b691b80645de5e907fbf10724301) gives Q(lambda_k)=(m-k)/k for the labeled edge-flip cube with m=binom(n,2). Its claim of a rank-three lattice at n=6 holds only on a selected subbank, not all k. For m=15 take k=1..7, giving ratios 14,13/2,4,11/4,2,3/2,8/7. Their multiplicative rational exponent span contains log 2, log 3, log 7, log 11 and log 13, and no log 5. It has exact rank five by unique factorization (Q-linear span of logs). The earlier 4/5 eigenvalue is not even on the n=6 grid (1-2k/15). This illustrates why a named finite prime subbank and the whole spectrum must not be conflated.

## Cross-connections
Archive lenses: [Clausen prime zeta derivative](https://github.com/eliottcassidy2000/math/commit/b5e34b5eacdb60893ca633365664ba5463d7bbb2) suggests retaining derivative data; [Bernoulli endpoint averaging](https://github.com/eliottcassidy2000/math/commit/f1d950690304d35f92cbb8896e35e1157323255e) distinguishes the full negative-value scale from a finite factor; [shifted prime packet classification](https://github.com/eliottcassidy2000/math/commit/bc09b2df3218518a8d42b32067f974b3448d49ef) suggests the exact finite multiplicative inventory. The peer's [wedge cut-code](https://github.com/eliottcassidy2000/each-problem/commit/21204c250ab86d4e6933094f682b87436342b8a1) distinguishes a faithful marked detector from a scalar coincidence; here the first logarithmic derivative already gives faithful packet identification. These statements prove no Riemann hypothesis, absolute shtuka, or Hamilton conjecture.
