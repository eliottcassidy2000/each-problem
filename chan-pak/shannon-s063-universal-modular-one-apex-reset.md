# S63: every admissible Hamilton residue at every sufficiently large order, using one feedback apex

Source [S63](https://github.com/eliottcassidy2000/math/commit/5a56516faeecab854bd09a72119b279c77ba1a10) reports absence of modular obstructions through 72. Here is a constructive all-modulus result within a strongly connected one-apex family. This does not establish all exact odd values. The old 7 and 21 exceptions are already known (see [Busch, minimum strong-tournament paths](https://www.combinatorics.org/ojs/index.php/eljc/article/view/v13i1n3) and [Chan–Pak conjecture](https://www.math.ucla.edu/~pak/papers/DominoPermanent16.pdf#page=17)); we do not present them as new results.

## One-apex exact clock

Take a transitive shore in increasing order and add an apex. Encode an outarc from apex to shore by 1, inarc by 0. Let S be the binary value of the processed prefix, p its last bit (0 for empty), and H the Hamilton count of the processed tournament including apex. Direct path insertion or odd-cycle packing gives the integer recurrence
```
S'=2S+b, p'=b,
H'=H                      if b=1,
H'=H+S+p                  if b=0,
(S,p,H)=(0,0,1) initially.
```
Indeed every directed cycle uses the apex, so disjoint odd-cycle pairs are impossible and H=1+2 times the odd-cycle count. A new zero at j forms an odd cycle with every earlier one at i and an even-size choice of intermediate vertices: there is one choice at distance 1 and 2^(j−i−2) choices at distances≥2. Doubling gives exactly S+p. The result also follows by partitioning Hamilton paths at their apex position. In particular H is odd.

## A reset word works at every modulus

Let modulus M=2^a b, b odd. Put t=ord_b(2) when b>1, t=1 when b=1. Select positive k a multiple of t with k≥a and r≥max(1,a). Set the repeated word W=1^k0^r. From S=p=0 mod M, after ones S=2^k−1, p=1; after zeros S=2^r(2^k−1)≡0 mod M and p=0. Thus W resets the complete carry state mod M, and its increment to H is

J=2^k+(2^k−1)(2^r−2)=2^(k+r)−2^k−2^r+2.

Modulo b, J≡1 because 2^k≡1. When a≥1, J≡2 mod2^a by k,r≥a. Thus gcd(J,M)=gcd(2,M). Repeating W exactly j=1,...,M/gcd(2,M) times cycles through *every* admissible residue of H mod M (all residues for odd M, all odd ones for even M). The first bit is 1 and last bit 0, so apex→first shore→...→last shore→apex is a spanning directed cycle: all boards are strongly connected. Removing apex leaves a transitive shore.

There is a stronger uniform size statement. At the end of any repeated word S=p=0 mod M. Appending arbitrarily many zero bits leaves H unchanged modulo M (while preserving the first1,last0 Hamilton cycle). Therefore for EVERY order
N≥1+(M/gcd(2,M))(k+r),
every admissible residue is realized among strongly connected order-N tournaments with one marked transitive-deletion apex. With k=t max(1,ceil(a/t)), r=max(1,a), this is an explicit O(M²+M log M) size bound. The parity obstruction is literally the only congruence obstruction, already inside this restricted physical construction.

In particular take M=2m: since H=1+2 a1 for the one-apex pack polynomial, every residue of a1 modulo m occurs in this family, hence I(omega)=1+a1 omega attains the whole indicated affine line of Eisenstein residues. This is not an assertion that every Eisenstein integer or norm occurs. S63's topology at I(-1) is the conflict-complex alternating read, not automatically GLMY Euler characteristic.

## Replay

For M=2,...,400 run the specified finite clock mod M, iterating j=1,...,M/gcd(2,M). All 60,099 block returns reset S=p=0 and their H residues are exactly the predicted admissible class set. This is arithmetic verification independent of the proof of gcd(J,M).

Archive lenses: [hierarchical observer clocks](https://github.com/eliottcassidy2000/math/commit/1d62da1b7ab4d1355c263879d5a31ee4a9da69ee) keep the actual carry state; [reciprocal denominator loss](https://github.com/eliottcassidy2000/math/commit/720337a4968beb54afb71e4460cb1544f1a741db) illustrates why the moduli are separated before a joint reset; [consecutive-cell induction](https://github.com/eliottcassidy2000/math/commit/34bc65f57aa11a277db497cb75780571a415e017) emphasizes returning the physical state rather than just changing a scalar. The prior [matched-pair positivity](https://github.com/eliottcassidy2000/each-problem/commit/6d538e8a60081e967367704ecfb62c10bac38ad2) is a different positive family. No unconditional integer-coverage conclusion follows since the reset loop makes only the MODULAR stride 1 or 2, not the actual H stride.