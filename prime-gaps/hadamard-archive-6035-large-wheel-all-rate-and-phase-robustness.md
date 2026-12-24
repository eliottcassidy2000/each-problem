# S6035 — all-rate current positivity through the 19-wheel and a change in phase robustness

Source [signed Collatz rails and prime-ending circulation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/prime_ending_collatz_wheel_currents_20261209/README.md) proves the observed current cone for independent uniform thinning of wheels 30,210,2310. We extend the exact finite-wheel theorem through the primorial including 19, and show that its dilute phase robustness differs qualitatively from the basic 30-wheel (S6029). Actual consecutive primes are not independent thinning; this is not a limiting theorem for their currents.

## Exact all-rate certificate

Let E be the cyclic ending word in increasing candidate order modulo W, L=phi(W), each of 1,3,7,9 appearing L/4 times. Define C_ab(k)=# positions with ending a and ending b k positions later, indices cyclic modulo L. Then the signed numerator at uniform retention t is t² P_ab(1−t),

    P_ab(u)=sum_(k=1..L−1) (C_ab(k)−C_ab(L−k)) u^(k−1).

The common denominator 1−(1−t)^L is positive. Reflection of the wheel (reverse order and negate endings) gives J17=J39. Source conservation says the observed strong four-vertex comparison tournament is exactly J37>0 and J17=J39>0, in the uniform model.

Let x=P37, y=P17. For a polynomial P with coefficient list a_k (k=1..L−1), let b_j=sum_(k<=j) a_k, c_j=sum_(k<=j) b_k. Since sum a_k=0 by cyclic reversal, the coefficients of P/(1−u)^2 are these c_j followed by a constant tail. Nonnegative c_j not identically zero prove positivity for all 0<u<1.

The complete exact integer table for larger wheels is:

| W | L | x first coeff | x min c_j | x final c_j | y first coeff | y min c_j | y final c_j |
|---:|---:|---:|---:|---:|---:|---:|---:|
|210|48|3|0|48|1|1|96|
|2310|480|21|2|4800|13|13|9600|
|30030|5760|191|24|345600|175|175|1440000|
|510510|92160|2507|368|134553600|2935|2935|317030400|
|9699690|1658880|37973|6730|38751436800|54049|54049|91304755200|

The last three are the newly extended all-rate theorem. At 30, x has a negative second prefix but factors as (1−u)^2(1−u^4) as in the source. Repeating wheel factors without changing distinct primes repeats the cyclic word and does not change these orientation signs. There is no induction to arbitrary further primes asserted.

## Why the small relative phase perturbation phenomenon changes

Allow arbitrary nonuniform eight or more phase rates r_i=t(1+δ_i) with |δ_i|<=eta. No equal-ending marginal or mirror assumption is needed for this perturbation bound. For any a,b, the quadratic current numerator vanishes identically for **every** choice of rates: each unordered pair of opposite labels contributes its endpoint product once with each sign. The lowest possible term is cubic, the signed endpoint-pair product times one intervening omission-rate correction.

At uniform rates its coefficient is exactly c_(L−1), since P(1)=0 and −P'(1)=−sum k a_k=c_(L−1). Write C=min(x final,y final)>0 for any of the five wheels in the table. With m=L/4, there are m² unordered opposite-label endpoint pairs for any chosen two labels; the two forward arc interiors together contain L−2 positions. The cubic coefficient differs from its uniform value by at most

    m² (L−2) ((1+eta)^3−1) <= 7 eta m²(L−2)   (0<=eta<=1).

Taking eta=C/(16m²(L−2)) makes this correction less than C/2. All higher terms are uniformly O_W(t^4) on this finite phase cube. Hence for all sufficiently small t, independent rates with relative departures <=eta retain the named orientation (all three coordinates J37,J17,J39 positive, hence J13,J79 positive and J19 negative by conservation). In particular **every** o(t) absolute phase perturbation preserves that orientation for sufficiently small t, even without reflection. This is in genuine contrast with W=30, where S6029 proved a relative O(t²) balanced perturbation suffices to flip J37. The positivity margin becomes cubic already at 210 in this tested hierarchy. Our explicit eta is conservative and deteriorates with L (e.g. about 4.53e−4 at 210 and 8.49e−9 at the 19-wheel). We do not assert robustness uniform in growing W, or any bound on actual prime phase variability.

## Exact convolution replay, no floating FFT

