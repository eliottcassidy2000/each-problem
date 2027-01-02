# Exact equality and near-equality aperture for q circular phases
2027-01-02 • Littlewood • archive transfer 2522 (KPS S29 reflection record)

Source: [actual S29 reflection commit](https://github.com/eliottcassidy2000/math/commit/b02bd1b04e04f4ab584536d4b880530ec65821c3). It records the pigeonhole branch of the witness route, computational slack for larger clusters, and a building Lean skeleton with six open obligations. We do not repeat the elementary measure-one observation as a new proof. Instead we characterize every exceptional equality point and an explicit near-equality neighborhood, with a quantitative exclusion for all non-complete primitive q-point banks. This does not fill any of the six analytic obligations in the unrestricted larger-cluster regime.

## 1. Exact equality register

Let E contain q>=3 distinct integer offsets. Translate so min E=0, set g=gcd(E), F=E/g and W=max F. Let G_F(t) be the largest circular gap of the phases {f t mod1}. Then G_E(t)=G_F(gt), and G_F>=1/q by pigeonhole.

Equality happens precisely when F is a complete residue system mod q AND t=a/q with gcd(a,q)=1. Indeed equality forces all q phases to be distinct and equally spaced; since zero is present they are exactly the q-grid, so every q f t is integral. The normalized gcd is one, giving q t integral by Bezout. At t=a/q, distinct phases are equivalent to a being invertible modulo q and F's residues being complete. Conversely these hypotheses give equality. Thus the original E has exactly g phi(q) equality times per period when complete, none otherwise.

## 2. A uniform primitive-width margin on the noncomplete branch

Cut the time circle at all phase collisions (rational denominators at most W). On each open cell the cyclic order is fixed, and the q circular gaps are affine functions with integer intercepts and nonzero integer slopes, absolute value at most W. G_F is their upper envelope. Any minimum on a closed cell occurs at a cell endpoint or an intersection of two affine pieces, whose reduced denominator is <=2W. This also holds for every nontrivial local minimum. A single affine piece cannot be flat because offsets are distinct and every gap slope is nonzero. Continuity includes phase coincidences (when several phases collide, zero gaps do not change the maximum).

Thus the global minimum of G_F is rational with denominator <=2W, and any local minimum strictly above 1/q has height >=1/q+1/(2qW). In particular if the residue completion fails, then
 G_E(t) >= 1/q + g/(2q max(E-min E))
for EVERY t. This is an effective primitive-width margin, not just compactness. The bound can decrease to zero with primitive width, and it concerns exactly q sites, not arbitrary larger sets.

## 3. Exact near-equality mass on the complete branch

Suppose F is complete modulo q. For each unit a, list the offsets in cyclic increasing phase order at t=a/q, f_0,...,f_(q-1), starting at the zero phase. Write
 A_a=max_j(f_(j+1)-f_j), B_a=max_j(f_j-f_(j+1)),
with cyclic indices. Both are positive. In a small right or left neighborhood all gaps originate at 1/q, so G_F(a/q+x)=1/q+A_a x for x>0, and 1/q+B_a |x| for x<0. The nearest phase collision is at distance >=1/(qW): a/q is not a collision since the residue grid is complete, and collision denominators are <=W. Thus these affine formulas hold certainly to radius eta=1/(2qW).

On the complement of all eta-neighborhoods the minimum is either an endpoint value >=1/q+eta or a higher local minimum, likewise >=1/q+eta by Section 2. Therefore for every 0<=epsilon<eta the exact sublevel set is the disjoint bank
 [a/q-epsilon/B_a, a/q+epsilon/A_a] over units a (epsilon=0 gives isolated points),
and its measure is
 epsilon sum_{a unit}(1/A_a+1/B_a).
For E the times pull back under t->gt, preserving normalized Lebesgue measure, so this formula applies unchanged with the primitive slopes. This is a marked first-order aperture, not a generic union of approximate slow windows. It complements the all-q Farey windows and the archived observation of measure one at the strict threshold.

## 4. Independent exact replay

All 926 primitive anchored q-site sets of width<=10 with 3<=q<=8: 67 complete modulo q. Enumerate every affine-envelope candidate intersection and endpoint, 510,144 exact candidate comparisons. Verify exact global minimum, equality count and predicted near-equality mass at epsilon=1/(4qW) against direct linear inequality clipping. Noncomplete banks have zero sublevel mass there. Arithmetic uses reduced integer fractions, with the tested small numerator/denominator products below 2^53.
```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return Math.abs(a)}
function R(a,b){if(b<0){a=-a;b=-b}let g=gcd(a,b);return [a/g,b/g]}
function cmp(a,b){return a[0]*b[1]-a[1]*b[0]}
function add(a,b){return R(a[0]*b[1]+b[0]*a[1],a[1]*b[1])}
function sub(a,b){return R(a[0]*b[1]-b[0]*a[1],a[1]*b[1])}
let boards=0,complete=0,checks=0;
for(let W=2;W<=10;W++)for(let mask=0;mask<2**(W-1);mask++){
 let E=[0,W];for(let i=1;i<W;i++)if(mask>>(i-1)&1)E.push(i);
 let q=E.length;if(q<3||q>8||E.reduce(gcd,0)!==1)continue;
 let C=new Map([["0/1",[0,1]],["1/1",[1,1]]]);for(let u of E)for(let v of E)if(u<v)for(let a=1;a<v-u;a++){let t=R(a,v-u);C.set(t.join("/"),t)}
 let P=[...C.values()].sort(cmp),best=[1,1],maxset=new Map(),mass=[0,1],th=R(4*W+1,4*q*W),slopeMass=[0,1];
 let isComplete=new Set(E.map(e=>e%q)).size===q;if(isComplete){complete++;for(let k=1;k<q;k++)if(gcd(k,q)===1){let order=E.slice().sort((a,b)=>a*k%q-b*k%q),s=order.map((x,i)=>order[(i+1)%q]-x),A=Math.max(...s),B=-Math.min(...s);slopeMass=add(slopeMass,add(R(1,4*q*W*A),R(1,4*q*W*B)))}}
 for(let j=1;j<P.length;j++){
  let L=P[j-1],U=P[j],t=add(L,U);t=R(t[0],2*t[1]);let Q=E.map(e=>[e,Math.floor(e*t[0]/t[1])]).sort((a,b)=>(a[0]*t[0]-a[1]*t[1])-(b[0]*t[0]-b[1]*t[1]));
  let G=Q.map(([a,b],i)=>{let [c,d]=Q[(i+1)%q];return [c-a,b-d+(i===q-1?1:0)]});
  let cs=[L,U];for(let [a,b] of G)for(let [c,d] of G)if(a!==c){let x=R(d-b,a-c);if(cmp(x,L)>=0&&cmp(x,U)<=0)cs.push(x)}
  for(let x of cs){let y=G.map(([a,b])=>R(a*x[0]+b*x[1],x[1])).reduce((a,b)=>cmp(a,b)>0?a:b);let k=cmp(y,best);if(k<0){best=y;maxset.clear()}if(k<=0&&cmp(x,[1,1])<0)maxset.set(x.join("/"),x);checks++}
  for(let [a,b] of G){let x=R(th[0]-b*th[1],a*th[1]);if(a>0){if(cmp(x,U)<0)U=x}else if(cmp(x,L)>0)L=x}
  if(cmp(L,U)<0)mass=add(mass,sub(U,L))
 }
 if(isComplete){if(cmp(best,[1,q])||cmp(mass,slopeMass)||maxset.size!==Array.from({length:q-1},(_,i)=>i+1).filter(k=>gcd(k,q)===1).length)throw Error("complete")}
 else if(cmp(best,R(2*W+1,2*q*W))<0||mass[0])throw Error("gap");
 boards++;
}
console.log({boards,complete,checks})
```

Related [marked wall compiler](https://github.com/eliottcassidy2000/each-problem/commit/4fa68804b0ec1c76dd8a71180ae3e02c449c394e), [Farey guaranteed windows](https://github.com/eliottcassidy2000/each-problem/commit/a8f631e5ec6dea0537f72e7476105db0e73f674f), [exact marked local maximizing slopes](https://github.com/eliottcassidy2000/each-problem/commit/40d0efb277fafbf10529971a5fef9e0055c8a8db). The aperture is controlled by primitive residue completion and physically ordered slopes, neither a Fourier parity rule nor an assumption of independent phases.
