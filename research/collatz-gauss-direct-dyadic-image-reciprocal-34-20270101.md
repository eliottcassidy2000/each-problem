# Direct dyadic image bank: reciprocal mass <34
2027-01-01. Independent paper proof and exact arithmetic replay; not a Lean build.

Source: Plasma L683 [O3dFundamental](https://github.com/plasma-ai/collatz/blob/71b53079bf1e9524b1e8b6272414136e5109a76c/lean/Collatz/SpinePotential/L683_GarciaTalFloor/O3dFundamental.lean), [CensusAssembly](https://github.com/plasma-ai/collatz/blob/71b53079bf1e9524b1e8b6272414136e5109a76c/lean/Collatz/SpinePotential/L683_GarciaTalFloor/CensusAssembly.lean), [Dyadic](https://github.com/plasma-ai/collatz/blob/71b53079bf1e9524b1e8b6272414136e5109a76c/lean/Collatz/SpinePotential/L683_GarciaTalFloor/Dyadic.lean). Heraclitus's bound <1842 uses the raw 2(j+1) translated-residual census. In the dyadic shell itself neither translation pigeonhole is needed.

## Theorem
Let S be a set of positive integers pairwise free of synchronous collisions for the shortcut map T (even n/2, odd (3n+1)/2). Then sum_{n in S} 1/n < 34.

For j>=0, put F=S intersect [2^j,2^(j+1)). The physical interval contains exactly one representative of every residue mod 2^j. The source's parity-word injection extends to this interval by its own shift identity (or the affine congruence). Hence there are exactly binom(j,q) starts of odd count q in the *whole* shell. Since S is collision-free, T^j is injective on F, not only on a fixed-q slice.

For q odd steps at positions i_1<...<i_q, zero-indexed, the affine carry C_j=sum_{r=1}^q 2^i_r 3^(q-r). For fixed q it is largest when i_r=j-q+r-1. Consequently C_j/2^j <= (3/2)^q-1. Since n<2^(j+1), the image T^j(n)<2*3^q+(3/2)^q-1 (indeed use the integer bound n<=2^(j+1)-1). If q<=k, its positive integral image is at most M_k=2*3^k+floor(3^k/2^k)-1. The low-rank part of F therefore has at most M_k points. The high-count part has at most the literal binomial tail. Thus

 B_j = min(2^j, min_{0<=k<=j} [M_k + sum_{q=k+1}^j binom(j,q)])
 |F| <= B_j, and sum_{n in F} 1/n <= B_j/2^j.

For j>=500 choose k=floor(3j/5). The high tail normalized by 2^j is <=exp(-j/50) by Hoeffding (or cosh mgf <= exp(t^2/8)). The image term <=3*(3^(3/5)/2)^j <=3*(97/100)^j (raise to fifth power). Also exp(-1/50)<=50/51. Thus the remaining sum is bounded by 51*(50/51)^500 +100*(97/100)^500.

Exact finite arithmetic below gives sum_{j<500} B_j/2^j = 33.573006...; the tail bound is about .002579865. The total <34, with no asymptotic orbit-density premise.

```js
let row=[1n], num=0n;
const J=500;
for(let j=0;j<J;j++){
 const total=1n<<BigInt(j); let tail=total,best=total,p=1n;
 for(let k=0;k<=j;k++){
  tail-=row[k];
  const val=tail+2n*p+(p>>BigInt(k))-1n;
  if(val<best)best=val; p*=3n;
 }
 num+=best<<BigInt(J-1-j);
 const next=Array(j+2).fill(0n);
 row.forEach((v,k)=>{next[k]+=v;next[k+1]+=v});
 row=next;
}
const den=1n<<499n;
const a=50n**500n,b=51n**499n,c=97n**500n,d=100n**499n;
if(!(27n*100n**5n<32n*97n**5n))throw Error("base");
if(!(num*b*d+den*(a*d+c*b)<34n*den*b*d))throw Error("bound");
console.log(Number(num*1000000n/den)/1e6);
```

The same argument works in [b*2^j,(b+1)*2^j) with upper image (b+1)*3^k+floor((3/2)^k)-1. The direct collision test is stronger than counting residual pairs separately. This applies to any phase-minimum bank whose claimed pairwise synchronous collision-freeness is established, including Heraclitus's two-sided bank conditional on its divergent component. It does not establish that such a component cannot exist, nor Collatz convergence.

Archive cross-links: [dyadic octahedral height shells](https://github.com/eliottcassidy2000/math/commit/600f80035b28bf88afe72adc32c5eb6aa161b9e5), [exact Poisson-binomial wheel thinning](https://github.com/eliottcassidy2000/math/commit/592417764730d9f68a13ad95f8375a0f3c44922b), [marked tournament endpoint ports](https://github.com/eliottcassidy2000/math/commit/91af23149a5013ce83e12a02ebdfd53924e7a289). Exact physical shell, count distribution, and image injectivity are different registers.
