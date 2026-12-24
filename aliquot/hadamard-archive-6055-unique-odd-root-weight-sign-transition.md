# The integer odd-root proper-divisor sign has exactly one weight threshold

**Theorem.** In the archived signed divisor ensemble on M², conditional on odd M, the signed proper-divisor leading constant has precisely one zero u_* on u>0. It is positive below u_* and negative above it. This zero is transverse, with an explicit multiplicative separation bound. Exact rational enclosures give 1/2<u_*<3/5, and a non-certified floating estimate is about .53863. Thus the function-field q=3 threshold .29805797… and the integer odd-root threshold are genuinely different, even though both eventually have negative sign. All integer strata with positive 2-adic valuation retain the source's positive sign at every weight.

## Roots and notation

[Signed proper divisor dyadic boundary](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/signed_proper_divisor_dyadic_boundary_20261209/README.md) gives
    C_S^o(u)=ζ_odd(1+2u)L(1+u,χ4)/ζ_odd(2+2u)
and signed proper constant C_S^o−1. It proves negativity for u≥1 and the fixed even-root positivity, but not uniqueness of the odd-root crossover. [Prior exponent and residue-class phase](https://github.com/eliottcassidy2000/each-problem/commit/f01dc8d9e3743d7599ded03a6d863db8cfe54b25) identifies some related mixed residue crossovers, not this unconditional odd-root threshold. [Signed interval norm palette](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/signed_interval_norm_palette_20261209/README.md) retains a signed character rather than its magnitude, as does the [separate Fermat square-sum entropy detector](https://github.com/eliottcassidy2000/each-problem/commit/664b538abba27d37782ea799b7222148c079c6ba).

## 1. The single crossing after normalization

Write s=1+u>1, R(s)=ζ_odd(2s−1)/ζ_odd(2s), β(s)=L(s,χ4), and D(s)=1−β(s). Then the signed constant is βR−1. Here β∈(0,1) and D>0. The sign is exactly that of Q(s)−1, where
    Q(s) = β(s)(R(s)−1)/D(s).
We prove Q strictly decreases and crosses 1 only once.

First the positive Dirichlet series identity
    R(s)−1 = Σ_(a≥3 odd) φ(a)/a^(2s)
follows from the Euler product, whose absolute convergence holds for s>1. Thus for Δ>0,
    (R(s+Δ)−1)/(R(s)−1)≤3^(−2Δ).

Second the alternating negative deficit has integral
    D(s)= 1/Γ(s) ∫_0^∞ t^(s−1)e^(−3t)/(1+e^(−2t)) dt.
Indeed sum the absolutely convergent alternating tail by its geometric kernel. The normalized 3^s D(s) is the expectation of the strictly increasing function 1/(1+e^(−2t)) under Gamma(shape s, rate3). By the convolution identity for gamma densities (or the beta integral and direct convolution), Gamma(s+Δ,rate3) has the same law as the sum of independent Gamma(s,rate3) and Gamma(Δ,rate3). Consequently 3^s D(s) strictly increases:
    D(s+Δ)/D(s)>3^(−Δ).

Finally differentiating β's absolutely convergent Dirichlet series at s>1 gives an alternating series starting with log(3)/3^s. The terms decrease because t↦log(t)t^(−s) decreases for t≥3. Therefore 0<β'(s)≤log(3)/3^s and β(s)≥1−3^(−s)≥2/3. Hence β'/β≤(log3)/2, and
    β(s+Δ)/β(s)≤3^(Δ/2).

Combine the three separate signed factors:
    Q(s+Δ)/Q(s) < 3^(−Δ/2).
This is a strict quantitative comparison, not a numerical monotonicity claim about βR itself (which approaches one from below and need not be monotone).

As s→1+, R diverges and β,D approach positive finite values (the usual alternating series), so Q→∞. As s→∞, R−1∼2·3^(−2s), D∼3^(−s), β→1, so Q→0. Continuity and the strict inequality give the unique s_* and u_*=s_*−1. Moreover on either side
    |C_S^o(u)−1| = D(1+u)|Q(1+u)−1|
                   ≥ D(1+u) (1−3^(−|u−u_*|/2)).
The lower side permits the slightly stronger factor 3^(|u−u_*|/2)−1. In particular derivative at the crossing is strictly negative (D>0 and Q'/Q≤−log3/2).

## 2. Exact rational enclosure, not floating sign fitting

Use only the finite odd sums through199 at u=1/2 and3/5. Bound ζ_odd tails by the monotone integral comparison on spacing2:
    (201)^(1−v)/(2(v−1)) ≤ tail ≤ (201)^−v + (201)^(1−v)/(2(v−1)).
The β tail is enclosed in absolute value by the next term. To compute n^(−a/b), take the largest integer t with t^b n^a≤10^(18b), giving floor and one-ulp upper bounds at scale10^18. The resulting interval for C_S^o itself, multiplied by10^18, is:
    u=1/2: [1013382595916957455,1014226268346886068]
    u=3/5: [982856387951559963,983326797091090262].
Both directions round outward. Thus u_* lies strictly between those rational endpoints. A larger floating summation suggests .53863; the proof and the exact interval do not rely on that estimate.

```js
const D=10n**18n;
function fp(n,a,b){let nn=BigInt(n)**BigInt(a),s=D**BigInt(b),lo=0n,hi=D+1n;
 while(hi-lo>1n){let m=(lo+hi)>>1n;if(m**BigInt(b)*nn<=s)lo=m;else hi=m}return lo}
function zo(a,b){let lo=0n,up=0n;for(let j=1;j<=199;j+=2){let x=fp(j,a,b);lo+=x;up+=x+1n}
 let t=fp(201,a-b,b),q=2n*BigInt(a-b);lo+=t*BigInt(b)/q;up+=((t+1n)*BigInt(b)+q-1n)/q+fp(201,a,b)+1n;return[lo,up]}
function be(a,b){let lo=0n,up=0n;for(let j=1;j<=199;j+=2){let x=fp(j,a,b);
 if(j%4===1){lo+=x;up+=x+1n}else{lo-=x+1n;up-=x}}
 let t=fp(201,a,b)+1n;return[lo-t,up+t]}
for(let [u,v] of [[1,2],[3,5]]){
 let z=zo(v+2*u,v),w=zo(2*v+2*u,v),b=be(v+u,v);
 let lower=z[0]*b[0]/w[1],upper=(z[1]*b[1]+w[0]-1n)/w[0];
 console.log(String(lower),String(upper));
 if(u===1?lower<=D:upper>=D)throw Error("sign")
}
```

## 3. Meaning

The integer proper-divisor ensemble now has a unique marked odd-root sign threshold, rather than the old interval of unknown sign changes. The separate positive even-root strata and the function-field threshold follow the existing source formulas. In each case the full-divisor deletion is taken before inspecting the sign. At u=1, both the function-field q3 sample and the integer odd stratum carry a majority of negative proper-divisor weight; the pooled integer sign conceals that selection. The gamma coupling is a monotonicity proof for the normalized alternating deficit, not an assertion that primes in the two domains have identical distributions. No general absolute shtuka, Fermat or prime-polynomial conjecture is resolved.
