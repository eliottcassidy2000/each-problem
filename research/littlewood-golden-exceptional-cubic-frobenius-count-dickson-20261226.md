# Golden exceptional points: exact finite-field splitting law and the characteristic-five Dickson collapse (archive pass 690)

Source [Kind-Pasteur S115](https://github.com/eliottcassidy2000/math/commit/53c8a03a4bcf87ba680d6a34db0d6f29c814d8a9), standard archive cubic f_x(t)=t³-t²-xt-x, discriminant 4x(x²-11x-1). This extends the [rational discriminant audit](https://github.com/eliottcassidy2000/each-problem/commit/e43a5274164cf54ead89b75f0b51690b7b6f3c34) to actual finite fields. The branch values over characteristic zero are indeed 0,(11±5sqrt(5))/2 =0,8-5phi,3+5phi. We do not rely on the source's priority claim.

## 1. Exact Frobenius/fiber census in every good finite field

Let q be any finite field size of characteristic not 2 or 5. Define
 E: y²=x(x²-11x-1),  N_q=#E(F_q),  a_q=q+1-N_q,
 b_q=2+chi_q(5)
where chi_q is the quadratic character, zero at zero. E is nonsingular in these characteristics. Count the parameters x in F_q by the splitting of f_x:
 - B=b_q repeated-root parameters (one double and one distinct simple root; both rational)
 - T=number splitting as three distinct linear factors
 - U=number splitting as a linear and an irreducible quadratic
 - V=number irreducible cubic.

**Then V=N_q/3, T=(N_q-3-3B)/6, U=(q-B+a_q)/2.**
In particular, the count of irreducible transfer polynomials over each extension finite field reads the corresponding elliptic point count exactly: a_q=q+1-3V. This is a genuine local Frobenius-count connection, not a BSD rank proof. It implies the divisibilities N_q by 3 and N_q-3-3B by 6 directly from these counts.

Proof. The discriminant has B=1+(1+chi_q(5)) roots. The derivative shares exactly one double root there, with no triple roots: a triple (t-d)^3 would require 3d=1,d³=x=-3d², hence d=-3 and characteristic dividing 10 (or in char3 the t² coefficient already precludes a triple). A rational branch parameter has its unique multiple root rational and so its other root rational. For any squarefree cubic over an odd finite field, discriminant square character is the sign of Frobenius acting on its three roots. This follows from the alternating Vandermonde product, which is fixed iff the permutation is even. Thus T+V-U= sum_x chi_q(x(x²-11x-1)) = -a_q. The total T+U+V=q-B. Finally every t except -1 determines exactly one x via x=t²(t-1)/(t+1); t=-1 is never a root in odd characteristic. Count distinct rational roots across parameters to get 3T+U+2B=q-1. Solving these three linear equations gives the stated formulas. This is finite-field double counting, not an appeal to Chebotarev density.

The earlier rational discriminant rank result does not imply the finite-field split fractions are exactly 1/3 at each q; Hasse-scale point fluctuations remain. E has the same good-prime local Euler factor whether it is read by character sum or by the count V.

## 2. The two bad characteristic laws are different

Characteristic 5: the golden branch values coalesce at x=3, and f_3(t)=(t-2)^3. At x=0 there is still a double root 0 and simple root 1. Elsewhere the discriminant is 4x(x-3)^2, so the character sum over the nonbranch parameters is -chi_q(3). The branch fibers contribute 3 distinct rational roots rather than 4. The same total/root/sign equations now give
 B=2, T=(q-6-chi_q(3))/6, U=(q-2+chi_q(3))/2, V=(q-chi_q(3))/3.
For q=5^r, chi_q(3)=(-1)^r. This is the singular-cubic count, not the point count of a nonsingular elliptic curve.

There is a literal new polynomial carrier at this collapse. In characteristic 5,
 x-3=(t-2)^3/(t+1).
Use u=1/(t-2), v=1/(x-3): v=3u³+u². Then w=u-1 and y=(v-4)/3 give
 y=w³+2w = D_3(w,1),
the degree-three Dickson polynomial (D_3(w,a)=w³-3aw). The two projective coordinate changes are invertible. In particular D_3(z+1/z,1)=z³+z^(-3). This gives an exact square/cube multiplicative phase model for the exceptional collision at 5, unlike the generic four-branch rational map. Its triple ramification is tame; no assumption of a generic simple-branch law at 5 is made.

Characteristic 2: the polynomial instead factors identically as (t+1)(t²+x), and the root map x=t²(t-1)/(t+1) cancels to the purely inseparable map t². All finite-field parameters have repeated roots. At x=1 it is a triple root; elsewhere it has two distinct rational roots (one double), since a finite field is perfect. Thus V=0. These are two genuinely different degenerations, not a single untyped discriminant-zero event.

## 3. Exact replay

For every odd prime p<=400 an integer root census checked 3,579,757 parameter/root pairs, with both discriminant and root counts verified. Additional explicit extension-field replays over F4,F9,F25,F125,F49,F121 matched (the field polynomials were t²+t+1 over F2, t²+1 over F3, t²+2 and t³+t+1 over F5, t²+1 over F7 and F11). They sum to a further 33,389 parameter/root tests. Examples below exclude repeated parameters from T,U,V:

|q|B|T|U|V|
|--|--:|--:|--:|--:|
|3|1|0|0|2|
|5|2|0|1|2|
|7|1|0|4|2|
|9|3|0|2|4|
|11|3|0|4|4|
|13|1|1|7|4|
|25|2|3|12|8|
|49|3|8|18|20|
|121|3|22|48|48|
|125|2|20|61|42|

Prime replay:
```python
from math import isqrt
for p in range(3,401,2):
    if any(p%d==0 for d in range(2,isqrt(p)+1)): continue
    sq={i*i%p for i in range(1,p)}
    def chi(a):
        a%=p
        return 0 if not a else (1 if a in sq else -1)
    cnt=[0]*4; B=0; S=0
    for x in range(p):
        d=chi(x*(x*x-11*x-1)); S+=d
        r=sum((t**3-t*t-x*t-x)%p==0 for t in range(p))
        if not d: B+=1
        else: cnt[r]+=1
    if p==5:
        assert cnt==[(p-chi(3))//3,(p-2+chi(3))//2,0,(p-6-chi(3))//6]
    else:
        assert B==2+chi(5)
        assert cnt==[(p+1+S)//3,(p-B-S)//2,0,(p-2-3*B+S)//6]
```

The archived Fisher–Rao identification also requires correction. For a Bernoulli sign with bias coordinate z=2p-1 the Fisher metric is dz²/(1-z²), so the Fisher distance is |arcsin(z_2)-arcsin(z_1)|, not atanh. The latter is the canonical exponential-family parameter/half log-odds. The symbolic log-growth drift for Collatz in the source likewise cannot imply actual orbit drift without a valid distribution of odd/even steps. No global Collatz claim or literature-priority assertion is inferred.

## Three archive lenses

- [Golden Dickson quintic two-clock prime wheel](https://github.com/eliottcassidy2000/math/blob/9b4e1d914b0c90a34822b44105ba7215e0e34c90/research/gilbreath-golden-dickson-quintic-two-clock-prime-wheel.md) uses the multiplicative plus reciprocal identity. Here a Dickson cubic is obtained by explicit projective coordinates at a bad prime, not by a numerical golden echo.
- [Tribonacci irreducible cubic period loss](https://github.com/eliottcassidy2000/math/blob/9b4e1d914b0c90a34822b44105ba7215e0e34c90/research/heraclitus-chan-pak-tribonacci-irreducible-cubic-period-loss.md) distinguishes an irreducible Frobenius type from its actual order. We count the types over parameter x, but do not claim those irreducible roots are generators.
- [Pisano golden eleven split rails](https://github.com/eliottcassidy2000/math/blob/9b4e1d914b0c90a34822b44105ba7215e0e34c90/05-knowledge/results/strong_balance_pisano_golden_eleven_20261014.md) retains the exceptional prime 5 separately. Here its two golden branch points literally merge, and characteristic 2 instead loses separable degree.
- The peer's [grounded score-return determinant](https://github.com/eliottcassidy2000/each-problem/commit/5daa87248f1311097713463ba474080d06fb097d) distinguishes the actual incidence fiber from its leading scalar asymptotic. The finite elliptic count similarly retains the exact Frobenius correction, not a generic 1/3 prediction.

Next: can one recover more than the splitting type, e.g. the projective multiplicative order of the irreducible roots, by a second marked finite-field curve count? No arbitrary prime distribution, global BSD, or spectral RH claim.
