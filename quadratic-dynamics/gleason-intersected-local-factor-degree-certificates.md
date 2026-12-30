# Quadratic critical-period irreducibility by intersecting local factor-degree inventories

**Scope:** explicit all-rational-factor exclusion for Gleason polynomials D_n through n=9, an independently reproducible collection of small cases, not a novelty or all-period irreducibility claim. Follow-up to [Fermat's critical-period Frobenius trace register](https://github.com/eliottcassidy2000/each-problem/commit/af023573f54539140c83373ae13672dc8d260d94). The polynomial here is the SAME characteristic-zero quadratic family for every prime: P_1(c)=c, P_(m+1)=P_m²+c, D_m=P_m/∏_{d|m,d<m}D_d. Do not replace exponent 2 by the odd sieve prime. [Buff–Koch et al., factoring Gleason polynomials modulo 2](https://jtnb.centre-mersenne.org/articles/10.5802/jtnb.1228/) is the known primary binary factorization literature.

## Exact certificates

A rational factor of a monic integer polynomial is monic integral by Gauss's lemma. At each squarefree reduction prime its degree must be the sum of a submultiset of local irreducible factor degrees. Intersect the subset-sum sets across primes. If only 0 and full degree survive, irreducibility follows. Here `d^k` in a degree list means k occurrences of d, NOT an integer power.

```
 n    deg    mod 2 degrees     extra squarefree primes and degree lists
 3      3    3                 none
 4      6    2,4               p=3: 6
 5     15    5^3               p=5: 2,13
 6     27    3,6^4             p=3: 6,8,13; p=7: 2,3,22
 7     63    7^9               p=3: 13,50
 8    120    4^2,8^14          p=3: 22,48,50; p=5: 29,91
 9    252    9^28              p=3: 6,8,34,204
```

For n=6 the binary rule allows every multiple of three. Mod 3 leaves only proper degrees 6 and 21; mod 7 leaves neither. For n=8 mod 3 leaves 48,72, which mod 5 eliminates; in fact the latter already eliminates every binary proper multiple of four. For n=9 the nonzero proper subset sums of {6,8,34,204} contain no multiple of 9. Hence all seven cases are complete rational irreducibility certificates. The obvious linear D_1,D_2 are irrelevant to the search.

## Reproducible exact modular certificate (JavaScript)

Every operation below is integer arithmetic modulo a prime; the displayed cases have small primes and coefficients. Degrees are recovered by distinct-degree gcd factoring, not by assuming an unverified factorization or enumerating roots in huge extensions. The degree sets are then encoded using BigInt.

```js
function audit(p,n){
 const mod=x=>(x%p+p)%p,trim=a=>{while(a.length&&a.at(-1)===0)a.pop();return a};
 const add=(a,b,s=1)=>trim(Array.from({length:Math.max(a.length,b.length)},(_,i)=>mod((a[i]||0)+s*(b[i]||0))));
 const mul=(a,b)=>{let c=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]=mod(c[i+j]+a[i]*b[j]);return trim(c)};
 const inv=a=>{for(let i=1;i<p;i++)if(a*i%p===1)return i;throw Error("inv")};
 const div=(a,b)=>{a=a.slice();let q=Array(Math.max(0,a.length-b.length+1)).fill(0),v=inv(b.at(-1));while(a.length>=b.length){let k=a.length-b.length,x=mod(a.at(-1)*v);q[k]=x;for(let i=0;i<b.length;i++)a[k+i]=mod(a[k+i]-x*b[i]);trim(a)}return [trim(q),a]};
 const gcd=(a,b)=>{while(b.length)[a,b]=[b,div(a,b)[1]];return a.map(x=>mod(x*inv(a.at(-1))))};
 const pow=(a,e,f)=>{let b=[1];while(e){if(e&1)b=div(mul(a,b),f)[1];e>>=1;if(e)a=div(mul(a,a),f)[1]}return b};
 let P=[[]],D=[[]];
 for(let m=1;m<=n;m++){
  P[m]=m===1?[0,1]:add(mul(P[m-1],P[m-1]),[0,1]);let f=P[m];
  for(let j=1;j<m;j++)if(m%j===0){let [q,r]=div(f,D[j]);if(r.length)throw Error("division");f=q}D[m]=f;
 }
 let f=D[n],diff=f.slice(1).map((v,i)=>mod(v*(i+1)));
 if(gcd(f,trim(diff)).length!==1)throw Error("not squarefree");
 let rem=f,x=[0,1],u=x.slice(),degrees=[];
 for(let d=1;2*d<=rem.length-1;d++){
  u=pow(u,p,rem);let a=gcd(rem,add(u,x,-1));
  if(a.length>1){if((a.length-1)%d)throw Error("not d");for(let k=0;k<(a.length-1)/d;k++)degrees.push(d);rem=div(rem,a)[0];if(rem.length>1)u=div(u,rem)[1];else break;}
 }
 if(rem.length>1)degrees.push(rem.length-1);
 if(degrees.reduce((a,b)=>a+b,0)!==f.length-1)throw Error("sum");return degrees;
}
function sums(a){let s=1n;for(let x of a)s|=s<<BigInt(x);return s}
for(let [n,ps] of [[3,[2]],[4,[2,3]],[5,[2,5]],[6,[2,3,7]],[7,[2,3]],[8,[2,3,5]],[9,[2,3]]]){
 let lists=ps.map(p=>audit(p,n)),total=lists[0].reduce((a,b)=>a+b,0),m=lists.map(sums).reduce((a,b)=>a&b);
 if(m!==(1n|(1n<<BigInt(total))))throw Error("proper degree remains");
 console.log(n,lists,total);
}
```

Correctness of distinct-degree procedure: on a squarefree rem, gcd(rem,c^(p^d)−c) isolates irreducible factors with degrees dividing d. All smaller degrees have already been removed, and u is the maintained Frobenius power modulo the current rem. The arithmetic reduction of u after division preserves this invariant. When the remaining degree is smaller than 2d, at most one irreducible factor remains because each has degree at least d. The squarefree and monicity checks prevent loss of degree in reduction.

Three archive lenses: [Monster/Baby six-label and Leech 13 seam](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/monster_baby_zsigmondy_leech_13_seam_20261209.md) separates the additive return and multiplicative clock; [cyclotomic recursion modes](https://github.com/eliottcassidy2000/math/commit/72d71f0d76ed092f7ba59cf67735b1ec3ac0d173) warns that every factor type must be retained rather than just a recurrence order; [Gaussian divisor covariance for A000568](https://github.com/eliottcassidy2000/math/commit/a37e12900dcaeba4eac535ebbacece491f8d1c7c) retains named divisor correlations, whereas here named local subset inventories are intersected. The [divisor symmetry atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/divisor-symmetry-unit-quotient/README.md) also distinguishes a finite quotient mark from a proof in the full arithmetic object. Other periods require new local certificates or a uniform Galois argument, not extrapolation from these cases.
