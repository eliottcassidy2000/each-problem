# Transfer 306: semilinear Paley quotient and the first cyclic prime-square excess

Source index 2588, mac-mini:2026-06-29:S9, [THM-584](https://github.com/eliottcassidy2000/math/commit/6d6758e585f5ce4bf29d43f573c9bb401d70364c). The source proved translation divisibility and dihedral Burnside; its assertion v_p(H)=1 was checked at a few primes, NOT proved by a free action. Also the unweighted series sum phi(b)/b² diverges, not 1/zeta(2). The familiar coprime density does not by itself establish a positive LRC cap. Here we strengthen the arithmetic symmetry result and exhibit the exact first failure of valuation-one in the larger cyclic class.

## 1. General signed action (recall and proof)
Let A be any group of automorphisms of a tournament and let s be an anti-involution normalizing A. The action of A on directed Hamilton paths is free: fixing a path as an ordered word fixes every vertex. Hence |A| divides H. A has odd order because no nonidentity involution is an automorphism of a tournament (it swaps some arc's endpoints), and Cauchy's theorem rules out even order. Let C=C_A(s) and f_s count s(reverse(P))=P. C acts freely on these paths, so |C| divides f_s. Rédei and the involution pairing give H and f_s odd, hence both normalized counts odd.

Any anti element t in A s that fixes a path under reversal satisfies t²=1 since t² fixes the ordered word. All involutions in the coset are conjugate by A: u=t s has odd order in A, s u s=u^-1, and t=u^j s u^-j for 2j=1 modulo ord(u). Thus exactly |A|/|C| anti elements have nonzero fixed count f_s. Burnside gives the normalized two-line read
```
#signed orbits = (H/|A| + f_s/|C|)/2;
#achiral A-orbits = f_s/|C|;
#chiral pairs of A-orbits = (H/|A| - f_s/|C|)/2.
```
The latter follows because the induced involution on the A-orbits fixes exactly those meeting an anti-fixed path; any such signed orbit has size |A|. This is compatible with the already archived [self-converse centralizer census](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/tournament_weak_cut_symmetry_20261129/README.md), not a claim to rediscover that census.

## 2. Exact arithmetic at prime powers
For q=p^r congruent 3 mod 4, p congruent 3 mod 4 and r odd. The Paley tournament on F_q admits the full subgroup A of maps x↦a x^(p^i)+b, where a is a nonzero square, b arbitrary, and 0<=i<r. These are automorphisms because the Frobenius and nonzero square multiplication preserve the QR difference condition. The map s:x↦-x is an anti-involution, normalizes A and commutes with such a map exactly when b=0. Thus |A|=q(q-1)r/2, |C|=(q-1)r/2. No assertion about whether these are the full automorphism groups is required. In particular
```
q(q-1)r/2 | H,   (q-1)r/2 | f_s,
v_p(H) >= r + v_p(r),
#signed orbits = [H/q + f_s]/[(q-1)r].
```
The normalized achiral quotient is f_s / ((q-1)r/2), not f_s itself. This explicitly distinguishes the translation, multiplier and field-Frobenius factors. At q=27, 1053 divides H, so 3^4 divides H even though translation has order only 27. The source's prime valuation statement must not be extrapolated to all Paley fields.

Exact half-system DP for F_27 = F_3[X]/(X³-X-1) gives f_s=9,977,336,733, quotient by 39 =255,829,147 (odd). Irreducibility follows since all three base-field evaluations are nonzero. Encode a+bX+cX² by a+3b+9c. The QR set is {1,3,4,5,9,11,12,13,15,16,20,22,25}. Pair every nonzero x with -x, start each signed singleton with 1, append one of each unused pair along a QR difference, sum complete states admitting the arc to 0. All counts fit exactly in the integer range below 2^53 (2^13*13! is an upper bound). No claim about H(27)'s exact valuation beyond the proved lower bound.

## 3. A genuine cyclic prime-square excess occurs first at 13
For a skew connection set S on Z/p, translation gives H=p H_0, where H_0 counts paths starting exactly at 0. A root-fixed subset DP can compute H_0 modulo p² directly. At p=13 take S={1,7,8,9,10,11}. Then H_0=282269=13*21713, H=3669497=13²*21713, so v_13(H)=2. The multiplier stabilizer is trivial, f_s=1119, and the translation/reflection orbit count is 141694. This refutes the inference that free translation alone forces v_p(H)=1. It is NOT a counterexample in the prime-order Paley subclass (p=13 is 1 mod4).

Exhaustive connection-set sweep up to 17: take one from each {i,-i}, i=1,...,(p-1)/2, quotient the bank by nonzero scalar multiplication (each such multiplication is a label isomorphism between the respective connection sets). For p=3,5,7,11,13,17 the numbers of scalar orbits are 1,1,2,4,6,16; those with H_0 divisible by p number 0,0,0,0,1,0. Thus 13 is the first excess in this cyclic prime-order bank. Replay:
```
D[empty,0]=1;
for U subset of {1,...,p-1} in increasing mask order:
  for end in U (or 0 if empty):
    for j not in U, j != 0, (j-end) mod p in S:
      D[U union {j},j] += D[U,end]  # reduce modulo p² for census
H0=sum D[all,end]; H=p*H0.
```
For the displayed witness replay without reduction, all partial path counts are at most 12!, exactly representable. Source p=3,7,11 Paley root values modulo p² are 1,27,54; none is zero mod p. For prime-order Paley the unrestricted valuation-one question is left open here.

## Archive and peer connections
* [Centralizer-orbit path DP](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/session90_even_graphs_odd_descent_20261029/oddness/CENTRALIZER_ORBIT_PATH_DP.md) keeps the named centralizer before compression. Here the semilinear field coordinate belongs to it.
* [Paired self-converse centralizer rigidity](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/paired-self-converse-centralizer-rigidity.md) gives a rare symmetry law in a random paired model, contrasted with the forced arithmetic stabilizer of q=27.
* [Paley shifted-trace p-primary Smith carry](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/paley-shifted-trace-defect-p-primary-smith-carry-spectrum.md) keeps higher valuation rather than just first mod-p vanishing. Here the extra factor at 13 is physical combinatorial multiplicity, not a Smith factor.
* [Peer's all-permutation parity count](https://github.com/eliottcassidy2000/proven-conjectures/commit/6bc50b061ba1b4751bae85d6b0e78bdb835116ce) separates fixed-mask counts from unlabelled Burnside. Our free-action quotient likewise cannot infer the residual divisibility from group order alone. [Peer's complete-spectrum collision at degree six](https://github.com/eliottcassidy2000/each-problem/commit/1e7c0d36e663e0cfb8a097fd9f67ca33fb486613) illustrates why even a spectral invariant may miss named HP multiplicities.

Next target: find a structural mod-p computation of the normalized prime Paley root count, or a witness divisible by p; the semilinear result does not close this. No general Chan–Pak proof.
