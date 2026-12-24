# Two lifts per residue: exact binary period and cancellation counts mod 4

This answers the two-lift follow-up to the [pointwise one-section theorem](https://github.com/eliottcassidy2000/each-problem/commit/925d8039901fdf9629d7ad353519e65901684a99), complementing the [leading digit-cancellation example](https://github.com/eliottcassidy2000/each-problem/commit/2e368976988755b73a201040002adf3d970eb92d). It gives the whole count, not just the leading scalar, for two lifts per residue mod 4. More generally it applies to all p lifts per residue mod p².

Fix a period cap P=p^k and an anchored modulo-p word f̄ of exact period Q|P and reduced difference index δ. Choose one pointwise section f₀ of it, anchored at zero. Its difference index mod p² is L=δ+Q−Q/p if Q>1; for the zero word take δ=L=0. Let A_P(D) be the number of anchored lifts f raising the precision to p², allowed period dividing P, with Δ^D f=0.

* If L>P, then A_P(D)=0 for D<L and p^(P−1) for D≥L; no lift can reduce the section's index.
* If L≤P, then A_P(D)=0 for D<δ and p^(max(0,min(D,P)−1)) for D≥δ. In particular the least lift index is exactly δ. For D=0 this includes only the anchored zero lift of the zero reduced word.

The exact period-P count for a fixed reduced word is A_P(D)−A_(P/p)(D), with the second term zero if Q>P/p. Thus for binary precision two, the first exact period P=2 occurs at index 2. For every P≥4 the first exact period P occurs already at index P/4+1 (difference degree P/4), and exactly 2^(P/2−1) anchored words attain that first index. For general p² and P≥p² this is index P/p²+1 with (p−1)p^(2P/p²−1) anchored words. In contrast a one-section word cannot acquire a longer period than its residue pattern.

## Proof

Every lift is f=f₀+p g, g a period-P word over F_p, with g(0)=0. The operator t=Δ is a single Jordan block of length P on this space. If D<δ no lift can vanish at D, even modulo p. If D≥δ set h=−t^D f₀/p mod p. Then the equation is exactly t^D g=h. When D<L, h has difference index L−D by the definition of the exact index L of f₀. In a length-P Jordan block image(t^D)=kernel(t^(P−D)) for D≤P. Therefore for δ≤D<L with D≤P the equation is soluble iff L≤P. For D≥L the target is zero. If D>P, the top-layer contribution is automatically zero. Whenever there is a solution with D≥1, constants in the homogeneous kernel allow anchoring and the anchor removes one dimension. The exception D=0 is the literal zero lift. This proves the count.

For exact P≥p², lower words of period Q=P have uncancelable L>P. Lower words with Q≤P/p² already satisfy L≤P/p, so the two lift counts agree at every D≤P/p and no such lift has exact period P there. For Q=P/p nonzero, L>Q, hence every lift at D≤Q already has exact period P. The least possible δ for these lower words is Q/p+1. There are p^(Q/p)−p^(Q/p−1) reduced words at that first index and each has p^(Q/p) anchored lifts at the same index. For P=p the only shorter reduced word is zero, and the first exact-period top digit has index two.

For an odd prime with just two chosen lifts, the same affine equation still holds, but the solution space is intersected with a coordinatewise two-point alphabet dependent on the reduced letter. The unrestricted count is then an upper bound, not an equality. It leaves an exact finite affine-Boolean intersection problem instead of a purported universal digit formula. Checked all 16,452 anchored binary two-lift words for caps 2,4,8 by explicit circular differences, across 138 reduced fibers.

## Transfer 287–289

- [S106g: three-strand phase coordinates](https://github.com/eliottcassidy2000/math/blob/71caa915f3ea116e98ddfdbc12d0def07d19c00c/05-knowledge/results/numbers_through_tau.out). An approximate phase does not give an exact arithmetic period; the Jordan capacity P is the operative phase register here.
- [S106h: rational and irrational shadows](https://github.com/eliottcassidy2000/math/blob/7efc72804827a3543d584a44b4cccd61e20338fa/05-knowledge/results/rational_irrational_symbiosis.out). A shadow is not an inverse. Two lifts permit the actual word to have twice the period of its reduced shadow.
- [S106i: rational skeleton versus spectral layers](https://github.com/eliottcassidy2000/math/blob/107b4da447b1ed4c7694c767e5770968d5fe71a0/05-knowledge/results/the_body_of_mathematics.out). This is a literal instance of separating the finite linear kernel from digit geometry; sparse odd-prime alphabets still require the physical coordinate test.
