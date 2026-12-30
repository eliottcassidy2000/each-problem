# Effective critical-density seven-extra tail by six frequency differences

This gives a polynomial-cutoff alternative to the prior critical-density pair-relation approach. The setting is the [seven-fixed/six-extra all-height sector](https://github.com/eliottcassidy2000/each-problem/commit/4f132e0c31dd5034a391b36f9fcb68ca60f948b2), now with one more unknown speed in the high-height branch. There is no unrestricted Lonely Runner assertion.

**Theorem.** Let I be any real interval of length 0<ℓ≤1/2. For seven distinct positive integer speeds v₁,...,v₇, put v=min v_j. If

    v ≥ 226 / ℓ^7,

then some positive-length open subinterval of I has ||v_j t||>1/14 simultaneously for every j. In particular, given any six fixed speeds with a positive-length safe interval at threshold1/14, the branch with seven additional speeds each at least 226/ℓ^7 is paid, without a ratio or gcd restriction. This does not certify the remaining finite ordered-prefix bank.

## 1. The excess of an alleged cover

Let b(t)=1_{||t||<1/14}, with mean1/7 and nonzero Fourier coefficients c_h=sin(πh/7)/(πh) for h≠0. If there were no strict-safe positive-length subinterval in I, the union of the seven open bad sets would cover I up to finitely many equality points. So E(t)=Σ_j b(v_j t)−1≥0 a.e. on I.

The centered primitive of b(v_j t) has oscillation6/(49v_j), by integrating once around a period of the bad indicator with its mean removed. Hence

    ∫_I |E(t)|dt=∫_I E(t)dt ≤ Σ_j 6/(49v_j) ≤ 6/(7v).

As in the prior tail proof, this is an excess estimate on the actual interval, independent of phase arithmetic.

## 2. Isolate the first harmonic by finite differences

Order v=v₁<v₂<...<v₇ and put d_j=v_j−v≥j−1 for j≥2. Demodulate F(t)=e(−vt)E(t), e(t)=exp(2πit). For the six nonzero first-harmonic frequencies d_j, define

    h_j=min(1/(2d_j),ℓ/7),
    D=2^(−6)∏_(j=2)^7 (T_(h_j)−e(d_j h_j)I),

where T_h F(t)=F(t+h). The absolute coefficients of this finite translate operator sum to at most1, all shifts lie in [0,6ℓ/7], and its multiplier on e(ξt) has modulus at most1 for any real ξ. It annihilates every e(d_jt). The constant multiplier D(0) has modulus

    ∏_(j=2)^7 |1−e(d_jh_j)|/2
      = ∏ sin(π d_j h_j)
      ≥ ∏ min(1,2ℓ d_j/7)
      ≥ 720 (2ℓ/7)^6.

The first inequality uses sin(πx)≥2x on 0≤x≤1/2; the last uses d_j≥j−1 and 2ℓ·6/7≤6/7.

Let φ be the amplitude-one tent function on the first subinterval of I of length ℓ/7, zero outside it. It has integral ℓ/14. All shifts in D preserve the inclusion of this support in I. If the alleged cover exists, then

    |∫ φ(t) D F(t)dt| ≤ 6/(7v),

by the preceding excess bound, triangle inequality and the coefficient norm≤1.

The constant of F comes solely from the first harmonic of b(vt), with c₁=sin(π/7)/π≥19/140. Indeed sin x≥x−x³/6 and π²<10 give sin(π/7)/(π/7)>19/20. The six other first harmonics vanish after D. Thus the surviving constant term has exact lower magnitude

    (19/140)(ℓ/14) 720(2ℓ/7)^6
       = c ℓ^7,       c=875520/230592040.

There is no remaining zeroth harmonic of E, since seven times1/7−1=0.

## 3. Bound all higher and negative harmonics

The tent satisfies |φhat(ξ)|≤14/(π²ℓ ξ²)≤14/(9ℓ ξ²) for nonzero ξ, by integrating by parts twice (total variation of its derivative is 56/ℓ). For each speed v_j and integer h≥2,

    |h v_j−v|≥(h−1)v,

and for h≤−1 the magnitude is at least |h|v. With |c_h|≤1/(π|h|), and the multiplier bound on D, the absolute sum of all these harmonic contributions is at most

    7·14/(9ℓ v²) · (Σ_(h≥2)1/(π h(h−1)^2)
                            + Σ_(h≥1)1/(π h^3))
       < 10/(ℓ v²).

For the positive sum use 1/[h(h−1)^2]≤1/[h(h−1)] and telescoping; for the negative use the integral test, giving combined sum≤1/3+1/2=5/6. The integrated Fourier expansion is justified, for example, by Fejér approximations converging in L1 on bounded intervals and the absolutely summable integrated harmonic estimates. The number of translates is finite, so this remains true after D.

Consequently a cover would imply

    c ℓ^7 ≤ 6/(7v)+10/(ℓ v²).

But v≥226 ℓ^(−7), and ℓ≤1/2, so

    6/(7v)+10/(ℓ v²)
       ≤ ℓ^7 [6/(7·226)+10/(64·226²)]
       < c ℓ^7.

The final comparison is purely rational:

```js
const p=875520n,q=230592040n,B=226n;
if(!(p*7n*64n*B*B > q*(6n*64n*B+70n)))
  throw Error("critical tail");
```

This contradiction gives positive measure where all seven distances are strictly above threshold; continuity and the finite endpoint set give a positive-length open subinterval.

## Scope and computational use

The cutoff grows as ℓ^(−7), using only the width of the known fixed-spine safe interval and not the pair ratios, phase chambers, or number of high-level windings. It is explicit but may still be large for very small intervals. To complete a six-fixed/seven-extra sector, the finite first-extra branch below this cutoff must still be addressed; after one extra is fixed, the earlier six-extra positive-margin tail applies recursively if a positive interval remains. This is not a claim that the resulting finite search is presently practical or has been completed.

The structural step is a seven-frequency version of the archive's marked endpoint cancellation: each difference annihilates one actual first-harmonic port, while the lowest first harmonic is protected by the nonzero product. Unlike a scalar pair overlap bound, this proof retains the signed frequency labels and their exact eliminations.
