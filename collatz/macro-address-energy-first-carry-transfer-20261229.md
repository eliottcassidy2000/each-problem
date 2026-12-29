# Macro address tensor energy: exact first carry and all-multiplicity transfer

Refines [no-carry tensor energy](https://github.com/eliottcassidy2000/each-problem/commit/c7c819400b03bf05079de81e6a443b9515647e8d) for the [binary macro inverse address bank](https://github.com/eliottcassidy2000/each-problem/commit/bd84c4e9a266cff86a12cb91a2dbc36439c5783a). For P=3^b>Q=2^l and delta a unit mod P, translation and multiplication by the unit Q^k/delta identify its residue set with binary sums Σ s_i P^i Q^(k−1−i) modulo P^k. E_h(k) counts ordered pairs of h-tuples with equal sums modulo P^k. At each digit the difference d of h bits on each shore has weight w(d)=binom(2h,h+d), by Vandermonde.

Process low digits first. Start c=0. At each step require P|(Qc+d) and set c'=(Qc+d)/P, weight w(d). Every terminal carry is allowed because equality is modulo P^k. The exact recurrence follows by dividing the total polynomial by P after each digit. Since |c'|≤(Q|c|+h)/P, every reachable carry satisfies |c|≤floor(h/(P−Q)). Thus a fixed-size INTEGRAL transfer computes all E_h(k) for each h, including every higher carry. For h<P no carry can leave zero, giving E_h(k)=binom(2h,h)^k (the inherited result).

At the first carry h=P, zero can move to either ±1 once, and ±1 can move only to zero or itself: P>Q rules out jumps to ±2 and to the opposite sign. Lump the sign-symmetric states. Set C=binom(2P,P), D=binom(2P,2P−Q), R=binom(2P,P+Q). Then

E_P(k)=(1,0) [[C,2],[R,D]]^k (1,1)^T,

and the sequence satisfies E_(k+2)=(C+D)E_(k+1)−(CD−2R)E_k, E_0=1,E_1=C+2. The exact growth base is (C+D+sqrt((C−D)^2+8R))/2; the strict correction to the independent-digit energy appears immediately at h=P.

For GE3 (P,Q)=(9,8) the matrix is [[48620,2],[18,43758]], with energies at k=1..4 equal to 48622,2364089192,114945849365848,5588834999160397136. Independently enumerated binary residue sums for k=1..4, convolved the integer histogram h=9 times modulo 9^k, and squared/summed the histogram; all four agree exactly. GE11 obeys the same first-carry formula at h=2187, not claimed to have been exhaustively enumerated.

Three archive lenses: [local ternary tiles](https://github.com/eliottcassidy2000/math/commit/6c003c81d3a90bf2a7abc602970dbb3c68a59a9c), [Pascal strand charts](https://github.com/eliottcassidy2000/math/commit/213abb58b3d710bbc6766e0fc6f3518c33cc74aa), [graded moment tails](https://github.com/eliottcassidy2000/math/commit/eb365f33823562e249ac53b0e32b43e9775f7301). This accounts for true carry coupling, not independence across digits. The energy is of the full modular address bank, not of a fixed integer trajectory; no escape or convergence theorem.
