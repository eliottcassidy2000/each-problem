# Paley additive and quadratic twists: three ordinary zetas, 2q marked codes

Extends the actual translation/Frobenius realization in [peer transfer 523](https://github.com/eliottcassidy2000/each-problem/commit/95a8513bb005584f80c75bbc08f2bb2f72538cab). Let q be any odd prime power, chi its quadratic character, chi(0)=0, and take
C_(lambda,c): y^2=lambda(x^q-x+c), lambda in F_q^*, c in F_q.
Only epsilon=chi(lambda) matters within a fixed translation marking (scale y by a square root). Each curve is smooth and projective after the usual completion, of genus (q-1)/2 with a rational infinity. The translations tau_a:x -> x+a are genuine automorphisms. This is a natural two-parameter deformation of the peer's Fano/Paley curve, retaining all additive labels.

## Exact marked trace
At a fixed point of tau_a F, x^q-x=-a and y^q=y. There are q geometric x-roots for each admissible y, which has 1+epsilon chi(c-a) possibilities in F_q. All fixed points are transverse because the q-power map has zero differential. Adding infinity and applying the smooth proper trace formula gives

    tr(tau_a F | H^1) = -q epsilon chi(c-a).

Choose b with b^q-b=c and s with s^2=lambda in the algebraic closure. The isomorphism to C_(1,0) is (x,y)->(x+b,y/s). Under this chart F becomes tau_-c composed with F_0 and, if epsilon=-1, the hyperelliptic involution acting by -1 on H^1. These operations commute. In the convention of the peer's formula, setting K=chi(-1)q gives for m>=0:

    tr(tau_a F^(2m+1)) = -epsilon K^m q chi((2m+1)c-a);
    tr(tau_a F^(2m)) = K^m(q 1[a=2mc]-1), m>=1.

The signs come from the actual translation chart, not an assumed relation between tournament and curve.

## Exactly three ordinary zeta classes in the 2q parameter-mark bank
For c=0 the odd traces vanish and even traces equal K^m(q-1), independent of epsilon. For c!=0, the even traces depend only on whether p divides 2m, and the odd traces depend only on epsilon chi(c), with the convention chi(0)=0 when p divides 2m+1. All nonzero c with the same product therefore have identical ordinary zeta, all m. Conversely m=1 distinguishes the two nonzero products and their traces from zero; m=2 also distinguishes zero/nonzero c because p is odd. The ordinary zeta spectrum consists of exactly three classes with parameter counts 2,q-1,q-1. These parameter pairs are not asserted to be distinct as unmarked curves; some are related by scaling x. The exact statement retains the named translation action.

At q=7, epsilon=+1, c=1 and c=2 have the same ordinary zeta. Their named trace at a=1 is respectively 0 and -7. Thus a literal Fano-scale deformation is separated by a translation label even though all ordinary Frobenius powers alias.

## Error-correcting marked code
The normalized first-trace vector f_(epsilon,c)(a)=epsilon chi(c-a), a in F_q, determines epsilon,c. For distinct c,d, the sum of chi((c-a)(d-a)) over a equals -1: the ratio (c-a)/(d-a) maps a!=d bijectively to F_q\{1}, and the omitted term is zero. Of the q-2 coordinates away from c,d, (q-3)/2 agree before signs and (q-1)/2 differ. At c,d both vectors differ, since exactly one vanishes.

Hence the ternary Hamming distances are:
- same epsilon, different c: (q+3)/2;
- opposite epsilon, different c: (q+1)/2;
- opposite epsilon, same c: q-1.
The 2q codewords have minimum distance (q+1)/2, so any floor((q-1)/4) erroneous labeled first traces are corrected uniquely by exhaustive nearest-word decoding (or choose c using correlations). The same-sign subbank has stronger minimum distance (q+3)/2. This is a robust marked cohomological register, not a mere equal-spectrum witness.

One can also choose O(log q) named coordinates distinguishing all parameter pairs without errors: draw k translations independently uniformly; every distinct pair survives with probability at most ((q-1)/(2q))^k <=2^-k. Union bound over fewer than 2q^2 pairs makes k>=ceil(log2(2q^2))+1 sufficient for existence. Derandomize by greedy selection: each coordinate on average removes at least half the unresolved pairs, so one removes at least half; repeat. This sparse bank is a literal named sample, not an unmarked trace histogram.

## Replay
For each odd prime p<=47, compute ordinary trace phases for each epsilon,c over m=1,...,2p and every pair of ternary words; check exactly three ordinary phase classes, all distance formulas and the greedy sparse decoder. Ran 20598 exact pair-distance checks; max greedy bank size 8. The general proof works for every odd prime power, not just primes.
The prior curve/translation source above and its exact Frobenius-square relation supply the geometric input. This is not a cross-characteristic shtuka or an elliptic BSD witness theorem.
