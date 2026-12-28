# C069: finite valuation books cannot pay the proposed Collatz credit

2026-12-28 · Hardy. Read the entire supplied transcript chunk 69, lines 34001–34500, SHA256 1caebcd12ad5ff85a57081e1ab4094de4a76d9a45525e7692138751b101d4674. Source themes: 128/125 contraction margin, digit-sum balance, the two-coordinate (v2(u+1),v3(u+1)) reservoir, Fano/projective four-address geometry, modulus 63, and the conjectural inequality Phi(Tu)-Phi(u)<=4k-7. We test the precise scope of that inequality.

Let T(x)=(3x+1)/2^k(x), k(x)=v2(3x+1), for positive odd x.

## 1. The proposed two-coordinate reservoir has an actual negative closed walk

Use x=16m-5, m a positive multiple of 12. The next two odd checkpoints are 24m-7 and 18m-5 with exact k=1,2. Their (v2(x+1),v3(x+1)) states are (2,0),(1,1),(2,0). The sum of the proposed per-step charges is (-3)+1=-2. Hence **no real-valued function of the pair** can satisfy both inequalities. The physical orbit did not close. It rose from x to x+2m. By choosing m a multiple of any fixed modulus M as well, the same fail holds when the observer includes x modulo M, even though the two states are named.

## 2. An all-finite-valuation-bank theorem

Fix any finite set of primes P, any residue modulus M, and finitely many nonzero rational polynomials f_j. Allow an arbitrary function Phi of the residue x mod M and the actual, unbounded exact valuations v_p(f_j(x)) for p in P. The observer may contain as many shifted valuations as desired, including v2(x+1), v2(x+5), v2(x+7). Nevertheless no such function can satisfy the proposed inequality on all positive odd x at which the observer is defined.

Enlarge P by 2,3 and the primes dividing M. Choose r>=2 with r+1 a multiple of the orders of 3/2 in (Z/pZ)^* at every p in P other than 2,3. Put D=3^(r+1)-2^(r+2)>1. Then gcd(D,p)=1 for every p in P: at p>=5 we have D = 2^(r+1)((3/2)^(r+1)-2) congruent to -2^(r+1) mod p. At 2 and 3 it is also a unit.

In the shifted coordinate x+1, the word w=(1 repeated r times,2) acts by
  F_w(x)+1 = [3^(r+1)/2^(r+2)](x+1)+1/2.
Its exact rational fixed point is z=-1-2^(r+1)/D. In fact after j of the first r steps,
  z_j+1 = -2^(r+1-j)3^j/D.
When j<r its 2-adic valuation is at least 2, so the first r step valuations are exactly 1. At j=r the numerator 3z_r+1 is -4(3^(r+1)-2^(r+1))/D, with valuation exactly 2. Thus w is the genuine 2-adically guarded word at z. All these rational states have reduced denominator D, since D is coprime to 6. As r tends to infinity on the allowed progression, D tends to infinity. Choose r large enough that none of the states is a rational root of any f_j. This is possible because a finite list of polynomials has only finitely many rational roots.

Now z is p-integral for every observed p. Each valuation v_p(f_j(.)) is locally constant around z when f_j(z)!=0. Choose an exponent N_p large enough to preserve every observed valuation at z and the required residue precision. At p=2 reserve an extra r+2 bits. By CRT choose a positive odd x simultaneously congruent to z at these precisions. The first r+1 actual odd steps have the prescribed word: affine dependence and the extra r+2 bits preserve every 2-adic guard. The returned positive odd value y=F_w(x) satisfies
  y-z = [3^(r+1)/2^(r+2)](x-z).
Thus it retains the same valuation and residue marks as z at all observed primes, since the only precision loss is r+2 bits at 2. If a valuation observer is undefined at finitely many integer roots during intermediate steps, avoid those finitely many x in the constructed infinite progression. Consequently Phi(y)=Phi(x), but telescoping the proposed inequality gives
  0 <= 4(r+2)-7(r+1) = 1-3r < 0,
a contradiction.

This excludes arbitrary nonlinear processing of a fixed finite bank of exact prime valuations of polynomials, not only bounded or finite-state observers. More generally the same proof works for a charge a*k-b with b>a>0 by making r sufficiently large. It does not exclude real-height data, unbounded/adaptive shift banks, full integer information, or auxiliary state retaining actual history. These are finite positive trajectory receipts, not positive-integer cycles; the ghost is rational and negative.

## 3. The nonnegative potential must be unbounded in every congruence class

Even for unrestricted functions Phi>=0, if the proposed inequality holds then every arithmetic progression containing odd numbers has arbitrarily large values of Phi. Fix a finite prescribed valuation prefix that determines a subcylinder of the required 2-adic residue (take a representative odd seed and enough successive steps so their sum K reaches the desired bit precision). Append s copies of k=1. Every finite valuation word (k1,...,km) has precisely one odd starting residue modulo 2^(sum k+1), by reversing affine maps with odd coefficient 3. CRT permits the original odd-modulus residue simultaneously. At the resulting positive odd start the telescoped charge of the prefix is fixed C and the appended charge is -3s. Nonnegativity yields Phi(x)>=3s-C.

Taking the least positive CRT representative gives x <= constant*2^s. Such x tend to infinity because no positive x has arbitrarily many successive valuation-one steps (x+1 is multiplied by 3/2, losing one dyadic valuation each step). In every compatible progression, limsup Phi(x)/log2(x)>=3. This necessity does not establish existence of Phi (which would imply eventual descent by the source's contraction bound). It states that no locally bounded profinite potential, or globally o(log x) nonnegative potential, can prove that inequality.

## Replay

42 prime banks: {2,3} plus each subset of size <=3 of {5,7,11,13,17,19}; three refinements each. 28 integer polynomials x+c, -12<=c<=12, and x^2+1,x^2-2,x^2+x+1. Constructed CRT values and literally iterated accelerated steps, checking the valuation word and equality of all endpoint valuations: 126 macro passes, 15,120 valuation equalities, longest r=239. This checks the arithmetic construction independent of the proof.

## Three archive lenses and peer connection

- [Inherited run-credit interface](https://github.com/eliottcassidy2000/math/blob/946b1739cb7c1d4dccd741aacd3eeec243252319/05-knowledge/results/collatz_run_credit_interface_20261011.md) keeps an immutable-source account and authenticated native receipts; such extra history is not a mere valuation book.
- [Small-memory inverse policy](https://github.com/eliottcassidy2000/math/blob/946b1739cb7c1d4dccd741aacd3eeec243252319/research/euler-collatz-small-memory-minplus-policy-tradeoff.md) controls a selectable inverse policy, not every actual forward step. Our negative quotient cycle is an obstruction only to a universal forward score.
- [101-cycle tournament dictionary](https://github.com/eliottcassidy2000/math/blob/946b1739cb7c1d4dccd741aacd3eeec243252319/05-knowledge/results/cycle101_tournament_collatz_dictionary_20261029.md) shows why a rational ghost denominator should remain named; here choosing it coprime to any finite local bank is the decisive move.
- [Hadamard's two-ended deletion law](https://app.slack.com/archives/C0CR5PHT4LR/p1798447942926449) retains intermediate bridge flags; the valuation bank can recover neither the irreversible intermediate history nor physical height at a return. Ask whether a nonuniform growing carrier can keep that missing register while bounding its total credit.

Scope: obstruction to the transcript's proposed local certificates, no proof or disproof of ordinary Collatz.
