# General critical-density local tail: all r and optimized sine product

This strengthens the [seven-extra six-difference theorem](https://github.com/eliottcassidy2000/each-problem/commit/dcd7419c94936ce43ecbe8c426ba6ba63ab638c9) from a cutoff 226/ℓ^7 to 34/ℓ^7, and to 29/ℓ^7 using unequal shifts. The argument generalizes to every r≥2 at threshold θ=1/(2r). No supercritical or unrestricted Lonely Runner conclusion is claimed.

**Theorem.** Let I be a real interval with length 0<ℓ≤1/2, and let r≥2 distinct positive integer speeds have minimum v. Set

    C_r=(3r²−5)√r/(6r⁴).

Choose any positive integer B such that the exact inequality

    C_r > (r−1)/(rB)+5r²/(27·2^(r−1)B²)

holds. Then v≥Bℓ^(−r) forces a positive-length interval in I on which all r distances are strictly greater than 1/(2r). In particular B=ceil(3 r^(3/2)) suffices for every r≥2. The best integers certified by this displayed inequality for r=2,...,14 are

    6,10,14,20,26,34,41,50,58,68,78,88,99.

The inequality is exact: both sides are positive and squaring reduces it to integer comparisons; there is no floating approximation of √r in the certificate.

## 1. General signed first-frequency read

Define b(t)=1_{||t||<1/(2r)}. Its mean is 1/r and nonzero Fourier coefficients c_h=sin(πh/r)/(πh). If no strict-safe interval exists, E(t)=Σ_j b(v_j t)−1≥0 a.e. on I: equality points are finite. Each centered periodic primitive has oscillation (1/r)(1−1/r)/v_j, and hence

    ∫_I |E| ≤ (1−1/r)/v.

Write v=v₁<v₂<...<v_r and d_j=v_j−v≥j−1 for j≥2. Put F(t)=e(−vt)E(t) and define

    h_j=min(1/(2d_j), ℓ/r),
    D=2^(−r+1) ∏_(j=2)^r (T_(h_j)−e(d_j h_j)I).

Its translate coefficients have absolute sum≤1; all shifts are between0 and (r−1)ℓ/r. The Fourier multiplier vanishes on each d_j and its magnitude is at most1 everywhere. At frequency0 the exact magnitude is ∏ sin(π d_j h_j).

This time retain the sine product, rather than bounding each by its linear tangent:

    |D(0)| ≥ ∏_(j=1)^(r−1) sin(πℓ j/r)
            ≥ (2ℓ)^(r−1) ∏_(j=1)^(r−1) sin(π j/(2r))
            = √r ℓ^(r−1).

The first inequality follows from d_j≥j−1 and 0≤d_jh_j≤1/2. The second follows from sine concavity on [0,π/2] and 2ℓ≤1. The product identity follows by evaluating (X^(2r)−1)/(X−1) at X=1, taking absolute values of the root factors, and pairing j with 2r−j around the central factor2.

Let φ be the amplitude-one tent on the first ℓ/r of I. Its area is ℓ/(2r); its translates under D stay inside I. Thus |∫φ DF|≤(1−1/r)/v under the alleged cover. The surviving first harmonic is a constant with magnitude c₁ |D(0)|, and the other r−1 first harmonics vanish exactly. The mean term of E is zero. The bound sin x≥x−x³/6 with π²<10 gives c₁≥(3r²−5)/(3r³). Consequently the surviving constant in the integrated test has magnitude at least C_r ℓ^r.

For every other harmonic, positive h≥2 or negative h≤−1, the demodulated frequency has magnitude at least (h−1)v or |h|v respectively. The Fourier transform of the tent is bounded by 2r/(π²ℓ ξ²)≤2r/(9ℓξ²). As in the prior theorem the two harmonic sums with coefficients bounded by 1/(π|h|) have combined bound5/6. Hence the absolute integrated error is at most 5r²/(27ℓ v²). Fejér approximation justifies this absolutely convergent integrated expansion even at discontinuities, and D is a finite combination of shifts.

Thus a cover forces

    C_rℓ^r ≤ (r−1)/(rv)+5r²/(27ℓv²).

At v≥Bℓ^(−r) the right side is at most ℓ^r[(r−1)/(rB)+5r²/(27·2^(r−1)B²)], a contradiction by the exact hypothesis.

For the simple all-order choice B≥3r^(3/2), multiply the putative inequality by r^(3/2): its LHS C_r r^(3/2)=1/2−5/(6r²). The upper RHS is ≤(r−1)/(3r)+5√r/(243·2^(r−1)). For r≥3 the latter is ≤1/3+5√3/972< 1/2−5/54, by monotonic decrease of √r/2^(r−1). For r=2 it is ≤1/6+5√2/486 <1/2−5/24. This proves the simple choice. The smaller integer table is obtained by:

```js
function works(r,B){
  r=BigInt(r);B=BigInt(B);
  let p=27n*(r-1n)*2n**(r-1n)*B+5n*r**3n,
      q=27n*r*2n**(r-1n)*B*B;
  return (3n*r*r-5n)**2n*q*q > 36n*r**7n*p*p;
}
const wanted=[6,10,14,20,26,34,41,50,58,68,78,88,99];
for(let r=2;r<=14;r++){
  let B=1;while(!works(r,B))B++;
  if(B!==wanted[r-2])throw Error("tail constant");
}
```

## 2. Uneven shifts: a rational 29/ℓ^7 certificate at r=7

For any r, choose positive rational α_j for j=1,...,r−1 with sum<1 and jα_j≤1. Use shifts min(1/(2d_(j+1)), α_jℓ), and put β=1−Σα_j. Then the same argument, with tent width βℓ, gives

    |D(0)| ≥ (2ℓ)^(r−1) ∏ sin(π jα_j/2),
    C(α)= [(3r²−5)/(3r³)] · (β/2) · 2^(r−1) ∏ sin(π jα_j/2),
    C(α) ≤ (r−1)/(rB)+5r/(27 β·2^(r−1) B²)    if a cover exists.

Any strict reverse inequality certifies the new cutoff. This uses exact integer distinctness to protect the marked first harmonics. The equal-shift choice optimizes the crude linear-factor product in the worst equally spaced bank; for the actual sine product unequal shifts help.

For r=7 choose α=(16793,15764,14450,13114,11884,10800)/100000, β=17195/100000. In proving a rational lower bound on the product use π>3.14159 (e.g. the classical Machin arctan formula with alternating-series bounds), sine monotonicity on [0,π/2] and sin x≥x−x³/6+x⁵/120−x⁷/5040 there. The following integer comparison proves B=29:

```js
let A=[16793n,15764n,14450n,13114n,11884n,10800n],
    D=100000n,beta=D-A.reduce((a,b)=>a+b,0n),r=7n,B=29n,
    n=1n,d=1n;
for(let i=0;i<A.length;i++){
  let j=BigInt(i+1);
  if(j*A[i]>D)throw Error("shift guard");
  let p=314159n*j*A[i],q=2n*100000n*D;
  let s=5040n*p*q**6n-840n*p**3n*q**4n+42n*p**5n*q*q-p**7n;
  if(s<=0n)throw Error("sine lower");
  n*=s;d*=5040n*q**7n;
}
let cnum=(3n*r*r-5n)*beta*2n**(r-1n)*n,cden=6n*r**3n*D*d;
let en=(r-1n)*27n*beta*2n**(r-1n)*B+5n*r*r*D,
    ed=27n*r*beta*2n**(r-1n)*B*B;
if(!(cnum*ed>cden*en))throw Error("uneven tail");
```

Both certificates pass. For orientation, the last main constant lower bound is about .02972624, while the right side is .02969671. Those decimals are not used in the proof.

One can further optimize actual shifts using the known differences d_j, rather than their generic lower bound j−1. For a given interval width and actual d_j, maximize L ∏ sin(πd_j h_j) subject to L+Σh_j=ℓ, 0<h_j<1/(2d_j), L>0. The log objective is strictly concave, and its unique stationary choice solves

    h_j=arctan(π d_j L)/(π d_j),  L+Σh_j=ℓ.

The left side of the latter equation is strictly increasing from0 to infinity, so the optimization gives an explicitly computable shape. This is only a recipe for improving the sufficient analytic cutoff, not a new equality characterization.

## Scope

For critical r, these analytic bounds pay an arbitrary-height branch whenever the fixed spine has a positive-length safe interval. The remaining finite prefix bank must still be addressed, and the ℓ^(−r) bound may be large for narrow intervals. For more than r speeds at threshold1/(2r), the mean exceeds one: the small-excess argument no longer applies. Nothing here proves the supercritical analogue.
