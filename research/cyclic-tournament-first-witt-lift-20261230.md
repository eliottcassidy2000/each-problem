# First signed Witt lift splits a common binary cyclic kernel at order 21
2026-12-30. Follow-up to the exact stabilizer/rank polynomial https://github.com/eliottcassidy2000/each-problem/commit/998d07fba1a452a9bb1087a61e193c1e2e6fd195.

For odd n, let f(z)=sum_(a in S) z^a in Z_2[z]/(z^n-1) be the adjacency circulant of a cyclic tournament. The polynomial z^n-1 is squarefree mod2, so Hensel CRT splits the ring into unramified factors, one for each monic irreducible mod2 factor h. Evaluation at the Teichmuller root ζ in that factor makes f a scalar whose 2-adic valuation v_h yields an entire Smith block of deg(h) equal exponents (including infinity for actual zero). This follows by multiplication by f=2^v unit in the unramified integer ring. Thus a named integral lift of the binary zero factors is their successive scalar valuations, not just their count.

## Explicit first lift
In any factor with f(ζ)=0 mod2, put e2(z)=sum_(a<b in S) z^(a+b) (exponents modulo n, in any fixed ordering). Unramified Frobenius σ sends ζ to ζ². The elementary identity
  σ(f(ζ)) = f(ζ)^2 - 2 e2(ζ)
gives
  overline(f(ζ)/2)^2 = overline(e2(ζ)).
Indeed divide by 2 and reduce mod2, using f divisible by 2 and Frobenius of the first quotient. In particular v_h(f)>=2 iff both f and e2 vanish on the named root modulo2. Consequently
  number of Smith lines ≥1 = deg gcd(f mod2,z^n−1)
  number of Smith lines ≥2 = deg gcd(f mod2,e2 mod2,z^n−1).
The second exterior symmetric function is precisely the missing signed first carry, determined without any numerical complex eigenvalues. On ordinary rank-zero factors the other member of the reciprocal pair is a 2-adic unit by f(ζ^-1)=-1-f(ζ) for ζ≠1. This complement relation gives no valuation beyond the first.

## Same binary kernel, different integral lift
At n=21 take S={1,2,18,4,5,6,7,8,9,10} and S'={20,19,3,17,5,6,7,13,12,10}. Both have exactly gcd(f,z^21-1)=z^4+z^3+z^2+1 over F2 (bitmask 29). Their next gcds are 1 and z^3+z+1 (mask 11), respectively. Thus same *named* binary zero factors and rank17, but the second tournament has three Smith lines divisible by4 while the first has none. This is stronger than merely a collision of unmarked ranks.

Exact enumeration of all orientations at odd n=3..21 finds this first named-gcd collision at 21 (odd n below 7 also have none). For reproduction:
```js
function deg(x){return x?x.toString(2).length-1:-1}
function mod(a,b){let d=deg(b),e;while((e=deg(a))>=d)a^=b<<BigInt(e-d);return a}
function gcd(a,b){while(b){let t=mod(a,b);a=b;b=t}return a}
for(let n=3;n<=21;n+=2){
 let seen=new Map(),N=(1n<<BigInt(n))|1n,collision=null,m=(n-1)/2;
 for(let u=0;u<1<<m;u++){
  let S=[],f=0n,e=0n;
  for(let j=1;j<=m;j++){
   let a=u>>(j-1)&1?n-j:j;
   for(let s of S)e^=1n<<BigInt((a+s)%n);
   S.push(a);f^=1n<<BigInt(a);
  }
  let g=gcd(f,N),h=gcd(e,g),old=seen.get(g);
  if(old&&old.h!==h&&!collision)collision={g:String(g),one:{S:old.S,h:String(old.h)},two:{S,h:String(h)}};
  if(!old)seen.set(g,{S,h});
 }
 console.log(n,collision);
}
```
The integral lift is not a Hamilton-count or Fermat-prime result. Higher carries can be read by successive Hensel division in the named unramified factors; a compact exterior-function recursion beyond the first quotient remains a separate problem.
