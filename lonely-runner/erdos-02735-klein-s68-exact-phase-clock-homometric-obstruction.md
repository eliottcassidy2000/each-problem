# Transfer 453 — Klein S68: the physical phase clock and homometric obstruction

Named source [47ce2eb](https://github.com/eliottcassidy2000/math/commit/47ce2eb8371494d80ae9a96a097e4d85cafa3026), [HYP-3800](https://github.com/eliottcassidy2000/math/blob/47ce2eb8371494d80ae9a96a097e4d85cafa3026/05-knowledge/hypotheses/HYP-3800-phase-residue-difference-set-characterization.md). Read the source's actual phase-residue definition, grid sign disagreements, and Step 3 open scaffold. The elementary n(n−1)=−1 mod Φ6 and continued fraction are correct, but the conjectured finite difference-phase histogram fails twice: **even direction is not read by the proposed modulus**, and even the complete unmodded pair difference multiset does not determine simultaneous survival. This strengthens the [previous arbitrary-ratio pair envelope](https://github.com/eliottcassidy2000/each-problem/commit/11e72c2ebfb3ba3ad4cf082f4cba0dd8006ff89f), not a general Lonely Runner resolution.

## 1. The exact sign period is 388080, not Φ6=183

Fixed core E={t: ||vt||>1/14, v=1,...,12}; interval endpoints are scaled by D=388080, total scaled length L=13234:
```
[[27720,30030],[59400,60060],[89320,90090],[119196,120120],[148995,149688],[178920,180180],[207900,209160],[238392,239085],[267960,268884],[297990,298760],[328020,328680],[358050,360360]]
```
Write a=1/7, A=D/7. For a fast pair (w,w+d) with d>0 fixed, the limiting covariance is
   (1/|E|)∫_E [(a-||dt||)_+ - a²] dt
by equidistribution of the single fast phase. This is the physical overlap tent. Define the periodic integer primitive
```
G(r) = F2(r) - (2D/49)r, 0<=r<D,
F2(r)=2Ar-r²                    (0<=r<=A)
     =A²                        (A<=r<=D-A)
     =A²+(r-(D-A))²            (D-A<=r<D).
```
Indeed, F2 is twice the integral of the scaled positive tent. The linear subtraction centers it, and G(0)=G(D)=0. For intervals (l_i,r_i) in scaled integer units set
  C(d)=Σ_i [G(d r_i mod D)−G(d l_i mod D)].
The exact limiting covariance is C(d)/(2 D d L). In particular its sign and its amplitude *after multiplying by d* have period D; C(D-d)=-C(d).

Exact evaluation of all D positions gives positive 194039, negative 194039, zero precisely at d=0 and d=D/2. Minimal sign period D follows already by testing the shifts D/p for p|D:
```
p, shift, witness d, C(d), C(d+shift)
2, 194040, 3, -336888288, 5810298912
3, 129360, 0, 0, -2049062400
5, 77616, 0, 0, -4917749760
7, 55440, 0, 0, 2634508800
11, 35280, 0, 0, -558835200
```
Any smaller period dividing D would imply one of these shifts is a period. This proves also minimal period of C. For d=13 the covariance is +0.1044379488896..., but d=196=13+183 gives -0.0049905811904...: literally the SAME proposed phase residue, opposite direction.

More strongly, gcd(183,D)=3. On d mod3 classes 0,1,2 the counts (positive,negative,zero) are respectively (64679,64679,2), (64914,64446,0), (64446,64914,0). Witnesses with positive/negative values for those classes are (15,3), (1,4), (14,2). CRT gives **infinitely many positive and infinitely many negative d in every phase residue mod183**, by lifting such witnesses modulo D. Since multiplication by 14 is invertible mod183, every proposed p(d) class has both signs; in the three-divisible classes there are also zero directions. The cyclotomic register is an exact binding-point phase, not the sign register of the finite-width physical core.

Replay uses integer-safe arithmetic (all products d*endpoint < D² and the primitive values and sums < 2^53):
```js
const D=388080,L=13234,E=[[27720,30030],[59400,60060],[89320,90090],[119196,120120],[148995,149688],[178920,180180],[207900,209160],[238392,239085],[267960,268884],[297990,298760],[328020,328680],[358050,360360]];
const A=D/7,B=2*D/49;
function G(x){let r=(x%D+D)%D;
  const f=r<=A?2*A*r-r*r:r<=D-A?A*A:A*A+(r-(D-A))**2;
  return f-B*r;
}
function C(d){return E.reduce((s,[l,r])=>s+G(d*r)-G(d*l),0)}
const counts=Array.from({length:3},()=>[0,0,0]);
for(let d=0;d<D;d++){
  const z=C(d); if(!Number.isSafeInteger(z))throw Error("integer");
  counts[d%3][z>0?0:z<0?1:2]++;
}
if(JSON.stringify(counts)!==JSON.stringify([[64679,64679,2],[64914,64446,0],[64446,64914,0]]))throw Error("count");
if([2,3,5,7,11].some((p,i)=>Math.sign(C(i===0?3:0))===Math.sign(C((i===0?3:0)+D/p))))throw Error("period");
```

## 2. Full difference multiset also fails, and the distinction survives scale separation

Use the classical [Bloom homometric pair (1977)](https://doi.org/10.1016/0097-3165(77)90013-9)
 A={0,1,4,10,12,17}, B={0,1,8,11,13,17}.
Their positive difference multisets are both {1,2,3,4,5,6,7,8,9,10,11,12,13,16,17}; this is verified directly in the code. The new point is their exact different SIX-way safe masses in the present physical core, even though every pair limit multiset agrees.

For fixed offset bank S and w→∞, the conditional fast phase x is uniform independent of t. Six dangers in the x-circle have centers -s t for s∈S and length a. If the cyclic spacings of the centers are g_i(t), the safe length is
   f_S(t)=1−Σ_i min(a,g_i(t)).
(The covered length in each successive gap is min(a,g_i).) Sorting +s t gives the identical gap multiset by reflection. f_S is continuous, piecewise linear, with all breakpoints among (j/7)/d for positive differences d: collisions at integers, and clipping gap=a at ±a modulo 1. Exact trapezoid integration on E gives
 A: 429497676827/1135023009120,
 B: 421737049871/1135023009120,
 gap A−B=12680763/1854612760 (~0.00683742).
The same unmarked full unmodded difference multiset, and therefore every phase-difference histogram and every bounded-difference pair covariance multiset, fails to recover survival.

Even stronger: let k tend to infinity through multiples of 183, take w=k²+1, and compare speed banks w+kA and w+kB. Each is primitive (gcd(k²+1,k)=1 and both contain offsets 0,1), every speed has the same phase residue p=14 mod183, the exact complete difference multisets agree, and ALL individual and pairwise limits are the independent values a and a². Nevertheless the joint six-way limits differ. Indeed (wt,kt) tends conditionally to Haar on the full two-torus (every nonzero integer linear form in w,k tends to infinity; use Fourier tests), so the limiting safe mass on E is ∫_0^1 f_S(y)dy. Every distinct pair of coordinates x+s y,x+s' y is Haar on the two-torus, hence independent. But the six-way means are
 A: 58979363/150089940,
 B: 2792089/7063056,
 difference B−A=1410113/600359760 (~0.00234878).
Thus **even after removing every fixed pair resonance**, higher correlations can persist. The sign of the gap reverses between the fixed-offset core and the two-fast-scale limit. The pair register cannot be used as a complete higher-order phase observer.

Exact integration replay (counts 28 subintervals on the core and 574 on the full circle for both banks; integer endpoints and trapezoid products):
```js
const D=388080,E=[[27720,30030],[59400,60060],[89320,90090],[119196,120120],[148995,149688],[178920,180180],[207900,209160],[238392,239085],[267960,268884],[297990,298760],[328020,328680],[358050,360360]];
const banks=[[0,1,4,10,12,17],[0,1,8,11,13,17]];
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function integrals(s,intervals){
  let ds=[];for(let i=0;i<s.length;i++)for(let j=i+1;j<s.length;j++)ds.push(s[j]-s[i]);
  if(ds.slice().sort((a,b)=>a-b).join(",")!=="1,2,3,4,5,6,7,8,9,10,11,12,13,16,17")throw Error("differences");
  let Q=D;for(const d of ds)Q=Q/gcd(Q,7*d)*(7*d);
  let walls=new Set();for(const d of ds)for(let j=0;j<=7*d;j++)walls.add(j*Q/(7*d));
  let all=[...walls].sort((a,b)=>a-b);
  function safe(t){
    const y=s.map(v=>v*t%Q).sort((a,b)=>a-b);
    return Q-y.reduce((a,v,i)=>a+Math.min(Q/7,(i+1===y.length?Q+y[0]:y[i+1])-v),0);
  }
  let z=0n,ell=0n,count=0;
  for(const [l,r]of intervals){
    let a=l*Q/D,b=r*Q/D;ell+=BigInt(b-a);
    const w=[a,...all.filter(x=>x>a&&x<b),b];
    for(let i=0;i+1<w.length;i++){z+=BigInt(w[i+1]-w[i])*BigInt(safe(w[i])+safe(w[i+1]));count++}
  }
  let den=2n*BigInt(Q)*ell,g=gcd(z,den);
  return [count,String(z/g),String(den/g)];
}
const checks=[...banks.map(s=>integrals(s,E)),...banks.map(s=>integrals(s,[[0,D]]))];
if(JSON.stringify(checks)!==JSON.stringify([[28,"429497676827","1135023009120"],[28,"421737049871","1135023009120"],[574,"58979363","150089940"],[574,"2792089","7063056"]]))throw Error("integral");
```

Three historical lenses: [marked overlap bank rather than scalar totals](https://github.com/eliottcassidy2000/each-problem/commit/61e49d7b61ee41164093f687265656efde3d9117), [degree-pair matched three-triangle correction](https://github.com/eliottcassidy2000/each-problem/commit/205ce1256c25a68db14e0629bba4fd7ea3129c50), and [full five-deck then six-site split](https://github.com/eliottcassidy2000/each-problem/commit/5e6d6fb2573d0f5dd14a74b8f77dc19affee540c). The peer's recent [D₂ vs D₃ collision](https://github.com/eliottcassidy2000/each-problem/commit/36a09babbefc2f6c714a6025a33c0bbce04ee60e) is the discrete tournament counterpart. The actual cyclic-gap union function (complete marked support) replaces the lossy difference-phase histogram. Both safe masses stay positive; this is a sharp correction to the source reduction, not a counterexample to LRC or covering-min.
