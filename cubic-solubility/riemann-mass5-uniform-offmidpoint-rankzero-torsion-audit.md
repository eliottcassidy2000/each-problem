# Independent mass-five rank-zero certificate: one off-midpoint Fricke rule for all 76 curves

This independently confirms the closing bivariate hard-bank component of H_3(5)=56, following [the three high witnesses and six mod-four exclusions](https://github.com/eliottcassidy2000/each-problem/commit/a3f4ada883e799ada1f009b384c92b3dc7969dce) and the [marked infinity/torsion check](https://github.com/eliottcassidy2000/each-problem/commit/aa0de9fb2cad25e4a85931a2c3300d2ba42d7b60). It is a separate exact rational replay, not a claim of first discovery. The assembled upper bound also needs the already reviewed lower-dimensional and functional-digraph/three-variable shells, and lower witness 56. This scoped rank ledger does not establish the unrestricted primitive-recursive solver.

## 1. Independent flex normalization and conductor source

Regenerate the literal 483 sign/swap classes by mass-five, nonzero positive constant, each variable appears with exponent≥2 somewhere, exact cubic degree. The independent rational-root search at H=25 gives 139 remaining; mod4 removes six, and the three verified witnesses remove three, leaving exactly 130. (JS replay in section 4.) On each, scan the rational projective infinity directions by the rational-root theorem, use Hessian zero to find a flex and choose a tangent-coordinate basis independently. Exact polynomial expansion gives an integral model

    Y²+a₁XY+a₃Y=X³+a₂X²+a₄X+a₆.

Our particular choice yields **90** coefficient arrays and 76 rational isomorphism keys, different from the peer's chart choices but the same 76 isomorphism classes. To establish isomorphism, compute c4,c6; divide both by p^4,p^6 respectively as long as these divide both. Equality of the reduced signed pair means rational scaling of the short Weierstrass equations, even if the normalized invariants do not themselves form an integral generalized minimal equation. No comparison of j alone (which would forget the twist). Every actual model is nonsingular.

We independently matched all 76 keys against the full [Cremona conductor/equation file, allcurves.00000-09999](https://github.com/JohnCremona/ecdata/blob/master/allcurves/allcurves.00000-09999), exact file blob SHA baab5801d7f81e1d5c44f5eb5acf4f1e100bc90b, 64,687 data rows. Maximum conductor 3888. Only the conductor and equation are used for the analytic proof, not the tabulated rank or torsion column. The table lines are embedded in the replay.

## 2. One uniform off-midpoint test avoids a false Fricke sign inference

Let f be the normalized weight-two newform of a matched E with conductor N. Standard modularity and Kolyvagin are used. Compute a_p by counting the actual minimal cubic over F_p (at bad p use the singular projective curve count). Multiplicativity and a_(p^j)=a_p a_(p^(j−1))−p a_(p^(j−2)) for good p, a_p^j at bad p give all a_n through 1000. At good p, Hasse gives both Satake roots modulus √p, hence |a_(p^j)|≤(j+1)p^(j/2); the same bound holds at bad p. Thus |a_n|≤d(n)√n≤2n.

The sign w is characterized by f(i/(Ny))=w N y² f(iy). **Do not use the midpoint for all curves:** 1728m1 and 3888k1 have numerical zero there (even though L(1)>0 and rank zero). Instead use the fixed off-midpoint pair y=2/√N and y=1/(2√N) for EVERY curve. Both sums have rigorously positive lower bounds throughout the bank; no conditional sign test needs to inspect the midpoint. The three lower bounds, minima over all 76 different models, are

    f(i/(2√N)) > 222408983/10^9,
    f(2i/√N)   >  55602245/10^9,
    L(E,1)/2   > 226626622/10^9.

In the second line and last line integer floor leaves strict inequality. Positivity of the first two proves w=+1; the Mellin integral split then gives L(E,1)/2=Σ a_n exp(−2πn/√N)/n, evaluated positively. Hence all 76 have analytic and algebraic rank zero. The source rank column agrees, but is not an input. The two midpoint-zero exceptions give off-midpoint values approximately (1.0747909893,0.2686977473) and (2.2520281072,0.5630070268) respectively.

Exact intervals: Machin π=16 atan(1/5)−4 atan(1/239) with alternating rational remainders, integer square-root bounds on √N, alternating Taylor bounds for negative exponential. Round all q intervals outward at scale 10^24; then iterate q^n with outward integer mul/div. Truncate at 1000; for q upper bound Q, subtract 2Q^(K+1)((K+1)−KQ)/(1−Q)^2 from f and 2Q^(K+1)/(1−Q) from the central L series. The script uses an upward rounded power, so subtraction is conservative. No floating-point decisions; printed decimals are summaries only.

## 3. Uniform independent torsion/open-set exclusion

Rather than using table torsion or only finite-field gcds, uniformly transform each matched integral Weierstrass model to the rationally isomorphic short curve

    Y²=X³−27c₄ X−54c₆.

By Lutz–Nagell every rational torsion point is integral here, with Y=0 or Y² dividing the nonzero integer 4A³+27B² in the short model. Factor this bounded integer, enumerate all eligible Y, and take integer roots of the respective monic cubic in X. This enumerates an upper bound on torsion, not by height search. Since algebraic rank is zero, every rational root point is torsion. There are 43 finite signed candidate points across the 76 models: 42 models have only O, 25 have total 2, 9 total 3. The 130 affine input equations have exactly 200 rational *infinity* points: 78 with one, 34 with two, 18 with three. On each individual input the rational infinity count equals the independently computed upper bound on its projective points, hence no original affine point exists. The map preserves the original open set; no need to assume nonidentity point maps to affine. This is a rigorous cardinality exclusion using the actual named infinity line.

As a cross-check only, an independent square-denominator Weierstrass scan of 90 literal models with |numerator X|≤100000 and √denominator≤100 found no additional affine witnesses. This negative bounded search is not used in the proof.

## 4. Standalone replay: finite bank generation and complete rank ledger

Canonical generator, first height sieve, and six mod-four exclusions (the remaining three positive high witnesses are explicitly supplied in the cited preceding proof). The next Python block embeds the independently generated 130 forms and exact 76 table matches; it can be run alone after verifying this generator.

```js

const mons=[[0,0],[1,0],[0,1],[2,0],[1,1],[0,2],[3,0],[2,1],[1,2],[0,3]];
const key=F=>F.join(",");
function canonical(F){let best=null;for(let sw=0;sw<2;sw++)for(let sx of [-1,1])for(let sy of [-1,1]){let G=Array(10).fill(0);for(let i=0;i<10;i++){let [a,b]=mons[i],j=mons.findIndex(([c,d])=>c===(sw?b:a)&&d===(sw?a:b));G[j]=F[i]*sx**a*sy**b}
 let k=key(G);if(best===null||k<best)best=k}return best}
function forms(){let S=new Set();for(let c=1;c<=4;c++){const F=[c];function f(i,left){if(i===10){if(left||!F.slice(6).some(x=>x))return;if(!mons.some(([a,b],j)=>a>=2&&F[j])||!mons.some(([a,b],j)=>b>=2&&F[j]))return;S.add(canonical(F));return}for(let a=-left;a<=left;a++){F[i]=a;f(i+1,left-Math.abs(a))}}f(1,5-c)}return Array.from(S,k=>k.split(",").map(Number))}
const exps=mons.map(([i,j])=>[i,j,3-i-j]);
function ev(F,X,m){let t=0;for(let i=0;i<10;i++)if(F[i]){let e=exps[i];t=(t+F[i]*X[0]**e[0]*X[1]**e[1]*X[2]**e[2])%m}return (t+m)%m}
function smooth(F,X,p){for(let j=0;j<3;j++){let t=0;for(let i=0;i<10;i++)if(F[i]&&exps[i][j]){let e=exps[i].map((v,k)=>v-(k===j?1:0));t+=F[i]*exps[i][j]*X[0]**e[0]*X[1]**e[1]*X[2]**e[2]}if(t%p)return true}return false}
function local(F,p,K){let R=[],tests=0;
 for(let c=0;c<3;c++){let o=[0,1,2].filter(i=>i!==c);for(let a=0;a<(o[0]<c?1:p);a++)for(let b=0;b<(o[1]<c?1:p);b++){let X=[0,0,0];X[c]=1;X[o[0]]=a;X[o[1]]=b;tests++;if(!ev(F,X,p)){if(smooth(F,X,p))return {smooth:true,tests};R.push([c,X])}}}
 let m=p,counts=[R.length];if(!R.length)return {obstruction:p,counts,tests};
 for(let k=2;k<=K;k++){let N=[];for(let [c,X] of R){let o=[0,1,2].filter(i=>i!==c);for(let a=0;a<p;a++)for(let b=0;b<p;b++){let Y=X.slice();Y[o[0]]+=a*m;Y[o[1]]+=b*m;tests++;if(!ev(F,Y,m*p))N.push([c,Y])}}m*=p;R=N;counts.push(R.length);if(!R.length)return {obstruction:m,counts,tests};if(R.length>50000)return {unknown:true,counts,tests}}return {unknown:true,counts,tests}
}


function find(F,H){
 const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a),ps=[2,3,5,7,11,13,17,19,23,29,31];
 let fs=[];for(let b=1;b<=H;b++)for(let a=-H;a<=H;a++)if(gcd(a,b)===1)fs.push([a,b,Math.max(Math.abs(a),b)]);fs.sort((a,b)=>a[2]-b[2]);
 let deg=0;for(let j=0;j<10;j++)if(F[j])deg=Math.max(deg,mons[j][1]);
 let allowed=ps.map(p=>Array.from({length:p},(_,a)=>{let C=Array(4).fill(0);for(let j=0;j<10;j++){let [i,k]=mons[j];C[k]=(C[k]+F[j]*a**i)%p}if(C[deg]%p===0)return true;for(let y=0;y<p;y++){if(C.reduce((s,c,k)=>s+c*y**k,0)%p===0)return true}return false}));
 for(let [a,b,h] of fs){let ok=true;for(let j=0;j<ps.length;j++){let p=ps[j];if(b%p===0)continue;let x=0;while((x*b-a)%p)x++;if(!allowed[j][x]){ok=false;break}}if(!ok)continue;let C=[0,0,0,0];for(let j=0;j<10;j++){let [i,k]=mons[j];C[k]+=F[j]*a**i*b**(3-i)}if(C[0]===0)return true;let d=3;while(d>0&&C[d]===0)d--;if(!d)continue;let G=C.reduce((s,x)=>gcd(s,x),0);C=C.map(x=>x/G);for(let u=1;u<=H;u++)if(C[0]%u===0)for(let v=1;v<=H;v++)if(C[d]%v===0&&gcd(u,v)===1)for(let sg of [-1,1]){let y=sg*u;if(C[0]*v**3+C[1]*y*v*v+C[2]*y*y*v+C[3]*y**3===0)return true}
 }return false
}

let F=forms();let rem=F.filter(x=>!find(x,25));
let bad=rem.filter(x=>local(x,2,2).obstruction);
let newp=[[1,-1,0,0,0,1,1,0,0,-1],[1,-1,0,0,0,1,-1,0,0,-1],[2,0,0,0,0,1,-1,0,0,-1]].map(canonical)
let bank=rem.filter(x=>!local(x,2,2).obstruction&&!newp.includes(key(x)));
console.log(F.length,rem.length,bad.length,bank.length,JSON.stringify(bank));
```

```python
import json, sympy as S,itertools,math
forms=[[1,-2,0,-1,0,0,0,0,-1,0],[1,-2,0,-1,0,0,0,0,1,0],[1,-2,0,0,0,0,-1,0,-1,0],[1,-2,0,0,0,1,-1,0,0,0],[1,-1,-1,-1,0,0,0,0,0,-1],[1,-1,-1,-1,0,0,0,0,0,1],[1,-1,-1,0,0,0,-1,0,0,-1],[1,-1,-1,0,0,0,1,0,0,1],[1,-1,-1,0,0,1,-1,0,0,0],[1,-1,-1,0,0,1,1,0,0,0],[1,-1,0,-1,-1,0,0,0,-1,0],[1,-1,0,-1,-1,0,0,0,1,0],[1,-1,0,-1,0,-1,0,0,0,-1],[1,-1,0,-1,0,0,0,-1,1,0],[1,-1,0,-1,0,0,0,0,2,0],[1,-1,0,-1,0,1,-1,0,0,0],[1,-1,0,-1,0,1,0,0,-1,0],[1,-1,0,-1,0,1,0,0,0,-1],[1,-1,0,-1,0,1,0,0,1,0],[1,-1,0,0,-1,0,1,0,1,0],[1,-1,0,0,-1,1,-1,0,0,0],[1,-1,0,0,-1,1,1,0,0,0],[1,-1,0,0,0,-2,-1,0,0,0],[1,-1,0,0,0,-2,1,0,0,0],[1,-1,0,0,0,0,-1,-1,-1,0],[1,-1,0,0,0,0,-1,-1,1,0],[1,-1,0,0,0,0,1,-1,-1,0],[1,-1,0,0,0,0,1,-1,1,0],[1,-1,0,0,0,0,1,0,-2,0],[1,-1,0,0,0,0,1,0,2,0],[1,-1,0,0,0,1,-2,0,0,0],[1,-1,0,0,0,1,-1,0,-1,0],[1,-1,0,0,0,1,1,0,1,0],[1,-1,0,0,0,2,-1,0,0,0],[1,-1,0,0,0,2,1,0,0,0],[1,-1,0,1,-1,0,0,0,-1,0],[1,-1,0,1,-1,0,0,0,1,0],[1,-1,0,1,0,-1,0,0,0,-1],[1,-1,0,1,0,0,0,-1,1,0],[1,-1,0,1,0,0,0,0,-2,0],[1,-1,0,1,0,0,0,0,0,-2],[1,-1,0,1,0,0,0,0,2,0],[1,-1,0,1,0,0,1,0,1,0],[1,-1,0,1,0,1,0,0,-1,0],[1,-1,0,1,0,1,0,0,0,-1],[1,-1,0,1,0,1,0,0,1,0],[1,-1,0,2,0,0,0,0,-1,0],[1,0,0,-3,0,0,0,0,-1,0],[1,0,0,-2,-1,0,0,0,-1,0],[1,0,0,-1,0,-2,-1,0,0,0],[1,0,0,-2,0,0,0,0,-2,0],[1,0,0,-2,0,0,0,0,0,-2],[1,0,0,-2,0,1,0,-1,0,0],[1,0,0,-2,0,1,0,0,-1,0],[1,0,0,-1,-1,0,-1,0,-1,0],[1,0,0,-1,-1,0,-1,0,1,0],[1,0,0,-1,-1,1,-1,0,0,0],[1,0,0,-1,0,-1,-1,0,0,-1],[1,0,0,-1,0,0,-2,0,1,0],[1,0,0,-1,0,0,-1,-1,-1,0],[1,0,0,-1,0,0,-1,-1,1,0],[1,0,0,-1,0,0,-1,0,-2,0],[1,0,0,-1,0,0,-1,0,2,0],[1,0,0,-1,0,1,-2,0,0,0],[1,0,0,-1,0,1,-1,-1,0,0],[1,0,0,-1,0,1,-1,0,-1,0],[1,0,0,-1,0,1,-1,0,0,-1],[1,0,0,-1,0,1,-1,0,1,0],[1,0,0,-1,0,2,-1,0,0,0],[1,0,0,0,-2,0,0,-1,-1,0],[1,0,0,0,-2,0,0,-1,1,0],[1,0,0,0,-2,1,0,-1,0,0],[1,0,0,0,-1,0,-2,0,-1,0],[1,0,0,0,-1,0,-2,0,1,0],[1,0,0,0,-1,0,0,-1,-2,0],[1,0,0,0,-1,0,0,-1,2,0],[1,0,0,0,-1,1,0,-2,0,0],[1,0,0,0,-1,1,0,-1,0,-1],[1,0,0,0,-1,1,0,-1,0,1],[1,0,0,0,-1,1,0,-1,1,0],[1,0,0,0,-1,2,0,-1,0,0],[1,0,0,0,0,0,-3,0,-1,0],[1,0,0,0,0,0,-2,-1,1,0],[1,0,0,0,0,0,-2,0,-2,0],[1,0,0,0,0,0,-2,0,0,-2],[1,0,0,0,0,0,-2,0,2,0],[1,0,0,0,0,0,0,-1,-3,0],[1,0,0,0,0,0,0,-2,-2,0],[1,0,0,0,0,1,-3,0,0,0],[1,0,0,0,0,1,-2,0,-1,0],[1,0,0,0,0,1,-2,0,1,0],[1,0,0,0,0,1,0,-2,0,-1],[1,0,0,0,0,1,0,-2,0,1],[1,0,0,0,0,1,0,-1,-1,-1],[1,0,0,0,0,1,0,-1,-1,1],[1,0,0,0,0,2,-2,0,0,0],[1,0,0,0,0,2,0,-1,0,-1],[1,0,0,1,0,1,-1,0,-1,0],[1,0,0,1,0,1,0,-2,0,0],[1,0,0,1,0,2,0,0,-1,0],[1,0,0,1,0,2,0,0,0,-1],[2,-1,0,0,0,-1,1,0,0,0],[2,-1,0,0,0,0,1,0,1,0],[2,-1,0,1,0,0,0,0,-1,0],[2,0,0,-1,-1,0,0,0,-1,0],[2,0,0,-1,-1,0,0,0,0,-1],[2,0,0,-1,0,-1,0,-1,0,0],[2,0,0,-1,0,0,0,-1,0,-1],[2,0,0,-1,0,0,0,0,-2,0],[2,0,0,-1,0,1,0,-1,0,0],[2,0,0,-1,0,1,0,0,-1,0],[2,0,0,0,-1,0,-1,0,0,-1],[2,0,0,0,-1,0,-1,0,0,1],[2,0,0,0,-1,0,0,-1,-1,0],[2,0,0,0,-1,0,0,-1,1,0],[2,0,0,0,-1,1,-1,0,0,0],[2,0,0,0,-1,1,0,-1,0,0],[2,0,0,0,0,0,-1,-1,-1,0],[2,0,0,0,0,0,-1,0,-2,0],[2,0,0,0,0,0,-1,0,2,0],[2,0,0,0,0,0,0,-1,-2,0],[2,0,0,0,0,1,-1,0,-1,0],[2,0,0,0,0,1,0,-1,0,-1],[2,0,0,0,0,2,-1,0,0,0],[2,0,0,1,0,1,0,-1,0,0],[3,0,0,-1,0,0,0,0,-1,0],[3,0,0,0,0,0,-1,0,-1,0],[3,0,0,0,0,0,-1,0,0,-1],[3,0,0,0,0,0,0,-1,-1,0],[3,0,0,0,0,1,-1,0,0,0]]
x,y,z=S.symbols('x y z');mons=[(0,0),(1,0),(0,1),(2,0),(1,1),(0,2),(3,0),(2,1),(1,2),(0,3)]
bank=[]
for f in forms:
 F=sum(c*x**a*y**b*z**(3-a-b) for c,(a,b) in zip(f,mons))
 P0=[]
 for a,b in itertools.product(range(-5,6),repeat=2):
  if math.gcd(a,b)!=1 or not (a>0 or a==0 and b>0):continue
  P=S.Matrix([a,b,0]);Q=dict(zip((x,y,z),P)); 
  if F.subs(Q):continue
  if S.det(S.hessian(F,(x,y,z))).subs(Q):continue
  l=S.Matrix([S.diff(F,t).subs(Q) for t in (x,y,z)])
  if l==S.zeros(3,1):raise ValueError(F)
  # choose shortest integer basis tangent and complement
  choices=[]
  for i in range(3):
   E=S.eye(3)[:,i];U=l.cross(E);g=math.gcd(*map(int,U))
   if g==0:continue
   U=U/g
   if U.cross(P)==S.zeros(3,1):continue
   for j in range(3):
    V=S.eye(3)[:,j]
    if not l.dot(V):continue
    M=S.Matrix.hstack(U,P,V)
    T=S.Poly(F.subs(dict(zip((x,y,z),M*S.Matrix([x,y,z]))),simultaneous=True),x,y,z)
    a,b,c,d,e,ff,g=[int(T.coeff_monomial(q)) for q in (x**3,x*x*z,x*z*z,z**3,x*y*z,y*z*z,y*y*z)]
    assert S.expand(T.as_expr()-(a*x**3+b*x*x*z+c*x*z*z+d*z**3+e*x*y*z+ff*y*z*z+g*y*y*z))==0
    if not a*g:continue
    A=[e,-b*g,-a*g*ff,a*g*g*c,-a*a*g*g*g*d]
    choices.append((sum(abs(t) for t in A),A,list(map(int,U)),list(map(int,P)),list(map(int,V)),a,g))
  if choices:P0.extend(choices)
 assert P0,F
 _,A,U,P,V,a,g=min(P0)
 bank.append({'F':f,'A':A,'U':U,'P':P,'V':V,'a':a,'g':g})
print('bank',len(bank),'different',len(set(tuple(t['A']) for t in bank)),'maxcoef',max(abs(x) for t in bank for x in t['A']))


import math,json
from fractions import Fraction as F
import sympy as S
tab={"-32,8":"19 a 3 [0,1,1,1,0] 0 3","-23,-181":"26 a 3 [1,0,1,0,0] 0 3","0,-216":"27 a 3 [0,0,1,0,0] 0 3","64,-568":"35 a 3 [0,1,1,-1,0] 0 3","-23,235":"39 a 4 [1,1,0,1,0] 0 2","-32,224":"48 a 4 [0,1,0,1,0] 0 2","-39,-189":"55 a 4 [1,-1,0,1,0] 0 2","57,243":"73 a 2 [1,-1,0,-1,0] 0 2","96,864":"80 a 2 [0,0,0,-2,-1] 0 2","-11,37":"80 b 1 [0,-1,0,4,-4] 0 2","64,352":"80 b 2 [0,-1,0,-1,0] 0 2","73,-485":"89 b 2 [1,1,0,-1,0] 0 2","-80,-352":"92 a 1 [0,1,0,2,1] 0 3","144,4104":"99 d 1 [0,0,1,-3,-5] 0 1","-47,-793":"106 a 1 [1,0,0,1,1] 0 3","433,24407":"106 a 2 [1,0,0,-9,-29] 0 1","0,-54":"108 a 1 [0,0,0,0,4] 0 3","0,2":"108 a 2 [0,0,0,0,-108] 0 1","49,-937":"110 b 1 [1,0,0,-1,1] 0 3","-431,22247":"110 b 2 [1,0,0,9,-25] 0 1","7,17":"128 b 2 [0,1,0,-2,-2] 0 2","7,-17":"128 d 2 [0,-1,0,-2,2] 0 2","0,864":"144 a 1 [0,0,0,0,-1] 0 2","48,648":"179 a 1 [0,0,1,-1,-1] 0 1","-8,-28":"192 c 1 [0,1,0,3,3] 0 2","-8,28":"192 d 1 [0,-1,0,3,-3] 0 2","16,584":"195 b 1 [0,1,1,0,-1] 0 1","-5,-8":"224 b 1 [0,-1,0,2,0] 0 2","0,-1944":"243 b 1 [0,0,1,0,2] 0 3","0,72":"243 b 2 [0,0,1,0,-61] 0 1","-95,143":"254 b 1 [1,0,0,2,0] 0 2","24,0":"256 c 2 [0,0,0,-8,0] 0 2","10,28":"256 d 1 [0,-1,0,-3,-1] 0 2","97,-145":"258 g 1 [1,0,0,-2,0] 0 2","16,712":"291 d 1 [0,-1,1,0,-1] 0 1","49,791":"294 b 1 [1,0,0,-1,-1] 0 1","25,739":"307 b 1 [1,1,0,0,-1] 0 1","-48,648":"307 c 1 [0,0,1,1,-1] 0 1","16,-44":"320 c 1 [0,-1,0,-5,5] 0 2","1,-26":"320 d 1 [0,-1,0,0,2] 0 2","1,26":"320 e 1 [0,1,0,0,-2] 0 2","208,3104":"368 c 1 [0,1,0,-4,-5] 0 1","-5,19":"384 b 1 [0,-1,0,2,-2] 0 2","-5,-19":"384 c 1 [0,1,0,2,2] 0 2","144,7560":"387 e 1 [0,0,1,-3,-9] 0 1","1,53":"416 a 1 [0,1,0,0,-4] 0 1","0,216":"432 a 1 [0,0,0,0,-16] 0 1","16,4168":"437 b 1 [0,-1,1,0,-5] 0 1","112,1504":"496 d 1 [0,-1,0,-2,-1] 0 1","-191,287":"510 f 1 [1,0,0,4,0] 0 2","-47,935":"566 b 1 [1,0,0,1,-1] 0 1","9,0":"576 f 1 [0,0,0,-3,0] 0 2","16,-1016":"595 c 1 [0,-1,1,0,1] 0 1","48,-1080":"611 a 1 [0,0,1,-1,1] 0 1","-2,17":"704 c 1 [0,1,0,1,-1] 0 1","-48,-1080":"739 a 1 [0,0,1,1,1] 0 1","16,-1144":"755 d 1 [0,1,1,0,1] 0 1","-96,864":"944 d 1 [0,0,0,2,-1] 0 1","64,1376":"944 f 1 [0,1,0,-1,-2] 0 1","0,2592":"972 b 1 [0,0,0,0,-3] 0 1","4,-100":"1472 e 1 [0,1,0,-1,7] 0 1","12,-108":"1472 f 1 [0,0,0,-4,8] 0 1","4,100":"1472 j 1 [0,-1,0,-1,-7] 0 1","12,108":"1472 l 1 [0,0,0,-4,-8] 0 1","3,-27":"1664 i 1 [0,0,0,-1,2] 0 1","1,1727":"1726 a 1 [1,0,0,0,-2] 0 1","0,-432":"1728 f 1 [0,0,0,0,32] 0 1","-18,27":"1728 h 1 [0,0,0,6,-2] 0 1","0,432":"1728 m 1 [0,0,0,0,-32] 0 1","18,81":"1728 r 1 [0,0,0,-6,-6] 0 1","1,-1729":"1730 b 1 [1,0,0,0,2] 0 1","-12,108":"1984 e 1 [0,0,0,4,-8] 0 1","-12,-108":"1984 g 1 [0,0,0,4,8] 0 1","16,5768":"2139 d 1 [0,1,1,0,-7] 0 1","-6,54":"3712 e 1 [0,0,0,2,-4] 0 1","0,7776":"3888 k 1 [0,0,0,0,-9] 0 1"}
B=bank
def invs(A):
 a,b,c,d,e=A;b2=a*a+4*b;b4=a*c+2*d;b6=c*c+4*e;c4=b2*b2-24*b4;c6=-b2**3+36*b2*b4-216*b6
 return b2,c4,c6
def key(A):
 _,c4,c6=invs(A)
 for p in S.factorint(math.gcd(c4,c6)):
  while c4%p**4==0 and c6%p**6==0:c4//=p**4;c6//=p**6
 return f'{c4},{c6}'
def count(A,p):
 a1,a2,a3,a4,a6=A
 sq=[0]*p
 for y in range(p):sq[y*y%p]+=1
 if p==2:return 1+sum((y*y+a1*x*y+a3*y-x*x*x-a2*x*x-a4*x-a6)%p==0 for x in range(p) for y in range(p))
 return 1+sum(sq[((a1*x+a3)**2+4*(x**3+a2*x*x+a4*x+a6))%p] for x in range(p))
scale=10**24
def atan_bounds(q,n=65):
 v=sum((F((-1)**j,(2*j+1)*q**(2*j+1)) for j in range(n)),F(0))
 d=F((-1)**n,(2*n+1)*q**(2*n+1));return min(v,v+d),max(v,v+d)
l,h=atan_bounds(5);u,v=atan_bounds(239);piL=F(math.floor((16*l-4*v)*scale),scale);piU=F(math.ceil((16*h-4*u)*scale),scale)
def exp_bounds(x,n=48):
 z=F(1);term=F(1)
 for j in range(1,n+1):term*=(-x)/j;z+=term
 nextterm=term*(-x)/(n+1);return min(z,z+nextterm),max(z,z+nextterm)
def q_bounds(N,factor=F(1)):
 h=math.isqrt(N*scale*scale);lo=2*piL*scale/(h+1);hi=2*piU*scale/h
 ql=exp_bounds(hi*factor)[0];qu=exp_bounds(lo*factor)[1]
 return math.floor(ql*scale),math.ceil(qu*scale)
K=1000
def analytic(A,N,factor=F(1)):
 a=[0]*(K+1);a[1]=1
 primes=list(S.primerange(K+1))
 for p in primes:
  ap=p+1-count(A,p);a[p]=ap
  z=p*p
  while z<=K:
   a[z]=ap*a[z//p]-(0 if N%p==0 else p*a[z//(p*p)])
   z*=p
 for n in range(2,K+1):
  fs=S.factorint(n);a[n]=math.prod(a[p**e] for p,e in fs.items())
 ql,qu=q_bounds(N,factor);l=h=scale;FL=LL=FU=0
 for n in range(1,K+1):
  l=l*ql//scale;h=(h*qu+scale-1)//scale
  t=min(a[n]*l,a[n]*h);FL+=t;FU+=max(a[n]*l,a[n]*h);LL+=t//n
 q=F(qu,scale)
 # tail use upward fixed-point bounds for q^(K+1)
 hn=(h*qu+scale-1)//scale
 tailF=2*F(hn,scale)*((K+1)-K*q)/(1-q)**2
 tailL=2*F(hn,scale)/(1-q)
 return F(FL,scale)-tailF,F(FU,scale)+tailF,F(LL,scale)-tailL
X=S.symbols('X')
def LN(A):
 _,c4,c6=invs(A);aa=-27*c4;bb=-54*c6;D=abs(4*aa**3+27*bb**2)
 assert D>0
 # integral short model torsion upper bound via Lutz-Nagell
 div=[1]
 for p,e in S.factorint(D).items():div=[x*int(p)**j for x in div for j in range(e//2+1)]
 res=set()
 for y in [0]+div:
  for x in S.Poly(X**3+aa*X+bb-y*y,X).ground_roots():
   if x.q==1:res.add((int(x),y));res.add((int(x),-y))
 return res

lo=[None,None,None];res={};bad=[]
for k,line in tab.items():
 N,lab,num,aa,r,T=line.split();N=int(N);A=json.loads(aa)
 L1,H1,_=analytic(A,N,F(1,2));L2,H2,_=analytic(A,N,F(2));_,_,LC=analytic(A,N,F(1))
 vals=[L1,L2,LC]
 for j,v in enumerate(vals):lo[j]=v if lo[j] is None else min(lo[j],v)
 if min(vals)<=0:bad.append((line,*map(float,vals)))
 res[k]=[math.floor(x*10**9) for x in vals]
print('min',list(map(float,lo)),'bad',bad)

X=S.symbols('X')
def LN(A):
 _,c4,c6=invs(A);aa=-27*c4;bb=-54*c6;D=abs(4*aa**3+27*bb**2)
 assert D>0
 # integral short model torsion upper bound via Lutz-Nagell
 div=[1]
 for p,e in S.factorint(D).items():div=[x*int(p)**j for x in div for j in range(e//2+1)]
 res=set()
 for y in [0]+div:
  for x in S.Poly(X**3+aa*X+bb-y*y,X).ground_roots():
   if x.q==1:res.add((int(x),y));res.add((int(x),-y))
 return res

tors={k:1+len(LN(json.loads(line.split()[3]))) for k,line in tab.items()}
infc=[]
for t in B:
 f=t['F']
 infs=sum(1 for a in range(6) for b in range(-5,6)
   if math.gcd(a,b)==1 and (a>0 or a==0 and b>0)
   if f[6]*a**3+f[7]*a*a*b+f[8]*a*b*b+f[9]*b**3==0)
 assert tors[key(t['A'])]==infs
 infc.append(infs)
from collections import Counter
print('torsion cardinality upper bounds',Counter(tors.values()),'infinity counts',Counter(infc))

```

Three fresh archive lenses: [Fricke fixed-point arithmetic on X0(14)](https://github.com/eliottcassidy2000/math/commit/23bc252130b44830c51dcc679bb518d87e2eb24a) separates a fixed-point read from the actual involution; [Paley modular coefficient dictionary](https://github.com/eliottcassidy2000/math/commit/05100bf7e1f37dd80024e6bfd2d442bbc1b707cf) keeps named local factors; [three-torsion simultaneous support bounds](https://github.com/eliottcassidy2000/math/commit/97353a41503e68504b96b565d1d8015e5732cc66) illustrates why an aggregate rank/torsion statistic needs actual marked support. The next mass-six bank has genuine no-rational-infinity cases, so this certificate does not extrapolate to arbitrary torsors. Confidence comes from independent literal polynomial, point-count and integer arithmetic, not from assuming generalized BSD.
