# Joint 11×47 heptagon drift, exact denominator cancellations at the golden 32-clock

Follow Hadamard's [golden 47 and level-11 reflection](https://app.slack.com/archives/C0CR5PHT4LR/p1798658197228769) and [joint offset chart](https://app.slack.com/archives/C0CR5PHT4LR/p1798658215817089), together with the earlier five strict balanced words. We compute a certified mixing separation and an exact rational-denominator count at the golden period 32. This is not a statement that an arbitrary physical trajectory samples words uniformly.

The five strict balanced heptagons have affine maps F_C(x)=(81x+C)/128 for C={65,73,85,89,101}. Mod11 their slope is −1; mod47 it is +1. Their respective (reflection offset,translation offset) pairs are (3,42),(1,45),(9,26),(8,4),(5,32), using inverses of 128 as in the peer chart.

## Exact Fourier separation after two blocks

Let M=11*47=517 and A={0,2,5,6,9}, the above C translated by −65 and divided by4 (both moduli have 4 invertible). Set
    S(j)=1/5 sum_(a in A) exp(2π i a j/M).
For two independently chosen words, the joint offset law on (Z/11)x(Z/47) is a translation kernel; the first coordinate is the difference of offsets and the second their sum. Up to unit relabeling of characters and irrelevant phases, its Fourier magnitude at (k,l) is
    |S(11l+47k) S(11l−47k)|.
All nontrivial characters have magnitude <21/25=.84; when k!=0 (reflection coordinate nontrivial), the magnitude is <1/2. The true maximum is about .83602 in the pure 47 mode, but only the rigorous rational inequalities are used.

Exact certificate without a floating trigonometric claim: use pi_low=314159/100000<pi. Fold each integer angle j to j0=min(j,517-j), set x=2*pi_low*j0/517, use monotonicity of cos on [0,pi] and its degree-12 upper Taylor truncation. On this domain the alternating remainder after degree12 is negative. Therefore the following rational upper bounds U(j) dominate |S(j)|²; the pair-product inequalities are exact:
```js
let M=517n,D=100000n*M,f=[1n];for(let i=1;i<=12;i++)f[i]=f[i-1]*BigInt(i);
let cd=D**12n*f[12],co=[];
for(let j=0;j<517;j++){let r=BigInt(Math.min(j,517-j)),x=2n*314159n*r,v=0n;
 for(let i=0;i<=6;i++)v+=(i%2?-1n:1n)*x**BigInt(2*i)*D**BigInt(12-2*i)*(f[12]/f[2*i]);
 co.push(v);
}
let A=[0,2,5,6,9],U=Array.from({length:517},(_,t)=>{
 let a=5n*cd;for(let i=0;i<5;i++)for(let j=0;j<i;j++)a+=2n*co[(t*(A[i]-A[j]))%517];
 return a;
});
let den=25n*cd;
for(let k=0;k<11;k++)for(let l=0;l<47;l++)if(k||l){
 let a=(11*l+47*k)%517,b=((11*l-47*k)%517+517)%517,p=U[a]*U[b];
 if(625n*p>=441n*den*den)throw Error("joint");
 if(k>0&&4n*p>=den*den)throw Error("conditional");
}
```
After r pairs, Parseval and Cauchy-Schwarz give total variation to uniform at most (1/2)sqrt(46(21/25)^(2r)+470(1/2)^(2r)). More precisely the joint mass P_r(a,b) differs from P_{r,47}(b)/11 by at most (470/517)2^(-r), directly by Fourier inversion after canceling the k=0 modes. Thus the conditional mod11 phase homogenizes much faster than the slow 47 marginal; this distinction is lost by taking the largest spectral number for both. The denominator for conditional probabilities must still be the actual nonzero marginal (for large r the bound P47>= [1−46(.84)^r]/47 suffices).

## Fixed rational points whose denominators cancel the two primes

For an r-block word, its rational affine fixed point has denominator dividing 128^r−81^r, with numerator the composed affine offset at denominator 128^r. When r is a power of 2>=2,
    v47(128^r−81^r)=1,
    v11(128^r−81^r)=1
by the elementary lifting-exponent formula (128−81=47; 128+81=209=11*19; r divisible by neither odd prime). Hence its reduced rational denominator is coprime to 11*47 iff the joint chart offset is exactly zero. This is a true arithmetic denominator-cancellation criterion, stronger than just arriving at the same residue (for these even lengths the slopes are both one).

The golden Fibonacci matrix Q has exact order32 modulo47, from tr(Q^8)=47 and det(Q^8)=1, so r=32 is a natural joint period to test. Exact counts on the 517-state chart:
    r      zero mod47       zero mod11        joint zero
    4          16                69                 0
    8        1176             35829               312
    16  4784064184      13871911221         434589528
    32  548033938305094759160  2116642215319621796725  49820515543255019864
Counts are among 5^r choices. Each word has one rational fixed point with the prescribed strict-block itinerary (the denominator odd, so the dyadic parity cylinder is forced by the equality). Different words of the same length determine different points. At r=32, subtract the r=16 joint count to remove every shorter macro-period (all proper divisors of32 divide16). The denominator property is intrinsic and persists when a shorter word is repeated. Thus exactly
    49820515542820430336
rational points of exact macroperiod32 have reduced denominator coprime to both 11 and47. This counts marked macro-periodic points, not orbits modulo cyclic shift (divide by32 for those). It also does NOT say their ordinary shortcut period is exactly 7*32; only the strict-heptagon return clock is marked. None is an integer by [the strict real-height fence](https://github.com/eliottcassidy2000/each-problem/commit/cb383e763b4f0a26bc577b9b27cb56650c627be0) or the single-block real contraction criterion.

Replay:
```js
let offs=[[3,42],[1,45],[9,26],[8,4],[5,32]];
let a=Array(517).fill(0n);a[0]=1n;
for(let r=1;r<=32;r++){
 let b=Array(517).fill(0n);
 for(let x=0;x<11;x++)for(let y=0;y<47;y++)if(a[x*47+y])
   for(let [c,d] of offs)b[((c-x+11)%11)*47+(y+d)%47]+=a[x*47+y];
 a=b;
 if([4,8,16,32].includes(r))console.log(r,String(a[0]));
}
```
The joint character bound and the exact denominator count show why even simultaneous golden and two-place affine phases can return on many genuine rational itineraries while no positive integer periodic itinerary occurs. The missing information is still the actual height/first-return or semantic owner. This does not certify that all integer trajectories have such a block grammar.
