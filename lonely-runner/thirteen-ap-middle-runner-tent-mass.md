# Middle-runner tent gives uniform safe mass 3/98

For primitive positive (a,d) with (a,d)≠(1,1), the strict safe mass at threshold 1/14 of {a,a+d,...,a+12d} is at least 3/98. Dilation does not change mass. This improves the [1/70 outer-runner tent](https://github.com/eliottcassidy2000/math/blob/e0ed71fa2245d5f7d4a339965a8116135a1f265d/research/ramanujan-lrc-thirteen-ap-uniform-safe-mass-one-seventieth.md), but is not asserted sharp.

Put b=a+6d and A=a+12d. At t_j=(j+1/2)/b the middle runner has phase 1/2. The other offsets are j' d t_j for |j'|≤6, so the clearance is at least 1/2−6||d t_j||. Set f(u)=(3/7−6||u||)_+. By the A-Lipschitz property each grid center gives a safe interval of radius f(d t_j)/A, and these intervals are disjoint since 6/(7A)<1/b. Since gcd(b,d)=1 the d t_j form a shifted b-grid. The new tent has integral 3/98 and only two positive slope jumps, of size 6 each. The midpoint hinge estimate loses at most 3/(2b²), so the safe mass is at least (2b/A)(3/98−3/(2b²)). As 2b−A=a, this is at least 3/98 whenever ab≥98.

There are 29 primitive positive parameter pairs with ab<98, including (1,1). The following exact integer interval replay checks their total safe masses. In fact the minimum among the other 28 in this finite bank is 3/49 at (2,1). The uniform theorem's weaker lower bound for unbounded parameters makes no claim about the global extremizer.

```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
let cases=0;
for(let a=1;a*a<98;a++)for(let d=1;a*(a+6*d)<98;d++){
  if(gcd(a,d)!==1)continue;
  const V=Array.from({length:13},(_,i)=>a+i*d);
  let L=1n;
  for(const v of V){const z=14n*BigInt(v);L=L/gcd(L,z)*z}
  const bad=[];
  for(const v of V){
    const z=L/(14n*BigInt(v));
    for(let j=0;j<=v;j++){
      const l=(14n*BigInt(j)-1n)*z,r=(14n*BigInt(j)+1n)*z;
      bad.push([l>0n?l:0n,r<L?r:L]);
    }
  }
  bad.sort((x,y)=>x[0]<y[0]?-1:x[0]>y[0]?1:0);
  let end=0n,safe=0n;
  for(const [l,r] of bad){if(l>end)safe+=l-end;if(r>end)end=r;}
  safe+=L-end;
  if(a===1&&d===1){if(safe!==0n)throw Error("tight");}
  else if(49n*safe<3n*L || (a===2&&d===1&&49n*safe!==3n*L))
    throw Error("bound");
  cases++;
}
if(cases!==29)throw Error("domain");
```

Archive lenses: [interval-locker sweep](https://github.com/eliottcassidy2000/math/commit/84f2ed77adc275adad31d94445bcbd73a5c4e362) gives the finite endpoint control; [rhombic covering optimization](https://github.com/eliottcassidy2000/math/commit/1ad66d3662d542cf186220f3eb5be5fdbad944e9) suggests centering the geometry before bounding the worst displacement; [pair-normalized Pascal budgets](https://github.com/eliottcassidy2000/math/commit/7867ec3aa498c1a68967acccda4676c941193122) contrast a count bound with the literal quadrature margin. No unrestricted Lonely Runner assertion.
