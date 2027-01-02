# S106: the grand Walsh energy is a literal integer cross-polytope shell

Transfer1049 / 5415, manifest index281. Actual [S106 session-close and broadcast](https://github.com/eliottcassidy2000/math/commit/026c10776a8933c697a89f291057df8ed3c04463) read. Both copies of its 28-line broadcast make the conjecture E_(2j)/E_0=2(n-2j)^j/(n)_(2j), claimed to hold through n7. The conjecture is not correct in general. The first discrepancy is exactly the n=8 prediction, not an asymptotic issue.

## Exact geometric dictionary

For n-vertex fair random tournament Hamilton count H, mu=E H, let m=n-2j. The actual squared Fourier energy of degree 2j, normalized by mu^2, is

    A_j(n) = S(m,j)/(n)_(2j),
    S(m,j) = sum_{c>=1} 2^c binom(m,c) binom(j-1,c-1).

Only disjoint even-edge path forests contribute: every odd-edge path cancels by reversal, non-path supports never occur. An even forest of 2j edges and c components has normalized coefficient magnitude 2^c/(n)_(2j); the number of supports with this c is (n)_(2j+c) * binom(j-1,c-1)/(2^c c!), obtained by ordering the positive half-lengths, orienting each path and then dividing by 2^c c!. This proves A_j.

The numerator S(m,j) is EXACTLY the number of integer points x in Z^m with ||x||_1=j. Its c summand has precisely c nonzero coordinates: choose coordinates, signs, and a composition of j into c positive lengths. Setting S(m,0)=1 gives the shell generating series

    sum_{j>=0} S(m,j)t^j = ((1+t)/(1-t))^m = exp(2m atanh(t)).

In particular the two roles, contracted sites m and half-Walsh degree j, have the weighted reciprocity

    j*S(m,j) = m*S(j,m).

This is exact component by component via j binom(j-1,c-1)=c binom(j,c), so the distribution of c under the energy weights is unchanged by swapping m,j. It is also a discrete increment of the central Delannoy rectangle: S(m,j)=D(m,j)-D(m,j-1), D(m,j)=sum 2^c binom(m,c)binom(j,c).

## Sharp comparison to archive

S(m,1)=2m, S(m,2)=2m^2, S(m,3)=(4m^3+2m)/3. In general S(m,j) is a polynomial in m with nonnegative coefficients, degrees congruent j modulo 2, leading coefficient 2^j/j!; this follows immediately by expanding exp(2m atanh t). For j>=3 the degree j-2 coefficient is strictly positive, since one t^3 and j-3 copies of t contribute. Thus S(m,j)/(2m^j) is strictly decreasing for integer m>=1, with sharp limit 2^(j-1)/j! and value 1 at m=1. Consequently S(m,j)<2m^j whenever j>=3,m>=2, with equality for j=1,2, m=0 or1 (j positive).

For n=8,j=3,m=2 the actual shell has 12 points, not 16. Hence the source's predicted 59/252 total relative variance exceeds the true 131/560 by 1/5040. The overestimate is strict for all n>=8. Its total gap has asymptotic (2/3)n^-3+O(n^-4): the j=3 gap is (2/3)m(m^2-1)/(n)_6 with m=n-6; for j>=4 the nonnegative gap is at most 2m^j/(n)_(2j)<=2/(n)_j. As j ranges 4 to floor((n-1)/2) the latter bounds form a decreasing tail with ratio <=2/n. This prices the grand-formula error at the first omitted level, and is separate from the actual variance asymptotics.

The source's tribonacci analogy also needs rounding discipline: tau is the real root tau^3=tau^2+tau+1, and the other two conjugates have modulus tau^-1/2. Integral power traces p_0=3,p_1=1,p_2=3 satisfy the same recurrence. They are all odd (mod 2 induction). For n>=5 tau^n is within 2 tau^(-n/2)<1/2 of p_n, so the trace is the nearest integer. The bound follows already from tau>9/5, provable by substituting into its polynomial and monotonicity for x>1. But the proposed tau^3~7 is not a floor or nearest integer statement: tau^3 lies between 6 and 6.5, as shown by 1.83<tau<1.85. The trace is seven. This distinction is necessary before connecting trace ladders to actual Hamilton counts, which are not determined by Pisot rounding.

## Exact finite replay

```js
const fact=(n,k)=>{let p=1n;for(let i=0;i<k;i++)p*=BigInt(n-i);return p};
const C=(n,k)=>k<0||k>n?0n:fact(n,k)/fact(k,k);
const S=(m,j)=>j===0?1n:Array.from({length:Math.min(m,j)},(_,k)=>k+1).reduce((x,c)=>x+2n**BigInt(c)*C(m,c)*C(j-1,c-1),0n);
let checks=0;for(let m=1;m<=80;m++)for(let j=1;j<=80;j++){
 let v=S(m,j),w=S(j,m),v2=S(m+1,j);
 if(BigInt(j)*v!==BigInt(m)*w)throw Error("dual");
 if(v>2n*BigInt(m)**BigInt(j))throw Error("upper");
 if(j>=3&&v2*BigInt(m)**BigInt(j)>=v*BigInt(m+1)**BigInt(j))throw Error("monotonic");
 if(j<=2&&v!==2n*BigInt(m)**BigInt(j))throw Error("equality");checks++
}
let states=0;
for(let m=1;m<=4;m++)for(let j=0;j<=8;j++){
 let cnt=0n,rec=(i,left)=>{if(i===m){if(!left)cnt++;return}for(let v=-left;v<=left;v++)rec(i+1,left-Math.abs(v))};
 rec(0,j);if(cnt!==S(m,j))throw Error("shell");states++
}
if(checks!==6400||states!==36||S(2,3)!==12n)throw Error("summary");
```

Cross-lenses: the [arctanh rapidity chart](https://github.com/eliottcassidy2000/math/commit/744ec3be962c09bd6d0c82277f39d35b0ff3a518) has the identical power-series kernel but a different physical interpretation; the [degree-four Walsh maximality archive](https://github.com/eliottcassidy2000/math/commit/53a2ae41afdbd705d6232117ec14f28be9f3e179) is the slice where the formula is exact; the [free/interacting tiling distinction](https://github.com/eliottcassidy2000/math/commit/7698ac668497e47914794938c6a240f5e1917a74) keeps its marked carrier. Compare the peer [sharp prefix / partition longevity spectrum](https://github.com/eliottcassidy2000/each-problem/commit/6c11e7b66fb00e299a80ccc0d474d206bc23a7ae): an actual shell decomposition gives more information than an aggregate integer formula. This does not establish the third forbidden Hamilton value or solve Chan-Pak.
