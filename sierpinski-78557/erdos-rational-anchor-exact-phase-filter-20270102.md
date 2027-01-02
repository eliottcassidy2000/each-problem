# Exact factorization-free phase filter for rational smooth-order anchors

The signed/rational smooth-order argument can be sharpened: a smooth-order divisor of a rational norm need not actually be an active guard. Keep the phase rather than just the prime order. Independently derived the rational-anchor AP construction, in agreement with [Littlewood's concurrent paper](https://github.com/eliottcassidy2000/each-problem/commit/3bf1db006bcf9fda173f289157552a9523c062c9). The additional exact filter below strictly weakens its sufficient gcd condition, with three actual remaining-candidate counterexamples to the necessity of that stronger condition.

Fix odd k>1, finite set Q of primes, rational a/b reduced with b>0 coprime to every q in Q. Call a guard p active at a/b if t=ord_p(2) is Q-smooth, and k 2^n+1=0 mod p for n=a/b mod t. Let U=(-k)^b 2^max(a,0), V=2^max(-a,0). They are coprime at every odd guard, and U/V is not a root of unity. Set N=|U-V|. If N=1 the anchor is clean. Otherwise put E=product over q in Q of q^floor(log_q N), computed by integer powers. Then define
```
G=gcd(N,2^E-1),
r=a*b^(-1) modulo E,
J=gcd(G,k*2^r+1).
```
All modular powers are computed modulo N or G, never as huge integers.

**Exact equivalence:** J=1 iff there are no Q-smooth active guards at the rational anchor. In one direction, any active guard satisfies 2^(bn-a)=1 mod p, and (-k)^b=2^(-bn), hence p divides U-V. Its order t divides p-1<N, hence divides E, so p divides G and the rational phase r agrees mod t. Conversely, any prime dividing J has t|E, is of Q-smooth order, and actually divides the term at r. This is not just the assertion that p divides the norm; raising k to b can kill a nontrivial coset in the multiplicative group even when b is invertible on <2>. The additional gcd removes exactly that loss and requires no factorization of N or G.

## Rational anchor compiler for arbitrary finite difference bank

Let I be any finite set of integer offsets with positive differences d=|i-j| all Q-smooth. Choose H=1+D*bitlength(max(|U|,V)) with D=max difference (singleton trivial), M=(product q in Q)^H, and r>0 sufficiently large with br congruent to a mod M that all exponents r+iM are positive. If J=1, the numbers k2^(r+iM)+1 are pairwise coprime. Indeed a common odd prime p has t|dM and p divides U^d-V^d, because t divides d(b(r+iM)-a). As this latter integer is nonzero, p<=|U^d-V^d|<2^H, so t<p<2^H and all its prime-power exponents are <=H. Thus t|M; the two exponents have the rational anchor phase modulo t, contradicting J=1. This proves the AP case I={0,...,B} when Q contains every prime <=B and also arbitrary finite sparse offset sets with Q-smooth differences. If J>1, any M divisible by the order of its particular active guard makes all positions fail pairwise coprimality. The exact test therefore characterizes the rational anchor's universal saturated-step compiler, not all possible progressions.

More generally a guard with phase n and Q-smooth order t has relative defect order d=t/gcd(t,bn-a). Since U/V=2^(a-bn) mod p, p divides the homogeneous cyclotomic norm Phi_d(U,V) and has exact order d in this rational quotient. For fixed d the entire bank across *all* Q-smooth or mixed orders is finite (regardless of Q if b and n are fixed as above). This is the finite arithmetic collar of any rational spine, complementary to Euclid's rational first-off-child obstruction. It does not show that the compact set of surviving addresses has a rational point.

## Exact examples

The following stronger-screen failures are actual clean rational anchors. For each, G>1 but J=1; the sole indicated smooth-order prime was spuriously introduced by the bth-power operation. The last two columns are the actual phase and the nonzero value of k2^r+1 modulo that prime.

| k | a/b | Q | G | ord(2) | r mod ord | residue |
|---|---|---|---|---|---|---|
|22699|178/7|2,3,5|631|45|19|611|
|55459|-142/11|2,3,5|331|30|28|212|
|67607|31/5|2,3|641|64|19|285|

These yield five/six-term AP packs by the new exact filter, not a larger record than previously established signed smooth anchors. Independently located the following five ordinary strong-filter fractional anchors for Q=primes <=100, giving 101-term AP packs, before seeing the concurrent Littlewood list: (k,a,b)=(21181,4,101),(22699,26,107),(24737,11,101),(55459,-10,101),(67607,-89,101). All G=1. The first four overlap the concurrent construction in method, not its exact list; the fifth agrees literally. Neither finite search proves uniformity in B.

## Reproducible exact arithmetic
```js
function gcd(a,b){while(b){[a,b]=[b,a%b]}return a<0n?-a:a}
function pow(a,b,m){let z=1n;while(b){if(b&1n)z=z*a%m;a=a*a%m;b>>=1n}return z}
function eg(a,b){if(!b)return[a,1n,0n];let[g,x,y]=eg(b,a%b);return[g,y,x-a/b*y]}
function mod(a,m){return(a%m+m)%m}
function gate(k,a,b,Q){
 let U=(-k)**b*2n**(a>0n?a:0n),V=2n**(a<0n?-a:0n),N=U-V;
 if(N<0n)N=-N;
 if(N===1n)return [1n,1n];
 let E=1n;for(let q of Q){let e=1n;while(e*q<=N)e*=q;E*=e}
 let G=gcd(N,pow(2n,E,N)-1n);
 if(G===1n)return [1n,1n];
 let r=mod(a*eg(b,E)[1],E);
 return [G,gcd(G,k*pow(2n,r,G)+1n)];
}
let examples=[[22699n,178n,7n,[2n,3n,5n],631n],
[55459n,-142n,11n,[2n,3n,5n],331n],
[67607n,31n,5n,[2n,3n],641n]];
for(let [k,a,b,Q,g] of examples){let [G,J]=gate(k,a,b,Q);if(G!==g||J!==1n)throw Error("phase filter")}
let qs=Array.from({length:99},(_,i)=>i+2).filter(q=>{for(let j=2;j*j<=q;j++)if(q%j===0)return false;return true}).map(BigInt);
for(let [k,a,b] of [[21181,4,101],[22699,26,107],[24737,11,101],[55459,-10,101],[67607,-89,101]].map(x=>x.map(BigInt))){
 let [G,J]=gate(k,a,b,qs);if(G!==1n||J!==1n)throw Error("fractional anchor")
}
let checked=0,pairs=0,elig=0,strict=0;
for(let k=3n;k<=51n;k+=2n)for(let b of [1n,5n,7n])for(let a=-4n;a<=4n;a++) {
 let [G,J]=gate(k,a,b,[2n,3n]);checked++;
 if(J!==1n)continue;
 if(G!==1n)strict++;
 elig++;
 let U=(-k)**b*2n**(a>0n?a:0n),V=2n**(a<0n?-a:0n);
 let H=4*Math.max((U<0n?-U:U).toString(2).length,V.toString(2).length)+1;
 let M=6n**BigInt(H),r=mod(a*eg(b,M)[1],M);if(r===0n)r=M;
 for(let i=0;i<5;i++)for(let j=i+1;j<5;j++){
  let d=BigInt(j-i),D=U**d-V**d;D=D<0n?-D:D;
  let g=gcd(D,1n+k*pow(2n,r+BigInt(i)*M,D)),h=gcd(D,1n+k*pow(2n,r+BigInt(j)*M,D));
  if(gcd(g,h)!==1n)throw Error("common prime");pairs++;
 }
}
console.log({checked,pairs,elig,strict});
```

Three source lenses: [ramified Pisano attachment](https://github.com/eliottcassidy2000/math/commit/94f5716c76a1056590bd70acd8cefc15f41654f2) separates actual coherent sign from a larger invariant orbit bank; [c-lift sieve](https://github.com/eliottcassidy2000/math/commit/abc366678e7755a8943aa940afa50494fa5239b4) retains the labeled lift phase; [two-color cusp formal lift](https://github.com/eliottcassidy2000/math/commit/6f2947ecc06ff4cff07d2519a645dde41cce9272) distinguishes all finite formal payments from global termination. The same separation is essential here: the exact rational-anchor test can certify selected finite arithmetic progressions, but it neither proves existence at every B nor supplies a prime witness for any of the five unresolved multipliers.
