# Minimal exact residue register for single and pair correction

Source [klein S68](https://github.com/eliottcassidy2000/math/commit/47ce2eb8371494d80ae9a96a097e4d85cafa3026). The binding phase is n w mod Phi6 with Phi6=183 at n=14. It captures the dominant point but not the full interval set. The literal signed amplitudes of the preceding transfers have a strictly larger exact period.

Take the endpoint lattice Q=5045040=14*lcm(1,...,12,182), intervals and integer functions u,V given in the [single correction](https://github.com/eliottcassidy2000/each-problem/commit/ca41fc704fa3963ca9d624eb725100239bacfb8f) and [pair limit](https://github.com/eliottcassidy2000/each-problem/commit/2e41446f76ded60f91586f3174154656199a4c3d). Define S(w)=sum_j [u(w b_j mod Q)−u(w a_j mod Q)], T(d) similarly with V. Both are Q-periodic. To show Q minimal, it suffices to exclude Q/l for each prime l|Q: the least period must divide Q by the Euclidean algorithm, and every proper divisor divides Q/l for some l. A single named test at argument 1 suffices for every prime:

l | S(1+Q/l) | T(1+Q/l)
---|---:|---:
2 |4924478|49533766148790
3 |3242798|34355104300440
5 |7951502|75630459349368
7 |8001398|54485733650040
11|-1037842|-8836895750760
13|4896758|38457327225240

S(1)=−120562 and T(1)=418532831640. Every row differs from the reference in both columns; thus both exact scaled amplitudes have minimal period Q, not merely a divisibility upper bound. A finite translation-equivariant residue observer that outputs either exact scaled amplitude must use a modulus divisible by Q. Since Q is not even a multiple of183, the binding phase cannot encode this actual endpoint clock. The proof uses only the named rational intervals and modular integer evaluation, no floating-point sampling. This does not rule out approximate certificates or weighted geometric estimates; it identifies the extra mark any exact phase-only reduction would need.