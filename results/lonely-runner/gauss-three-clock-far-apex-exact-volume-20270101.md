# Three-clock far-apex limit and exact 165-template comparison

Extends [the exact two-clock source](https://github.com/eliottcassidy2000/each-problem/commit/04c75e2034ff4ea67f11cadc91922bdb9552a473), with the same definitions of unique missing sector, apex mark m_u, correction Delta_1=m_1-p_1/7, and intra-quadratic residual m_1-(m_1+m_2+m_4)/3.

## General radix coupling
Use speeds sum_(j=0)^(d-1) a_j M^j with fixed integer coefficients. For a uniform t, write its first d-1 base-M digits J_0,...,J_(d-2) and last tail x_(d-1)={M^(d-1)t}. They are independent uniform digits and uniform tail. The actual clocks x_j={M^j t}=(J_j+x_(j+1))/M. Replace x_j by (J_j+U_j)/M for j<d-1 using independent uniform U_j; leave x_(d-1) unchanged. This yields independent uniform d-torus coordinates with coordinate errors strictly below 1/M, last zero. A marked linear form's sector can differ only within (sum_(j<d-1)|a_j|)/M of one of the seven walls; its independent-torus value is uniform mod 1 for every nonzero integral form. Hence ANY Boolean predicate of the marked bank differs in probability by at most
  (14/M) sum_forms sum_(j<d-1)|a_j|.
This is an actual coupling, no assumed phase independence at finite height. It extends immediately to mixed radix M_j with individual errors 1/M_j. Forms of full rank are not required.

## Exact three-clock bank
Take a in {0,1,2}, b,c in {0,1}, speed a+bM+cM². Order by c,b,a. As before the 0 form is fixed core, choose seven previous nonzero forms and the apex at index 8 through 11 (zero-based). There are 165 templates. The sum of |a|+|b| over all 12 forms is 18, so every event has error <=252/M.

An exact volume arrangement (algorithm below) gives 123,480 nonempty integration cells and 17,150 distinct marked sector words. The common denominator is 48*84³=28,449,792. Among these 165 templates:
- max Delta_1/p_1 = 6887/46459 ≈ .14823823 (three ties);
- max intra-quadratic residual = 29/882 ≈ .03287982 (same three ties);
- max actual post-apex full-cover mass = 137/1029 ≈ .13313897 (three ties);
- max plateau p_0+p_1/7 = 249/2401.
All are below the corresponding two-clock archive maximum. This is an exact negative result for this specific genuine three-clock bank; it does NOT say higher-dimensional scales can never improve the far-apex packet.

One max-ratio template is apex index 10 (1,1,1) and core indices [0,1,2,4,5,6,7,9]. In index order the forms are
  000,100,200,010,110,210,001,101,201,011,111,211.
The p_0,...,p_6 probabilities are (1291/24696,6637/24696,737/2058,527/2352,1313/16464,811/49392,31/49392).
The m_1,...,m_6 are (23/294,143/5488,995/24696,523/16464,1349/49392,445/16464).

## Why the exact volume computation works
For any c=1 form the z wall is z=k/7-a*x-b*y. Project pairwise z-wall intersections (including z=0,1) into the x,y square, and include walls from c=0 forms. The nonvertical projected lines have y=k/7-A*x, A in [-2,2]. Their pair intersections, boundary intersections and all vertical projected lines have x denominator dividing 7*d for d=1,2,3,4. Thus divide x into 84 equal intervals; the y-order is fixed on each. Between any two consecutive y walls, z-wall order is fixed throughout. The integrand z-width is affine in x,y; integrating in y is exactly width_y times the z-width at the y midpoint. That expression is quadratic in x, so Simpson's rule on each x interval is EXACT. All arithmetic is in integer lifted coordinates, as follows. Sector marks are evaluated in the interior midpoint of the cell, never inferred from a point sample.

```js
const G=84,den=48*G**3;
let forms=[];for(let c=0;c<2;c++)for(let b=0;b<2;b++)for(let a=0;a<3;a++)forms.push([a,b,c]);
let yw=[];for(let A=-2;A<=2;A++)for(let k=-14;k<=21;k++)yw.push([A,k]);
let zw=[];for(let a=0;a<=2;a++)for(let b=0;b<=1;b++)for(let k=0;k<=28;k++)zw.push([a,b,k]);
const Y=(f,X)=>f[1]*(2*G/7)-f[0]*X;
const Z=(f,X,l,r)=>f[2]*(4*G/7)-2*f[0]*X-f[1]*(Y(l,X)+Y(r,X));
let index=new Map,volume=0,ncells=0;
for(let i=0;i<G;i++){
 let X=2*i+1,ys=yw.filter(f=>Y(f,X)>0&&Y(f,X)<2*G).concat([[0,0],[0,7]]).sort((a,b)=>Y(a,X)-Y(b,X));
 for(let j=1;j<ys.length;j++){
  let l=ys[j-1],r=ys[j];if(Y(l,X)===Y(r,X))continue;
  let zz=zw.filter(f=>Z(f,X,l,r)>0&&Z(f,X,l,r)<4*G).concat([[0,0,0],[0,0,7]]).sort((a,b)=>Z(a,X,l,r)-Z(b,X,l,r));
  for(let k=1;k<zz.length;k++){
   let u=zz[k-1],v=zz[k];if(Z(u,X,l,r)===Z(v,X,l,r))continue;
   let weight=0;
   for(let dx=-1;dx<=1;dx++){let xx=X+dx,w=(Y(r,xx)-Y(l,xx))*(Z(v,xx,l,r)-Z(u,xx,l,r));if(w<0)throw Error("cross");weight+=(dx===0?4:1)*w}
   let key=0,m=1;
   for(let [a,b,c] of forms){let value=4*a*X+2*b*(Y(l,X)+Y(r,X))+c*(Z(u,X,l,r)+Z(v,X,l,r));let sector=Math.floor(7*(value%(8*G))/(8*G));key+=m*sector;m*=7}
   index.set(key,(index.get(key)||0)+weight);volume+=weight;ncells++
  }
 }
}
if(volume!==den||ncells!==123480||index.size!==17150)throw Error('volume audit');
let templates=[];
for(let ap=8;ap<12;ap++)for(let mask=0;mask<1<<(ap-1);mask++){
 let bits=0;for(let z=mask;z;z&=z-1)bits++;
 if(bits===7)templates.push({ap,members:[0,...Array.from({length:ap-1},(_,i)=>i+1).filter((_,i)=>mask>>i&1)],p:Array(7).fill(0),hit:Array(7).fill(0)})
}
for(let [key,w] of index){
 let word=[];for(let f of forms){word.push(key%7);key=Math.floor(key/7)}
 for(let t of templates){
  let bits=0;for(let i of t.members)bits|=1<<word[i];
  let miss=(~bits)&126,c=0;for(let z=miss;z;z&=z-1)c++;
  t.p[c]+=w;
  if(c===1){let s=Math.log2(miss),ap=word[t.ap];for(let u=1;u<=6;u++)if(ap===u*s%7)t.hit[u]+=w}
 }
}
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const f=(a,b)=>{let d=gcd(a,b);return [a/d,b/d]};
const ratio=templates.reduce((a,b)=>a.hit[1]*b.p[1]>=b.hit[1]*a.p[1]?a:b);
const cover=Math.max(...templates.map(t=>t.p[0]+t.hit[1]));
const res=Math.max(...templates.map(t=>2*t.hit[1]-t.hit[2]-t.hit[4]));
const plateau=Math.max(...templates.map(t=>7*t.p[0]+t.p[1]));
console.log(f(7*ratio.hit[1]-ratio.p[1],7*ratio.p[1]),f(cover,den),f(res,3*den),f(plateau,7*den));
```

Archive lenses: [shared phase order](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54018), [literal overlap weight](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0), [fractional-base fibers](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354). The extra independent fast coordinate does not by itself enlarge the residual; the actual coefficients determine the shared wall geometry.