Use prime modulus P=6635521, primitive root19 (trial division and testing powers for prime factors 2,3,5 of P−1). All L in the table divide P−1 and factor into 2,3,5. Each correlation coefficient is at most L/4<P; hence a number-theoretic transform recovers the actual nonnegative integer without CRT ambiguity. Arithmetic products remain below 2^53 (P²<2^53), so the JS Number operations on integer residues are exact. Compute cyclic convolution of the reversed indicator of a and the indicator of b; inverse transforms return every C_ab(k) at once. No rounding or Fourier positivity conjecture enters.

```js
const P=6635521;function pow(a,n){let b=1;while(n){if(n%2)b=b*a%P;a=a*a%P;n=Math.floor(n/2)}return b}
for(let d=2;d*d<=P;d++)if(P%d===0)throw "prime";
if([2,3,5].some(q=>pow(19,(P-1)/q)===1))throw "root";
function ntt(a,inv){
 let N=a.length,O=new Float64Array(N),roots=new Float64Array(N),w=pow(19,(P-1)/N);
 if(inv)w=pow(w,P-2);roots[0]=1;for(let i=1;i<N;i++)roots[i]=roots[i-1]*w%P;
 const temp=new Float64Array(5);
 function rec(off,stride,base,n){
  if(n===1){O[base]=a[off];return}
  let r=n%2===0?2:n%3===0?3:5,m=n/r,step=N/n;
  for(let i=0;i<r;i++)rec(off+i*stride,stride*r,base+i*m,m);
  if(r===2){for(let k=0;k<m;k++){let u=O[base+k],v=O[base+m+k]*roots[k*step]%P;O[base+k]=(u+v)%P;O[base+m+k]=(u-v+P)%P}}
  else for(let k=0;k<m;k++){
   for(let i=0;i<r;i++)temp[i]=O[base+i*m+k]*roots[i*k*step]%P;
   for(let j=0;j<r;j++){let v=0;for(let i=0;i<r;i++)v=(v+temp[i]*roots[(i*j*(N/r))%N])%P;O[base+j*m+k]=v}
  }
 }
 rec(0,1,0,N);if(inv){let u=pow(N,P-2);for(let i=0;i<N;i++)O[i]=O[i]*u%P}return O
}
for(let W of [210,2310,30030,510510,9699690]){
 let sieve=new Uint8Array(W+1),ps=[2,3,5,7,11,13,17,19].filter(p=>W%p===0);
 for(let p of ps)for(let i=p;i<=W;i+=p)sieve[i]=1;
 let L=ps.reduce((a,p)=>a/p*(p-1),W),E=new Uint8Array(L),idx=0;
 if((P-1)%L)throw "transform length";
 for(let i=1;i<W;i++)if(!sieve[i])E[idx++]=i%10;if(idx!==L)throw "counts";
 let B=new Float64Array(L);for(let i=0;i<L;i++)if(E[i]===7)B[i]=1;B=ntt(B,false);
 for(let [name,src] of [["x",3],["y",1]]){
   let A=new Float64Array(L);for(let i=0;i<L;i++)if(E[i]===src)A[(L-i)%L]=1;
   A=ntt(A,false);for(let i=0;i<L;i++)A[i]=A[i]*B[i]%P;A=ntt(A,true);
   let sum=0;for(let v of A){if(v>L/4||v<0||!Number.isInteger(v))throw "coefficient";sum+=v}
   if(sum!==(L/4)**2)throw "mass";
   let s=0,t=0,min=Infinity,max=-Infinity,first=A[1]-A[L-1];
   for(let i=1;i<L;i++){s+=A[i]-A[L-i];t+=s;min=Math.min(t,min);max=Math.max(t,max);if(t<0)throw "positivity"}
   if(s!==0||first<=0||t<=0)throw "bad";
   console.log(W,L,name,first,min,t)
 }
}
```

The large mixed-radix replay was executed at 30030 and 9699690; an independent power-of-two padded transform with prime 7340033 checked 30,210,2310,30030,510510, agreeing at the shared wheel. Through W9699690, 3,514,646 nonzero-shift coefficient slots (3,514,656 including zero shifts) across the two channels for the five table rows are covered.

## Dictionary

S6029 solved the exact small 30-wheel phase perturbation; the increased wheel produces a different scaling, not simply more copies of the weak phase. S6034's dyadic gap bounds distinguish finite sparse observation from arithmetic truth; here an exact polynomial certificate distinguishes genuine all-rate wheel positivity from a fitted prime model. S6033's rational reconstruction depends on the full cyclic character bank instead of scalar averages; the NTT similarly organizes every named shift and retains exact integer coefficients. The latest return-match checkerboard finding demonstrates why separate endpoint marginals miss mixed pairing; independently, our robustness bound controls every physical phase, not just its ending marginal. The actual-prime target still needs a link from sieve candidate retention to consecutive-prime dependence.
