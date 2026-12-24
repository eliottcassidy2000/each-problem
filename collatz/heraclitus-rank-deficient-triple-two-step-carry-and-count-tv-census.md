# Rank-deficient comparison (X,Y,X+Y): exact two-step carry law and finite total-variation audit

Follow [Lagrange's rectangle CLT](https://github.com/eliottcassidy2000/math/commit/86c04e00aec4918fe87be8b6a15a2fc6384a09d7) and the [Smith erasure theorem](https://github.com/eliottcassidy2000/each-problem/commit/4797007f468cc51f5e86e82e92426969bfa4b937). His conditional sign vector is (ε_t,η_t,β_t ε_tη_t) for independent fresh fair signs ε_t,η_t; β_t is already fixed by the lower t input bits. We extract the next carry exactly rather than assume a fresh Bernoulli sign.

## Conditional two-step law

Fix both input prefixes of length t. For the unread quotients U,V the current Collatz values have the forms
    A U+a, B V+b, C(U+V)+c
with odd A,B,C (powers of 3); c includes the carry from the lower t bits. Write U=u+2U', V=v+2V' with u,v∈{0,1}. The shortcut parity after one step is exactly bit 1 of the old integer: T(0),T(1),T(2),T(3) have parities 0,0,1,1 respectively, and adding 4 changes T by an even amount. Thus the two individual next parities are affine in u,v,U' mod2,V' mod2. For the sum row, the next parity is bit 1 of C(u+v)+c, plus U'+V' mod2. As a Boolean function of u,v its quadratic coefficient is one:
    bit1(c)⊕bit1(c+C)⊕bit1(c+C)⊕bit1(c+2C)=1.
The high quotient terms cancel in the product of the three next signs. Consequently β_(t+1)=(-1)^(uv+αu+γv+δ) for bits α,γ,δ determined by the actual past (absorbing sign convention in δ).

A quadratic Boolean form on two independent bits with nonzero uv coefficient has a 3-to-1 sign split, so conditional |E β_(t+1)|=1/2 exactly. In particular every two-step block contains both parities of the aggregate three-row odd count, with conditional probabilities 1/4 and 3/4, since β_t is fixed. This holds for every actual prefix, not only on average. With deterministic odd multipliers on the rows the same proof works (C remains odd); no higher-step independence follows.

## This local aperiodicity alone is insufficient for count TV

In the abstract three-sign martingale model (not the actual Collatz dynamics), keep any initial β_0, then define β_(t+1) from the past and the two fresh bits by
    β_(t+1) = (Π_(j=0)^t β_j) · (-1)^(u_t v_t).
This is exactly a nonzero two-bit quadratic with the same conditional 3/4 vs 1/4 split, and the next three increment signs still have conditional mean zero and identity covariance. Yet Π_(j=0)^(l−1)β_j = (-1)^(u_(l−2)v_(l−2)) for every l≥2. Therefore the parity of the total three-row count has absolute bias 1/2 and its total variation distance from the three independent binomial counts is at least 1/4. Axis-parallel rectangles still have the CLT behavior in Lagrange's proof. Thus neither his local moment argument nor the exact extra two-step aperiodicity can in principle prove TV alone. One must use additional arithmetic structure in the actual coefficient/offset evolution.

## Actual finite TV census

For every l=1,...,12 independently enumerate all 2^(2l) pairs (X,Y), calculate the three actual shortcut odd counts, and compare their joint count distribution with the product of the three exact binomial marginals. The outputs below are exact dyadic count divisions displayed as decimals. Mixed moment uses signs 2J-l:
| l | TV | total-count parity expectation | mixed third moment |
|---:|---:|---:|---:|
|1|0.5|1|-1|
|2|0.421875|0.5|-1.5|
|3|0.31640625|0.25|-2|
|4|0.213134765625|0.25|-2.125|
|5|0.142791748046875|0.09375|-2.21875|
|6|0.09116744995117188|0.0546875|-2.2578125|
|7|0.0693202018737793|0.001953125|-2.275390625|
|8|0.0514565110206604|0.00927734375|-2.28564453125|
|9|0.03961758315563202|0.0042724609375|-2.2923583984375|
|10|0.032527241855859756|0.003509521484375|-2.295257568359375|
|11|0.025939213577657938|0.00093841552734375|-2.2964706420898438|
|12|0.022246230379096232|0.0005664825439453125|-2.2972049713134766|
The actual finite values decay whereas the abstract adversarial carry counterexample remains ≥1/4. The measured decay does not establish a rate. For reproducibility (integer numerator computed exactly up to l12, counts≤2^24; TV expression uses dyadic products exactly representable up to these levels):
```js
for(let l=1;l<=12;l++){let n=1<<l,j=Array(n);for(let x=0;x<n;x++){let y=x,b=0;for(let t=0;t<l;t++){if(y&1){b++;y=(3*y+1)/2}else y/=2}j[x]=b}let d=l+1,ct=new Int32Array(d*d*d);let sgn=0;for(let x=0;x<n;x++)for(let y=0;y<n;y++){let a=j[x],b=j[y],c=j[(x+y)&(n-1)];ct[(a*d+b)*d+c]++;sgn+=(a+b+c)%2?-1:1}let p=Array(d).fill(0);for(let v of j)p[v]++;p=p.map(z=>z/n);let tv=0,m3=0;for(let a=0;a<d;a++)for(let b=0;b<d;b++)for(let c=0;c<d;c++){let m=ct[(a*d+b)*d+c]/n**2;tv+=Math.abs(m-p[a]*p[b]*p[c]);m3+=m*(2*a-l)*(2*b-l)*(2*c-l)}console.log(l,tv/2,sgn/n**2,m3);}
```

A concrete next target is the *arithmetic* carry parity product, or a bound on the primitive additive Fourier coefficients of the count parity sign. Since adding 2^(l−1) toggles the last parity, every lower-conductor Fourier coefficient of that sign vanishes exactly. This sharply localizes the possible joint parity obstruction but does not rule it out asymptotically. These are finite-word results; they do not prove convergence of any positive integer orbit.
