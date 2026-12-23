# Counting the dyadic totient repair fibers

Source: [math Session 218](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session218_smith_repunit_totient_20261107/README.md), which identifies the unique odd-prime supplier of q in φ(n)=2^a q. Here is the exact generating function and the first-fiber jump.

Fix an odd prime q. Write F_i=2^(2^i)+1, and let P(z)=∏_{i:F_i prime}(1+z^(2^i)); formal products are coefficientwise finite. If q is itself the Fermat prime F_e, let P_q=P/(1+z^(2^e)); otherwise set P_q=P. For a≥0 let c_a(q)=#{n≥1:φ(n)=2^a q}. Then

    Σ_{a≥0} c_a(q) z^a
    = (2+z+z²+...) [
          P(z) Σ_{j≥1: 2^j q+1 prime} z^j
          + 1[q=F_e] z^(2^e) P_q(z)
      ].

Proof: exactly one supplier supplies the odd factor q. It is either the first power of the prime 2^j q+1 (whose phi is 2^j q), or q² if q−1 is a power of two. Every other odd prime is a distinct Fermat prime used to exponent one. Remove q itself from these choices in the q² case. Every selected Fermat prime consumes its distinct binary weight 2^i. Remaining dyadic budget zero corresponds to two powers of two (1 and 2), and every strictly positive remaining budget to one. Different supplier/subset/power choices have different prime factorizations, so there is no overcount.

Let j₀ be the first supplier budget, when one exists. Allow both suppliers at a common j, and let m₀ count their multiplicity. At first repair exactly 2m₀ preimages appear; all other options consume more budget. At the next rung, if q≠3, each original supplier contributes three: one from unused budget one and two from adding the Fermat prime 3. Any new supplier contributes two more. For q=3 the q² supplier cannot add 3, so it contributes only one on the next rung.

For non-Fermat q and a≤32 the sum simplifies to
    c_a(q)=Σ_{1≤j≤a: 2^j q+1 prime} (a−j+2).
Indeed every residual budget 0,…,31 is a subset sum of the five known prime weights 1,2,4,8,16, uniquely. At each supplier j there is one preimage for every smaller consumed budget and two at exact budget. This statement needs no assumption about the existence of further Fermat primes. The generating function determines fiber multiplicity from the supplier indicators; it neither guarantees new suppliers nor settles Carmichael's conjecture.
