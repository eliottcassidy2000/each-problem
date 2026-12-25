# Rational fugacity archaeology: literal 27/100 collision

Source [S93](https://github.com/eliottcassidy2000/math/commit/72a1b97e3d9c9694710f0dcdcfab4105da4f4454). The rational number 27/100 arose as a rounded small-order information rate, not a limiting constant. Its suggested rational independence spectrum does have a concrete realization.

## Two concrete quadratic stocks at exactly 27/100

Use the [one-feedback contact-word formula](https://github.com/eliottcassidy2000/each-problem/commit/6f507e78ff730a38b5de447966762c46d2ad021e); because all cycles share the root, its packing polynomial is 1+a z with a=(H−1)/2. Exact evaluation of the four words below gives:

* 100: a=2, order 4.
* 1000101000: a=255, order 11.
* 10: a=1, order 3.
* 1100011100: a=310, order 11.

Take ordinal sums of the first pair and the second pair (pad the latter by a singleton to equalize order 15). Their full packing polynomials are

P=1+257z+510z² and Q=1+311z+310z².

They differ by 2z(100z−27), hence P(27/100)=Q(27/100)=1075690/10000=107569/1000 exactly. At z=2 their Hamilton counts differ: 2555 versus 1863. This is a physical same-order collision of rational fugacity, not just a formal polynomial relation. The boards are not strong; no inference of strong collision at the same rational is made.

## Infinite other rational collision points

For any s>=0 the one-feedback word 1 followed by s+1 zeros has H=2^(s+1)+1 and hence stock 1+2^s z. For k>=2, take P_k=(1+z)(1+2^(k+1)z), Q_k=(1+2^k z)^2 using such fibers and singleton padding to equal order. Then P_k−Q_k=z−D_k z² where D_k=2^(2k)−2^(k+1)>0. Every t=1/D_k is a distinct positive rational collision point. This is an unconditional infinite family of physical degree-two aliases.

## What remains recoverable

For t=p/q>0 in lowest terms and polynomial P of degree d with integral coefficients, q^d P(p/q) is an integer whose residue mod each prime dividing q is α_d p^d. If ℓ|q and ℓ does not divide α_d, its reduced denominator has exact ℓ-valuation d·v_ℓ(q). Thus the maximum odd pack size can survive a rational read even when other coefficients collide. At t=1/q with q exceeding every coefficient, base-q digits of q^d P(1/q) recover the entire polynomial once d is known; no such oversized denominator hypothesis holds at 27/100.

The [matched wrap stock](https://github.com/eliottcassidy2000/each-problem/commit/c4d623bc0edd33e69e02a515a29996f2fb3196d2) similarly requires distinct evaluation registers. The rational collision is another finite information loss, not a new universal coverage proof. Also an ordinary rational generating function for max H is impossible: its coefficients would have at most polynomial times fixed exponential growth, whereas max H>=n!/2^(n−1). This is different from rationality of a normalized generating function.
