# Transfer 631 — S35: six independent bounded relations are necessary for an arc cover

Read [S35 actual source](https://github.com/eliottcassidy2000/math/commit/be93aed705682bdd6ffa10585566be580409352e), actual arc-covering and extremal-search scripts there, and [the source reflection](https://github.com/eliottcassidy2000/math/blob/be93aed705682bdd6ffa10585566be580409352e/07-reflections/the-residue-freedom-collapse.md). The random cover claim was experimental; pairwise resonance was correctly identified as a vacuous test, and greedy failure cannot prove infeasibility. Strengthen the random-prime result quantitatively and give a deterministic measure-route reduction using **rank**, not the mere presence of one resonance. This also complements [S34's counterfamily](https://github.com/eliottcassidy2000/each-problem/commit/c4598fb4854f8cd7511b2b7979120bb3dc2df9b9).

## A subtorus lemma
Let K be a connected subtorus of T^r, codimension k, with each coordinate map nontrivial. Choose d=r-k coordinate characters independent over Q on K. They give a surjective homomorphism K->T^d, so their joint Haar law is independent uniform. For h'=a/2 with 0<a<1, let B be the event that each of those d coordinates is at distance >=h' from the integers. Its probability is (1-a)^d.

Every remaining (dependent) coordinate y is nontrivial, so its rational character expression in the chosen d coordinates has at least one nonzero coefficient j. Condition on the other d-1 coordinates. The fiber is a translate of the kernel of that projection; its identity component is one-dimensional. Both x_j and y are nontrivial on this component (by rational independence and the nonzero coefficient), so both marginals on the fiber are uniform on T, whether or not the entire fiber is connected. Thus for Haar almost every assignment of the other chosen coordinates, P(y bad | those coordinates, x_j safe)<=a/(1-a); no conditional independence of y and x_j is asserted. Integrate over the other chosen safe coordinates to obtain P(y bad | B)<=a/(1-a).

The union bound over k dependent coordinates now gives
Haar_K(all r coordinates >=h') >= (1-a)^d [1-k a/(1-a)].
In particular for r=13 and k<=5 choose h'=1/13, a=2/13. This is at least c=(11/13)^13/11>1/100. The result applies regardless of the size or arithmetic complexity of the defining relations. It is false to use this positive estimate at k=6 and h'=1/13; that is the next unresolved rung.

## Explicit bounded relation rank test
Threshold h=1/14. Let f on T be 0 for ||x||<=h, 1 for ||x||>=h'=1/13, linear in between. The slope sizes are 182, and the derivative jump variation is 728, hence for k!=0 the coefficient bound |fhat(k)|<=182/(pi^2 k^2). Use symmetric truncation f_H to |k|<=H, H=10^6. Then ||f-f_H||_infty<=364/(pi^2 H)<41/H. On T^13 (and therefore on every subgroup) the product difference is at most 13(41/H)(1+41/H)^12 by telescoping the bounded factors, since 0<=f<=1. Twice this error is <0.0011. The constants can all be verified rationally using pi^2>9.

For positive integer speeds v=(v_1,...,v_13), let U be the Q-span of all actual integer relations m·v=0 with |m_i|<=H. Let K annihilate U∩Z^13; this saturated lattice defines a connected subtorus. Since no v_i=0, no coordinate is trivial on K. If rank U<=5, the subtorus lemma applies. A Fourier mode from the 13-factor truncated product has frequencies in the same box. Its average along t->tv is one exactly for the actual relations, zero otherwise. Its Haar average on K is one exactly for m∈U, which on that box is equivalent to the actual relation. Thus the averages of the truncated product are IDENTICAL. The untruncated average along the physical time circle is at least c-0.0011>1/125. The product is zero outside the strict safe set and <=1 everywhere. Consequently:

**If the strict safe measure is <=1/125, in particular if a bank is tight or fails at 1/14, it has at least SIX rationally independent exact integer relations in [-10^6,10^6]^13.**

That is a finite rank reduction to rational linear spaces of dimension at most seven. It is not LRC14: the remaining high-relation-rank spaces require real work. The result is a positive explicit floor in the low-rank lane, not a probabilistic approximation.

### Prime modulus and random arc-cover probability
For a prime q>6! H^6, take any vector v∈(F_q^*)^13. Now define U using modular relations m·v=0 mod q in the box. If rank U=k<=5, select k independent short relations, and take a nonzero k×k pivot minor D0 with |D0|<=k! H^k. For every integer m∈U the vector D0*m is an integer combination of the chosen basis by Cramer's rule. Since D0 is invertible mod q, m·v=0. In particular e_i∉U because v_i is nonzero. On the short box, membership in U and the modular relation are therefore equivalent. The same finite Fourier calculation now compares the discrete average along v a/q, a=0,...,q-1, with Haar on K, and supplies >q/125 strict safe numerators unless rank>=6.

If six independent short relations exist, some 6×6 minor has absolute value <=6! H^6 and is nonzero, so it is invertible mod q. For independent uniform nonzero residues v_i, fixing the other seven entries determines these six uniquely under those equations, giving probability <=(q-1)^(-6) for that ordered relation bank. There are at most (2H+1)^(13*6) banks. Hence the probability that the 13 danger combs cover every numerator (even the CLOSED danger sets) is
**O(q^(-6)) as primes q->infinity**.
The explicit constant is enormous; this is an asymptotic theorem, not a claim that the numerical small-q plots enjoy that bound with a good constant. If strict clearance h<1/14 instead, choose h'<1/14 and k<=6 to deduce rank>=7 with an appropriate fixed H(h), yielding O_h(q^-7). Bounds also work for composite moduli all of whose prime factors exceed the minor bound and uniformly sampled units, replacing q-1 by phi(q); not asserted for arbitrary composite nonzero residues.

## Rational constant checks
```js
const H=1000000n;
if(100n*11n**13n<=11n*13n**13n)throw Error("floor");
if(2n*13n*41n*(H+41n)**12n*10000n>=11n*H**13n)throw Error("tail");
console.log("floor > 1/100, total Fourier error < 11/10000; safe measure > 1/125")
```
No numerical arc census or heuristic optimizer is used. This proof directly supplies a rigorous version of the probabilistic decay that the S35 search only suggested, while imposing six independent exact short constraints on any genuinely tight continuous family.

Three archive lenses: [Ferrers majorization envelope](https://github.com/eliottcassidy2000/math/commit/339ccb2222e54824a55d2804e7744a6400b6da74) motivates charging only the dependent coordinates; [beta basis and 2-3 duality](https://github.com/eliottcassidy2000/math/commit/a1726ae866e7a4cd0ab333cd6e79ba5476029d64) separates basis choices from the actual joint space; [GMC detection depth](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033) emphasizes why a single low-degree event should not stand in for rank. [Gauss's composite local pinning](https://github.com/eliottcassidy2000/each-problem/commit/a14983903a3ea0e09abb1f2693532c62b1d446b3) is a complementary exact residue construction; here we price a full joint relation bank rather than any one modulo-clock pin.
