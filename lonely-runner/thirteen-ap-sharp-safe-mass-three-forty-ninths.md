# Sharp nontight thirteen-term AP safe mass is 3/49

For primitive positive a,d, the strict safe mass at threshold 1/14 of {a,a+d,...,a+12d} is zero at (1,1), and at least 3/49 everywhere else. Equality among nontight rows holds exactly at (2,1). Thus arbitrary dilation gives precisely {2k,3k,...,14k} for the positive minimum. This strengthens the [middle-runner tent](https://github.com/eliottcassidy2000/each-problem/commit/65fbda4900a10c2443a389c99aaad192cd69a292) by taking exact asymmetric sections of three disjoint diamonds.

Put b=a+6d and A=a+12d. Write u=dt and w=bt modulo one. The physical phases are w+j u, |j|≤6. The torus contains three strictly safe diamonds:

    ||w−1/2||+6||u|| < 3/7;
    ||w−1/4||+6||u−1/2|| < 5/28;
    ||w−3/4||+6||u−1/2|| < 5/28.

The first places every phase close enough to 1/2. In the other two, the reference phases at u=1/2 alternate between 1/4 and 3/4, so the clearance margin is 1/4−1/14. The diamonds are disjoint by their u bands or, for the last two, their w bands.

For a diamond of size c anchored at (u_*,w_*), index the b center times t_j=(j+w_*)/b and signed u offsets u_j=dt_j−u_* modulo one. The section lies in the cell |t−t_j|<1/(2b). There its condition is |bδ|+6|u_j+dδ|<c. Since b>6d, the section length is zero for |u_j|≥c/6; for |u_j|<c/6 its exact length is the even trapezoid
    g(u)=2c/A                         if |u|≤dc/b;
    g(u)=(c−6|u|)(1/A+1/a)           otherwise.
Indeed positive and negative endpoints separately take the smaller of the two wall distances; at |u|=dc/b the binding wall switches. The support, small c, and b>6d also ensure no other u lift enters a section. The b offsets are a shifted uniform grid because gcd(b,d)=1.

The area of this trapezoid is c²/(3b). Its only upward slope jumps are the two ends of support, each of size 6(1/A+1/a). On a shifted midpoint grid of spacing 1/b a convex hinge with jump J can cost at most J/(8b²) in integral minus midpoint quadrature, and concave hinges can only help. Summing actual lengths for one diamond therefore gives at least
    c²/3 − (3/(2b))(1/A+1/a) = c²/3 − 3/(aA).

Adding the three disjoint contributions yields
    m ≥ 97/1176 − 9/(aA).
For aA≥424 this is strictly above 3/49. Below that threshold there are exactly 78 primitive pairs, including the tight pair (1,1). The exact union-of-bad-intervals replay verifies equality at (2,1) only and strict inequality for the other 76.

```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
let cases=0;
for(let a=1;a*a<424;a++)for(let d=1;a*(a+12*d)<424;d++){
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
  else if(49n*safe<3n*L || ((a===2&&d===1) !== (49n*safe===3n*L)))
    throw Error("bound");
  cases++;
}
if(cases!==78)throw Error("case count");

```

Archive comparisons: [circular gap convexity](https://github.com/eliottcassidy2000/math/commit/25f8bbed6532c19ddf8a98015f13574323ab3dce) motivates pricing actual geometric windows rather than counts; [far-element contraction](https://github.com/eliottcassidy2000/math/commit/b496165fe2f5e6fa3c500d45b997319c6a5578c9) suggests separating the infinite regime from a named finite remainder; [Farey interface](https://github.com/eliottcassidy2000/math/commit/ef0827051f330b7bf082adab4c10aa9cf47644a9) keeps the signed binding walls rather than a scalar height. This solves the mass minimization only inside the thirteen-term AP family.
