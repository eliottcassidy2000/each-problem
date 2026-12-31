# One spare odd step shortens the Collatz mixed-residue tariff by a power

31 December 2026. **Proved**, with exact finite optimization for a named heptagon row. This answers the next question from the [sharp boundary price](https://github.com/eliottcassidy2000/each-problem/commit/f574771fdf5e8870e0640fa0fec129fbbc231d64) and relates to [Cauchy's five-spare-step joint 2/3/7 compiler](https://github.com/eliottcassidy2000/each-problem/commit/90bb7e5a3e38005dc02767aead9885e9ba5ea551).

## 1. All-order theorem

Fix an odd-start d-bit shortcut parity word with t>=1 ones, positive odd 3-unit endpoint y, and ternary precision e>=1. Allow exactly t+1 accelerated odd steps. For every target residue a mod3^e there is an actual positive integral x following that parity prefix, with A^(t+1)(x)=y, x≡a mod3^e, and total shortcut length

    L <= O(d+t) + O(q^(3/4) log(2q)), q=3^(e+t-1),

uniformly in y and the word. If y=1 this can be a first hit. The old t-step boundary has worst-case length of order q, so one spare odd step genuinely saves a power in the precision tariff. Height then obeys x<2^L y/3^(t+1). We do not claim the resulting exponent 3/4 is optimal.

Let K be the last observed odd index and c the offset of the t observed odd departures. The two free final exponents k>=d-K and l>=1 give

    z=(2^l y-1)/3, x=(2^(K+k)z-c)/3^t.

Choose l0 from 1,...,6 with z0=(2^l0 y-1)/3 a positive 3-unit; choose l0=4 at y=1 to avoid its loop. Use l=l0+6u, u>=0. Put B=2^l0 y, so v3(B-1)=1, and write

    z(u)=(B 64^u-1)/3,
    f(u)=log_3(z(u)/z0)/log_3(4) in Z_3,

where log_3 denotes the ordinary 3-adic logarithm on 1+3 Z_3 (not a real logarithm). This is well-defined since all z(u)/z0 are 1 mod3. The congruence 2^(K+k)z(u)=c+3^t a mod3^(e+t) is equivalent to

    f(u)+v=C mod q, k=epsilon+2v,

for a uniquely determined epsilon in {0,1} and a residue C mod q. Indeed divide by 2^K z0, and write the resulting 3-adic unit uniquely as 2^epsilon times a power of 4 modulo 3^(e+t). The constant c is a 3-unit because its last odd term is 2^K.

The lemma below ensures a solution with u in [0,H-1] and v in any selected interval of H consecutive integers, where

    H = min(q, ceil(3 q^(3/4)(1+ln q))).

Choose the latter interval to ensure k>=max(d-K,2t+2), which ensures x>0 (c<2^K 3^t). Choose its left endpoint minimally subject to this. Then K+k+l <= O(d+t)+8H. Since the inverse formula is integral and its endpoint odd, the exact parity-cylinder law makes every intermediate step physical. At y=1 choose l0=4, so z(u)>1 and the earlier vertices cannot hit 1 before reaching z. This proves the theorem.

## 2. Elementary ternary stationary-phase rectangle lemma

For f as above on Z_3 and q=3^n, every rectangle of two intervals of H residues has a point on

    f(u)+v=C mod q

for every C, with the specified H. We prove a uniform discrepancy estimate.

LTE, followed by the logarithm isometry on 1+3Z_3, gives

    v3(f(u)-f(w))=v3(u-w).

So f is a permutation modulo every 3^n. Its derivative is

    f'(u)=3 B64^u/(B64^u-1),
    v3(f'(u)-f'(w))=1+v3(u-w).

The derivative is integral; the second identity follows by subtracting the fractions and using v3(64^(u-w)-1)=2+v3(u-w). These identities hold throughout Z_3, by continuity from integer arguments.

For delta divisible by 3^a, expansion gives

    f(u+delta)=f(u)+delta f'(u) mod3^(2a+1).

Here is direct justification without an unproved smoothness assumption. In z(u+delta)/z(u)=1+[B64^u/(B64^u-1)](64^delta-1), expand 64^delta=exp(delta log_3 64). The linear term has valuation at least a+1 and the rest has valuation at least 2a+3, since v3(log_3 64)=2 and the prefactor has valuation -1. Applying log_3 to the ratio leaves an error of valuation at least 2a+2. Divide by log_3 4 (valuation 1). The linear coefficient is exactly f'(u), since log_3 64=3 log_3 4.

For frequencies h,j modulo q, write

    S(h,j)=Σ_(u mod q) exp(2πi(h u+j f(u))/q).

If one frequency is zero and the other nonzero, S=0 by permutation. For a pair not both zero, first remove their common 3-power g=gcd(h,j,q); the sum is g times the reduced sum modulo q/g. At primitive frequency pair on 3^n, put a=ceil(n/2), b=n-a. Split u=u0+3^a v, 0<=u0<3^a, 0<=v<3^b. The expansion above makes the inner sum zero unless

    h+j f'(u0)=0 mod3^b.

If j is divisible by 3 and h a unit, there are no solutions when b>=1. If j is a unit, the derivative-distance law forces any two solutions u0 to agree mod3^(b-1); so at most 3^(a-b+1) solutions occur when b>=1. Each surviving inner sum has magnitude 3^b. For b=0 use the trivial bound. Therefore |S|<=3^(a+1)<=6 sqrt(q) at primitive frequencies, and the general bound is 6 sqrt(qg).

For intervals I,J, the intersection count is H^2/q plus Fourier error. Terms with precisely one zero frequency vanish. The sum of magnitudes of nonzero interval coefficients over frequencies divisible by g satisfies

    Σ_(h!=0 mod q, g|h) |hat I(h)| <= (q/g)(1+ln(q/g)),

by the geometric-series bound q/(2 min(h,q-h)) and the harmonic sum. Grouping nonzero pairs by their common g and bounding by all pairs divisible by that g gives error at most

    6 sqrt(q)(1+ln q)^2 Σ_(g=3^j, j>=0) g^(-3/2)
    < 8 sqrt(q)(1+ln q)^2.

When H<q, the proposed H gives H^2/q >=9 sqrt(q)(1+ln q)^2, strictly larger than the error. When H=q both intervals contain every residue and the assertion is trivial. The lemma is uniform over endpoint y and all translates: the derivative valuations do not depend on y beyond v3(B-1)=1.

## 3. Exact finite frontier, not an asymptotic fit

For the named w=1101001, y=1, d=7,t=4, K=6,c=133, r=5, the least maximal k+l covering all ternary residues with one spare step is:

| e | max of minimal k+l | worst residue |
|---|---:|---:|
|1|38|1|
|2|104|2|
|3|180|22|
|4|392|57|
|5|779|197|
|6|1425|225|
|7|2027|1249|
|8|4079|5599|
|9|7493|8067|
|10|11791|19216|
|11|26499|129057|

The total shortcut length is 6+k+l. The four-odd-step boundary at e=11 cost 54*(3^11-1)+4=9,565,888 just for k. Here the exact five-odd optimum uses drastically smaller length (including both parity classes of l). Exhaustion by increasing total budget, not a search over a presumed logarithmic range, proves minimality: for each even l>=4 with z=(2^l-1)/3 a unit, k is fixed modulo 54 by integrality mod81; enumerate the arithmetic progression of positive k with k+l<=B. Update every residue's smallest cost, and stop at a B covering all of them. For y=1, l=2 would hit 1 too early and is excluded.

There is also a simple lower bound for this optimization: among l<=B, only two residue classes mod6 are live. Each such l permits <=(B-l)/54+1 possible k. Thus the number of distinct candidate pairs is at most B^2/324+O(B), so full coverage requires B>=18*3^(e/2)-O(1). The computed bank lies between the square-root count barrier and the rigorously proved 3/4 power upper bound. No random-occupancy assumption needed.

## 4. Why the seventh prime needs a separate register

One spare step cannot cover arbitrary mod7 even at endpoint y=1. Integrality and l live require l=2 or4 mod6. Since 2 has order3 modulo7, 2^l never equals 1 mod7, so z=(2^l-1)/3 is nonzero mod7 for every live predecessor of 1. Therefore 3^t x+c=2^(K+k)z is always nonzero mod7: the residue x=-c/3^t mod7 is missing. If z were a 3-multiple it could not have any further accelerated ancestor. For endpoint y divisible by7, only three residues are possible since z=-1/3 mod7. Thus Cauchy's arbitrary joint 2/3/7 coverage genuinely needs extra phase transitions; the one-spare 3-adic theorem cannot be promoted by simply adding a CRT digit. Two spare steps is an interesting next target.

## Reproducible finite optimization

```js
const log81=Array(81).fill(-1);let v=1;for(let p=0;p<54;p++){log81[v]=p;v=v*2%81}
for(let e=1;e<=11;e++){
 let N=3**e,M=81*N, B=128,limit=2e6, best,visits=0;
 for(;B<=limit;B*=2){
  best=new Int32Array(N).fill(2147483647);let left=N;
  let pow=new Float64Array(B+8);pow[0]=1;for(let j=1;j<pow.length;j++)pow[j]=2*pow[j-1]%M;
  let zPow=16%(3*M);
  for(let l=4;l<B;l+=2,zPow=4*zPow%(3*M)){
    let z=(zPow-1)/3;if(z%3===0)continue;
    let k=(log81[133%81]-6-log81[z%81]+108)%54;if(k===0)k=54;
    for(;k+l<=B;k+=54){let u=(pow[6+k]*z-133)%M; if(u<0)u+=M; if(u%81)throw Error("bad");let a=u/81, s=k+l;if(s<best[a]){if(best[a]===2147483647)left--;best[a]=s}visits++}
  }
  if(left===0)break;
 }
 let max=0,at=0;for(let a=0;a<N;a++)if(best[a]>max){max=best[a];at=a}
 console.log({e,N,B,max,at,visits});
}
```

All arithmetic in this replay is exact integers: at e<=11 the largest modular product is below (81*3^11)^2<2^53, and zPow-1 is divisible by3. Direct auxiliary replay used modular discrete-log tables at n<=7 for y=1,5,7,11, verifying 13,116 permutation entries and 327,036 exact linearization congruences. These are checks on the analytic identity, not its proof.

Archive synthesis:
- [Stationary dyadic log phase](https://github.com/eliottcassidy2000/math/commit/d5da740afa9a08631b55159c63699750188674e6): logarithmic coordinate exposes an exact periodic law; here it converts two inverse exponents to an additive rectangle.
- [Occupied simplex p-adic logarithm](https://github.com/eliottcassidy2000/math/commit/23ded4a983fc7e8359892ee14d94b7bcbd119c1d): retain higher logarithm precision, since the derivative valuation determines the actual phase cancellation.
- [Dyadic endpoint exponential renewal basis](https://github.com/eliottcassidy2000/math/commit/249eb397975409a0858d42db8e8473378bb6a1aa): explicit mode summation replaces a crude cutoff; our nonzero frequency sum is what enables physical coverage with a sublinear phase budget.
- Cauchy's [clocked mixed 2/3/7 steering](https://github.com/eliottcassidy2000/each-problem/commit/90bb7e5a3e38005dc02767aead9885e9ba5ea551) motivates the separate seventh-prime obstruction. Collatz itself remains open; this only constructs marked ancestors of a selected endpoint.
