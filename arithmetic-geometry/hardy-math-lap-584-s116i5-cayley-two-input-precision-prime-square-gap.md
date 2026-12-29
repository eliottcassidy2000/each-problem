# Archive transfer 584 (S116i5): exact arithmetic precision at the two Cayley walls

Read the full archived [S116i5 source and output](https://github.com/eliottcassidy2000/math/commit/346eabc8b1df2d53f2e0ecb2dfc89613cc431126). Its consecutive-pair representation n=2a+1, equal-pair representation n=2a, and rapidity λ(n)=log(n)/2 are legitimate coordinates. They do not by themselves imply a primality obstruction or a Chan–Pak quaternion explanation: 2 is prime too, and the logarithmic prime basis is rationally independent but not real-linearly independent. The assertion that addition is opaque in Cayley coordinates is correct as a contrast with the multiplicative formal group, but not as an information-theoretic impossibility. The exact rational law and its local cancellation tariff below replace that analogy.

## 1. Both arithmetic operations are rational in the same Cayley chart

Let C(n)=(n−1)/(n+1). Direct fractional algebra gives

    C(nm) = (x+y)/(1+xy),
    C(n+m) = (1+x+y−3xy)/(3−x−y−xy),
    C(n+1) = (1+x)/(3−x),

where x=C(n),y=C(m). So the successor is a nonuniform translation of rapidity but a literal fractional-linear map. There is no logical uncertainty principle about seeing both operations. The distinction becomes precise if we keep the projective denominator and ask how much *finite* precision arithmetic loses at its base locus.

Over the local ring Z_p with p odd, C is an isometry on projective p-adic points because its matrix has unit determinant 2 (the same determinant argument as the [archived marked Cayley dyadic range reduction](https://github.com/eliottcassidy2000/math/commit/6d39d533ac8c022c98596783a25b3aeb8a6065d1)). For primitive pairs [a:b],[c:d], precision is v_p(ad−bc); it equals valuation of their coordinate difference in a shared unit chart. Addition on homogeneous points is [ad+bc:bd], multiplication [ac:bd]. In the residue-field chart these are undefined respectively at (∞,∞) and (0,∞),(∞,0). Over Z/p^k there are genuine precision issues near these loci, not just a division-by-zero exception.

## 2. Exact intrinsic loss of addition and multiplication

Work first in physical number coordinates, hence also in the odd-p Cayley chart. Let r=v_p(u)>0 and s=v_p(v)>0 be finite. Let g=v_p(u+v), allowing +∞. A perturbation of either input by any amount divisible by p^d for sufficiently large d represents exactly d known bits/digits of local projective precision. In the addition chart x=1/u,y=1/v, set

    t=min(g,r+s);
    intrinsic loss E_add = 2(t−min(r,s)).

This means output projective agreement is at least d−E_add for all such input perturbations, with equality for a single-coordinate perturbation by p^d. In particular unequal valuations cost zero extra digits, equal inverse valuations r=s with excess cancellation g=r+j cost 2 min(j,r), and perfect cancellation costs 2r. The loss is not simply the cancellation common-factor depth t of the homogeneous output [u+v:uv].

Proof: first suppose g<r+s. The output is near infinity, so its unit chart coordinate is uv/(u+v). Perturb only u to u+∆. The exact difference is

    [v²∆]/[(u+v)(u+v+∆)].

Its valuation is d+2s−2g when ∆ has valuation exactly d>g. The corresponding v perturbation gives d+2r−2g. Taking the smaller and using the ultrametric triangle inequality for successive perturbations proves the formula, with a unit perturbation providing equality. If g≥r+s, necessarily r=s, output is in the finite chart 1/u+1/v. Its difference under a u perturbation is −∆/[u(u+∆)], of valuation d−2r. This proves both bound and sharpness, including when u+v=0. Take d>max(r+s,g) for finite g, and d>r+s at perfect cancellation, so valuations and chart are stable. No differential approximation is necessary.

For multiplication near its mixed wall x=u,y=1/v, the exact intrinsic loss is

    E_mult = min(r,s).

When r≥s the finite output chart is u/v, and varying u alone gives valuation d−s; varying v gives valuation d+r−2s≥d−s. If r<s take the reciprocal chart v/u and exchange roles. When one factor reduces to zero and the other to infinity but one inverse valuation is zero, the loss is zero. Away from the listed base loci both operations have polynomial unit-coordinate descriptions, hence no local loss. Thus addition can be either cheaper or exactly twice as expensive as the multiplicative wall even at the same input valuation. For example at u=p^r, v=−p^r+p^(r+j) the addition tariff is 2 min(r,j) while the corresponding product wall tariff is r. For u=v=p^r the addition tariff is zero at odd primes. All of these assertions concern each named input pair and sufficiently fine p-adic scale, not a finite-depth worst-case algorithm when the valuations are unknown.

An elementary exact replay checked 297,976 one- and two-coordinate perturbations on 8,764 base pairs at p=3,5,7,11,13,17,19. Code:
```js
let checks=0,cases=0;
for(let p of [3n,5n,7n,11n,13n,17n,19n]){
 const v=x=>{if(!x)return 100000;let n=0;while(x%p===0n){x/=p;n++}return n};
 const add=(u,v,i)=>i?[u*v,u+v]:[u+v,u*v], prod=(u,v,i)=>i?[v,u]:[u,v];
 const diff=(a,b)=>v(a[0]*b[1]-b[0]*a[1])-v(a[1])-v(b[1]);
 let list=[];
 for(let a=1;a<=8;a++){
  for(let b=1;b<=8;b++)for(let U of [1n,2n,-1n,-2n])for(let V of [1n,2n,-1n,-2n])
   list.push([p**BigInt(a)*U,p**BigInt(b)*V]);
  for(let g=a+1;g<=2*a+5;g++)for(let U of [1n,2n,-1n])
   list.push([p**BigInt(a)*U,-(p**BigInt(a))*U+p**BigInt(g)]);
 }
 for(let [u,w] of list){
  let a=v(u),b=v(w),g=v(u+w),E=2*(Math.min(g,a+b)-Math.min(a,b));
  let d=Math.max(a+b,a,b,g===100000?0:g)+5,z=p**BigInt(d);
  let i=g<a+b,j=a<b,A=add(u,w,i),P=prod(u,w,j);
  if(Math.min(diff(A,add(u+z,w,i)),diff(A,add(u,w+z,i)))!==d-E)throw Error("add");
  if(Math.min(diff(P,prod(u+z,w,j)),diff(P,prod(u,w+z,j)))!==d-Math.min(a,b))throw Error("mult");
  checks+=4;
  for(let D of [0n,1n,2n,-1n])for(let F of [0n,1n,2n,-1n]){
   if(!D&&!F)continue;
   if(diff(A,add(u+D*z,w+F*z,i))<d-E||diff(P,prod(u+D*z,w+F*z,j))<d-Math.min(a,b))
     throw Error("precision");
   checks+=2;
  }
  cases++;
 }
}
console.log(checks,cases);
```

## 3. The archived prime comparison count has a sharp composite gap

Let R(n) count distinct square residues including zero, n odd. The author's claim about the odd Cayley coordinate a=(n−1)/2 becomes a genuine numerical characterization with a quantitative separation:

    (n+1)/2−R(n)=0 exactly for odd prime n≥3,
    (n+1)/2−R(n) ≥ (sqrt(n)−1)/2 for odd composite n,
    equality in the composite bound iff n is the square of a prime.

Proof: pairing ±x always gives R(n)≤(n+1)/2. Odd primes attain equality. If n=p^e with e≥2, the exact decomposition is R(p^e)=φ_Euler(p^e)/2+R(p^(e−2)), since unit squares are a half-size subgroup and nonunit squares are precisely p² times square residues in the smaller modulus. Hence the gap is at least (p−1)p^(e−2)/2. At e=2 it is exactly (p−1)/2. For e≥3 the displayed lower bound is strictly greater than (p^(e/2)−1)/2 (p≥3 and p−1≥√p).

If n=ab with a,b>1 odd coprime, CRT yields R(n)=R(a)R(b)≤(a+1)(b+1)/4. The gap is at least (a−1)(b−1)/4. Write X=a−1,Y=b−1, both at least2; (XY+2)²−4(X+1)(Y+1)=X²Y²−4(X+Y)≥0 because XY≥X+Y and XY≥4. Thus the required square-root lower bound follows; equality here is only possible at X=Y=2, excluded by coprimality. This proves the sharp result. Exact census for all odd n=3..5001 used 6,255,000 square-residue evaluations, with exactly 18 equality composites, all prime squares. The result is an all-order characterization using the entire modular multiplication column, not a fast primality test from an unmarked low-dimensional read. The excess-count deficit retains precisely an arithmetic mark that Cayley rapidity alone does not expose.

## Three archive cross-links

* [Exact marked Cayley dyadic range reduction](https://github.com/eliottcassidy2000/math/commit/6d39d533ac8c022c98596783a25b3aeb8a6065d1) concerns a fixed invertible linear chart rather than a bilinear rational operation with marked base loci. At odd primes the conjugation is an isometry; the actual loss is the intrinsic two-input one above.
* [Coherent p-adic seam determinant tariff and integrated-depth area](https://github.com/eliottcassidy2000/math/commit/b36101f14635469bab0503ed0addcb4d9a47fc04) separates a local depth score from a global product. Our even cancellation-loss ladder is a deterministic two-input instance, not a global absolute-shtuka construction.
* [Three projective denominator walls of Sunrise](https://github.com/eliottcassidy2000/math/commit/1c82841261e3bc9d964d4b76731de8dec826e34d) distinguishes poles from the interior numerator zero. Here the location and simultaneous presence of the two poles determine the exact precision tariff.

The original claimed explanation of 7 and 21 via noncommutativity remains a numerical analogy, not a Hamilton coverage proof. Golden odd-prime basins connect through the square-root congruences, but their Gaussian observation is not the natural-number operation itself. No Goldbach/Collatz/Chan–Pak theorem follows.
