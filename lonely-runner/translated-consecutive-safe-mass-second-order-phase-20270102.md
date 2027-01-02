# Translated consecutive 13-speed bank: sharp safe-mass minimum and a second-order phase law

Chronological transfer 2560, [actual S39 source](https://github.com/eliottcassidy2000/math/commit/e4ad39445968046133630f78d8fef5346c534883). Its finite experiments correctly distinguish translation-invariant additive energy from absolute-speed coverage, but the claim that only dilated consecutive speeds have zero safe measure is false (the later Goddyn–Wong bank {1,...,11,13,24} is also tight). We prove a sharp statement on the specific translated consecutive family, with a two-dimensional phase law. This concerns safe measure, not merely the already studied maximum clearance.

Let S_a={a,a+1,...,a+12}, integer a>=1, let mu(a) be the measure of t with ||st||>=1/14 for all s in S_a. Define the torus safe-fiber region Q={(t,y):||y+j t||>=1/14, j=0,...,12}. Thus mu(a) is its physical section y=a t mod1. Write B_2(x)=x^2-x+1/6 for x in [0,1], periodically continued.

## 1. Exact moving-endpoint formula, with no first-order term

Partition t at all pairwise endpoint intersections, including boundary wrap points. These are contained in (14d)^(-1)Z for 1<=d<=12 (endpoint differences are 0,+/-1/7 and individual endpoints cross the seam at +/-1/14). In each open t-cell [l,r], the safe y-fiber is a disjoint union of intervals [u(t),v(t)], endpoints of the form C-j*t, j in {0,...,12}; artificial cut at y=0 or1 has j=0. These intervals are found by midpoint testing because all literal endpoint orders are fixed in the cell.

For one interval the indicator of the physical section (away from endpoints) equals v-u + {a t-v(t)}-{a t-u(t)}. Integrating gives exactly
integral_l^r (v-u) dt
+ [ B_2({a t-v(t)})/(2(a+j_v)) - B_2({a t-u(t)})/(2(a+j_u)) ]_l^r.

Summing all cells yields mu(a)=Area(Q)+sum of these signed endpoint differences. Crucially the terms with coefficients 1/(2a) cancel EXACTLY: at each internal knot the signed boundary measures of the two limiting fibers coincide (an interval can collapse, split at a seam, or merge, but oppositely signed coincident endpoints cancel). This can also be seen from L1 continuity of the section as a union of finitely many moving arcs; boundary jump measures of the coincident limiting indicators agree. At t=0,1 the fibers match on the circle and a is integral. Since B_2 is continuous and periodic, the seam cancels as well.

Let L=14*lcm(1,...,12)=388080. Scale every knot and intercept by L. Define integer K_j(a) by summing for endpoints of slope -j, upper sign + and lower sign -, the differences of z(z-L) between the scaled right and left t-knots, where z=((a+j)T-C) mod L for scaled t=T and intercept C. The constants 1/6 cancel in each difference. We have the exact formula
mu(a)=Area(Q)+(1/(2L^2)) sum_{j=0}^{12} K_j(a)/(a+j), with sum_j K_j(a)=0.
Each K_j is periodic in a mod L. Equivalently
mu(a)=Area(Q)-(1/(2L^2)) sum_j j*K_j(a)/(a(a+j)).
Thus the first correction is order 1/a^2, not 1/a. Along every residue class modulo L, a^2(mu(a)-Area(Q)) tends to the explicit rational number -sum_j j K_j/(2L^2). It need not vanish. This is a moving-endpoint version of the earlier rational-frequency collision analysis, and involves no independent sampling of physical t.

## 2. Exact area, uniform error, sharp minimum

Literal cell compiler gives 260 t-cells (after removing duplicate knots), 272 safe y-interval pieces, and
Area(Q)=8599/67914=0.1266160143711164...
The sum of the two endpoint slope magnitudes over all pieces is 3264. Since the range of B_2 is 1/4, after subtracting 1/a from each reciprocal coefficient the absolute error is at most sum of endpoint slopes/(8a^2)=408/a^2. Consequently for a>=81 the safe mass is strictly greater than 3/49. Direct exact interval integration for every a=1,...,80 verifies:
mu(1)=0, mu(2)=3/49, and mu(a)>3/49 for 3<=a<=80.
Thus the unique least safe measure among all strictly positive translates a>=2 is exactly 3/49, attained at a=2.

Some exact values:
a=3:41/420; a=4:731/5880; a=5:3779/28560; a=15:2652451/22604400; a=29:23420012117/188638464560.
The limiting second-order coefficient along a=0 mod L is 80723/48510; along a=1 mod L it is -233444/56595. Even far up the translation ray identical additive energy (1469) therefore does not imply identical safe measure or even a collapse to an exactly constant limiting value.

## 3. Reproducible exact cell measure and independent check

```js
const k=13,L=388080,breaks=new Set([0,L]);
for(let d=1;d<k;d++)for(let i=0;i<d;i++)for(let h of [0,1,-1,2,-2]){
  let x=(L/d)*(14*i+h)/14;if(x>=0&&x<=L)breaks.add(x);
}
const xs=[...breaks].sort((a,b)=>a-b),seg=[];
let area=0n,w=0;
for(let h=0;h<xs.length-1;h++){
  let l=xs[h],r=xs[h+1],mid=l+r,E=[{v:0,C:0,j:0},{v:2*L,C:L,j:0}];
  for(let j=0;j<k;j++)for(let s of [-1,1]){
    let v=((-j*mid+s*2*L/14)%(2*L)+2*L)%(2*L);
    E.push({v,C:(v+j*mid)/2,j});
  }
  E.sort((a,b)=>a.v-b.v);
  for(let i=0;i<E.length-1;i++){
    let u=E[i],v=E[i+1];if(u.v===v.v)continue;
    let y=u.v+v.v,ok=true;
    for(let j=0;j<k;j++){let z=(y+2*j*mid)%(4*L);if(14*Math.min(z,4*L-z)<4*L){ok=false;break}}
    if(ok){seg.push({l,r,u,v});w+=u.j+v.j;
      area+=BigInt(r-l)*BigInt(2*(v.C-u.C)-(v.j-u.j)*(l+r));}
  }
}
const den=2n*BigInt(L)**2n;
if(xs.length!==261||seg.length!==272||w!==3264||area*67914n!==8599n*den)throw Error("area");
function gcd(a,b){while(b)[a,b]=[b,a%b];return a<0n?-a:a}
const lcm=(a,b)=>a/gcd(a,b)*b;
function ex(a){
  let K=Array(k).fill(0n);
  for(let {l,r,u,v} of seg)for(let [w,sign] of [[u,-1n],[v,1n]]){
    let B=t=>{let z=(BigInt(a+w.j)*BigInt(t)-BigInt(w.C))%BigInt(L);if(z<0n)z+=BigInt(L);return z*(z-BigInt(L))};
    K[w.j]+=sign*(B(r)-B(l));
  }
  if(K.reduce((x,y)=>x+y,0n)!==0n)throw Error("seam");
  let D=1n;for(let j=0;j<k;j++)D=lcm(D,BigInt(a+j));
  return [area*D+K.reduce((s,x,j)=>s+x*(D/BigInt(a+j)),0n),den*D];
}
function direct(a){
  let S=Array.from({length:13},(_,j)=>BigInt(a+j)),D=14n*S.reduce(lcm,1n),P=new Set([0n,D]);
  for(let s of S){let step=D/(14n*s);for(let j=0n;j<s;j++)for(let h of [-1n,1n]){let z=(14n*j+h)*step;if(z<0n)z+=D;P.add(z);}}
  let pts=[...P].sort((a,b)=>a<b?-1:1),N=0n;
  for(let i=0;i<pts.length-1;i++){let t=pts[i]+pts[i+1];if(S.every(s=>{let z=t*s%(2n*D);return 14n*(z>D?2n*D-z:z)>=2n*D}))N+=pts[i+1]-pts[i];}
  return [N,D];
}
for(let a=1;a<=80;a++){
  let [n,d]=ex(a),[N,D]=direct(a);if(n*D!==N*d)throw Error("independent");
  if(a===1&&n!==0n||a===2&&49n*n!==3n*d||a>2&&49n*n<=3n*d)throw Error("min");
}
if(8599n*49n*81n**2n-3n*67914n*81n**2n-408n*67914n*49n<=0n)throw Error("tail");
```

The signed endpoint sum is a concrete correction to the source's additive-energy heuristic: every translated AP has the same additive-energy register, while the physical shear controls the actual safe mass at a periodic second-order scale. This proves a whole translated-ray result, not the unrestricted LRC or its equality classification. Common scaling of all speeds leaves each of these measures unchanged by the circle endomorphism.
