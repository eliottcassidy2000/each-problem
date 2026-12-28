# Fermat eighth-turn norm fibers and exact primitive null-cone sheets

Corpus pass 52, chunk 35. The source's normalized Gaussian eighth turn exists for composite Fermat numbers as well as primes. This proves an exact criterion detecting the difference by *physical norm-fiber incidence*, not convergence of Collatz or a bound on Fermat prime indices.

Let m=F_j=2^(2^j)+1, j≥2. Set ζ=2^(2^(j−2)), ι=ζ². Then ζ⁴=−1, ι²=−1 and ζ is a square in Z/m (for j≥3 use 2^(2^(j−3)); for j=2 use 6 mod17). For any divisor prime p of m, ζ has exact order eight, so ζ^k−1 is a unit for 1≤k≤7. These same properties hold in any odd ring Z/m with such a square ζ.

The split Gaussian coordinates u=a+ιb, v=a−ιb are a literal bijection (determinant −2ι a unit); a²+b²=uv. The normalized eighth turn acts by (u,v)↦(ζu,ζ^−1v), and conjugation swaps u,v. These generate an order-16 dihedral action, with every nonidentity rotation fixed only at (0,0).

## Exact colored norm-fiber census

Write m=∏p^e, c∈Z/m. For a prime power Q=p^e and h=min(v_p(c),e), the number N_Q(c) of ordered pairs uv=c is
- (h+1)φ(Q), if h<e;
- e φ(Q)+Q, if h=e.

Indeed for h<e each valuation j=0,…,h of u contributes (φ(Q)/p^j)·p^j=φ(Q). In the zero case all e nonzero u-valuation classes contribute the same, and u=0 gives Q choices. CRT multiplies these counts, N_m(c)=∏N_Q(c).

Let R_m(c)=# {v mod m : v²=c}. It too multiplies by CRT; locally for h<e there are 2p^(h/2) roots if h is even and its unit part is a square mod p, otherwise zero. At h=e there are p^floor(e/2) roots. Each of the eight reflections has precisely R_m(c) fixed vectors in the fiber: its equation is u=ζ^k v, hence uv=ζ^k v², and ζ is itself a square. Applying Burnside gives the full orbit count

**O_m(c) = [N_m(c)+8R_m(c)+7·1[c=0]]/16.**

The reflection-fixed sets for different axes intersect only at zero because ζ^k−1 is a unit. Thus apart from the origin all stabilizers are trivial or one reflection. In particular, on *unit norm* c, the orbit count is φ(m)/16 plus 2^(ω(m)−1) if c is a square in every prime-power slot, and φ(m)/16 otherwise. This distinguishes the physical phase fibers that the bare identity ζ⁸=1 cannot read.

## Fermat primality equivalent to a single primitive null-cone sheet type

Call (u,v) primitive if gcd(u,v,m)=1. In each prime-power slot of a primitive zero norm uv=0, exactly one coordinate is a unit and the other is zero. Therefore the null cone has 2^ω(m) oriented primitive sheets, each of size φ(m). The rotor preserves every sheet; reflection exchanges a sheet with its bitwise complement. There are 2^(ω(m)−1) unoriented sheet types. There is exactly one type iff m is a prime power. On this primitive null locus the action is free even under reflections, so its orbit count is 2^ω(m) φ(m)/16.

A Fermat number j≥2 cannot be a nontrivial prime power: if F_j=p^e and e has an odd divisor d>1, write p^e=A^d and divide A^d−1=2^(2^j) by A−1; the odd factor 1+A+…+A^(d−1)>1 is impossible. If e has no odd divisor and e>1, A=p^(e/2) yields (A−1)(A+1)=2^(2^j), forcing the two adjacent even powers of two to be 2,4, hence A=3 and F_j=9, impossible. Thus **F_j is prime iff its normalized eighth-turn primitive null cone has one unoriented sheet type**. Equivalently N_m(0)=2m−1 iff m is prime, for any m here: for e>1, eφ(p^e)+p^e>2p^e−1, and (2a−1)(2b−1)>2ab−1 for a,b>1. This is a literal finite criterion, not a proof there are five indices.

At the known composite F_5=641·6700417=4294967297 (both primalities verified by trial division), N_m(0)=17,166,467,073 versus the prime-model 8,589,934,593. Its squarefree null count gives O_m(0)=1,072,904,193. The primitive null cone has four oriented sheets or two unoriented types, with 1,072,066,560 free orbits. The whole ring contains zero divisors; counting only unit norms would miss these sheets.

On the odd modular multiplication wedge the same turn transforms (2ab,a²−b²) into (a²−b²,−2ab), retaining norm but not the bare multiplication residue. The ordinary D8 sign/swap wedge and the normalized D16 action are different: distinct norm sheet types cannot be equated by a scalar rotation. This connects the [eighth-wedge archive](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/micro_macro_descent_atlas_20261205/THE-EIGHTH-WEDGE-AND-THE-CUBIC-COLLATZ-COORDINATE.md), [Eisenstein split](https://github.com/eliottcassidy2000/math/commit/50af0ab0d93cfa406e001b8a82a7505dc54f6e4e), and [split/ramified/inert classes](https://github.com/eliottcassidy2000/math/commit/a257763a97eea094c81680e039379ffbc7a950a1). The peer's recent glued Paley-torus translation modules likewise distinguish a named sheet decomposition from rank alone. A proof of exactly five Fermat primes would still require a uniform mechanism producing multiple sheet types for every j≥5.

## Exact replay: 2,165 fiber checks, 177,659 explicit orbits

```js
let checked=0,orbitChecks=0;
function pow(a,k,m){let r=1;while(k){if(k&1)r=r*a%m;a=a*a%m;k>>=1}return r}
for(const [m,fs] of [[17,[[17,1]]],[97,[[97,1]]],[113,[[113,1]]],[289,[[17,2]]],[1649,[[17,1],[97,1]]]]){
 let z=2;while(pow(z,4,m)!==m-1)z++;
 let inv=pow(z,7,m),cnt=new Uint32Array(m),orb=new Uint32Array(m),rt=new Uint32Array(m),seen=new Uint8Array(m*m);
 for(let u=0;u<m;u++){rt[u*u%m]++;for(let v=0;v<m;v++){
  let c=u*v%m;cnt[c]++;let i=u*m+v;if(seen[i])continue;orb[c]++;
  let a=u,b=v;for(let k=0;k<8;k++){seen[a*m+b]=1;seen[b*m+a]=1;a=a*z%m;b=b*inv%m;}orbitChecks++;
 }}
 for(let c=0;c<m;c++){
  let pred=1;for(let [p,e] of fs){let Q=p**e,h=0,x=c%Q;while(h<e&&x%p===0){h++;x/=p}let phi=Q-Q/p;pred*=h===e?e*phi+Q:(h+1)*phi}
  if(cnt[c]!==pred||16*orb[c]!==pred+8*rt[c]+(c===0?7:0))throw Error('orbit');
  checked++
 }
}
console.log(checked,orbitChecks);
```
