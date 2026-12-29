# Equal-clock Collatz cycles: an exact Farey denominator fence using the verified minimum

The [unique-clock deduction](https://github.com/eliottcassidy2000/each-problem/commit/39c0cd17b9819ac3b718c955d1c85fc90810bbf4) and [Euler's endpoint cap](https://github.com/eliottcassidy2000/each-problem/commit/2750fe8926db4f87371b6846929dbddcd4f68098) establish one valuation K and exclude h≤118. The elementary cycle product gives a far larger certified denominator cutoff. This is a specialization of the classical rational-approximation obstruction for Collatz cycles, not a claim of discovering that general method.

**Theorem (using the published computational verification).** In every nontrivial positive cycle whose odd-step count and total valuation are qh and qK (q any positive integer), 
    h ≥ 72,057,431,991.
For a three-type equal-clock 012 cycle this means at least 216,172,295,973 odd steps. At the first admissible denominator the only admissible numerator is K=114,208,327,604. This pair satisfies the rational interval, not the integer orbit equations.

By [Bařina’s verified range through 2^71](https://link.springer.com/article/10.1007/s11227-025-07337-0), all odd cycle vertices are ≥ M=2^71. Multiplying the true ratios around the cycle gives
    1 < (2^K/3^h)^q = ∏_(x in cycle)(1+1/(3x)) ≤ (1+1/(3M))^(qh).
Taking logs yields the necessary narrow interval
    log₂3 < K/h ≤ log₂(3+1/M).
This holds for *any* common divisor q of total odd count and valuation, whether or not the trajectory decomposes into repeated blocks. It is independent of the prior unique-clock lemma.

## Certified rational interval and first denominator
We enclose each natural log using the exact positive atanh series
    log(a/b) = 2 Σ_(i≥0) ((a−b)/(a+b))^(2i+1)/(2i+1)
with scale P=2^180 and the first 140 terms rounded down by integer division. In all three logs the ratio u/v≤3/5. The omitted tail is at most 2(3/5)^281/(281(1−9/25))<1/P (this inequality is an exact rational comparison). Total rounding error is <140/P. Thus the lower and upper rational brackets used here are rigorous. Divide by upper/lower log 2 as appropriate.

Start the Farey/Stern–Brocot register at 1/1 and 2/1. Accelerate each run of mediants below the lower outer endpoint or above the upper outer endpoint by exact integer divisions. The final bracket is
    103768467013/65470613321 < interval < 10439860591/6586818670.
These are Farey neighbors (cross determinant one); every rational strictly between them has denominator at least the sum 72057431991. Their mediant is 114208327604/72057431991, lying strictly inside even the inner log interval. Thus no smaller denominator survives, and equality has precisely that mediant. This certifies the first purely multiplicative admissible clock, rather than an approximate continued fraction.

## Replay (BigInt only)
```js
const M=1n<<71n,P=1n<<180n,N=140n;
if(2n*25n*3n**281n*P>=281n*16n*5n**281n)throw Error("tail bound");
function logInterval(a,b){
 let u=a-b,v=a+b,uu=u*u,vv=v*v,p=u,q=v,s=0n;
 if(5n*u>3n*v)throw Error("ratio");
 for(let i=0n;i<N;i++){s+=2n*P*p/((2n*i+1n)*q);p*=uu;q*=vv}
 return [s,s+N+1n];
}
let l2=logInterval(2n,1n),l3=logInterval(3n,1n),lup=logInterval(3n*M+1n,M);
let lo=[l3[0],l2[1]],hi=[lup[1],l2[0]],innerlo=[l3[1],l2[0]],innerhi=[lup[0],l2[1]];
function sb(lo,hi){
 let [L,D]=lo,[U,F]=hi,a=1n,b=1n,c=2n,d=1n;
 while(true){
  let p=a+c,q=b+d;
  if(p*D<L*q){let k=(L*b-D*a)/(D*c-L*d);if(k<1n)throw Error("lower");a+=k*c;b+=k*d;}
  else if(p*F>U*q){let k=(F*c-U*d)/(U*b-F*a);if(k<1n)throw Error("upper");c+=k*a;d+=k*b;}
  else return {K:p,h:q,a,b,c,d}
 }
}
let r=sb(lo,hi);
if(r.K!==114208327604n||r.h!==72057431991n||r.c*r.b-r.a*r.d!==1n)throw Error("result");
if(!(r.K*innerlo[1]>innerlo[0]*r.h&&r.K*innerhi[1]<innerhi[0]*r.h))throw Error("inner test");
```

No general cycle impossibility follows; larger admissible denominators remain. The exact lower bound concerns the reduced ratio and therefore strengthens the block-length test regardless of the complexity of the parity words. The earlier direct all-valuation finite automaton remains logically independent of the external computation.
