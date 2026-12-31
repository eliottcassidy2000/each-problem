# Transfer 1978 (S575): circuit positivity independent of tail phase

Source [S575 endpoint-cover circuit](https://github.com/eliottcassidy2000/math/commit/8cdeff61b56049e1a676d1ff0f6ff4a71d6e321e), [archived THM-398](https://github.com/eliottcassidy2000/math/blob/8cdeff61b56049e1a676d1ff0f6ff4a71d6e321e/01-canon/theorems/THM-398-lrc-reduction-to-Cprime-and-dominance-dodge.md). The archive gives individual midpoint inequalities and winding. We preserve the entire marked circuit and prove an exact phase-free criterion, together with a simple reflection reduction. In particular the finite bounded-core results below survive arbitrary offsets of the periodic tail bank, not only the original physically anchored tail.

## 1. Exact circuit with a real phase parameter

Let θ=1/n for n≥5. Let E be a nonempty finite union of disjoint ordered *open* core-safe intervals (a_i,b_i) in one turn, with cyclic lift (a_m,b_m)=(a_0+1,b_0+1). Append a tail speed X∈ℕ with arbitrary phase β∈ℝ/ℤ. The CLOSED tail bad bank has centers (j+β)/X and halfwidth θ/X. An entire core interval is covered iff its center constraint interval
```
I_i = [X b_i−θ, X a_i+θ]
```
contains j_i+β for an integer j_i. Thus all component widths must be ≤2θ/X; if some fails, joint strict clearance is immediate. We keep the absolute linear errors to one center (not distance-to-integer of v a_i−j, which would forget that same center).

Suppose all I_i nonempty; write ℓ_i,r_i for their endpoints and set I_m=I_0+X. The consecutive center-index difference d_i=j_{i+1}−j_i must belong to
```
[ℓ_{i+1}−r_i, r_{i+1}−ℓ_i].
```
This interval has length ≤4θ<1, so at most one integer is possible. If no integer exists, any phase is impossible. If all d_i exist, their winding sum must be X. Define s_0=0, s_i=Σ_{h<i}d_h. Then the final exact test is
```
H = ⋂_i (I_i−s_i).
```
The arbitrary-phase cover exists iff all d_i exist, winding holds, and H is nonempty. For a supplied β the condition is H∩(β+ℤ)≠∅. In particular the unshifted bank covers iff H contains an integer.

**Proof.** Necessity of the difference and winding bounds follows by subtracting the selected centers. Unique d_i force j_i=j_0+s_i. The conditions on all j_i+β are exactly j_0+β∈H. Conversely any point of the intersection can be realized as j_0+β, then the reconstructed j_i gives covering centers for every interval. The center lift after one turn is indeed j_0+X because of winding. No statistical independence assumption is used.

A simple phase-free first screen follows: if the gap between two consecutive core intervals is strictly less than (1−2θ)/X they must be in the same tail tooth. Merge every maximal cluster joined by such short gaps. If some hull has length>2θ/X, no cover exists even at a freely chosen phase. If all circular gaps are short, winding is impossible (every center difference forced zero including the wrap). Equality cases are retained; touching closed bad endpoints must not be discarded.

## 2. Reflection reduces arbitrary phase to two rails

If E is reflection invariant (as it is for an unshifted physical core), then E⊂D_{X,β} implies E⊂D_{X,−β}. The intersection of these two periodic banks at the phase coordinate Xt is nonempty only if β lies within θ of either 0 or 1/2 modulo1. Indeed, the centers β+j and −β+k must be at distance ≤2θ<1/2, so their integer difference is unique; their midpoint is (j+k)/2, an integer or a half-integer, the same parity for all overlapping pairs. Each intersection interval has radius θ−dist(β,{0,1/2}), hence lies inside either the original unshifted bank or the half-shift bank. Consequently for reflection-invariant nonempty E,
```
some rotated bank covers E  iff  D_{X,0} covers E or D_{X,1/2} covers E.
```
Conversely either listed phase itself is a rotated cover. This is an exact two-rail reduction, not just a bound on average midpoint phase distance. It is stronger than checking independent phases for every component. Arbitrary offset survival is strictly stronger than the anchored physical LRC certificate, so we keep them separate.

## 3. Exhaustive physical finite family, arbitrary heights and arbitrary phase

For each n=6,8,10,12,14 take all n−2 distinct nonmultiples of n in [1,n+8], tail X=nw. Use the exact half-circle width cap from [S573 transfer](https://github.com/eliottcassidy2000/proven-conjectures/commit/e60d7099185a8dda7a7675fa6390813944f4e149). Any w above it is rejected by width even if the tail phase is freely chosen. Reflect intervals to full circle, merge the central half-interval if it meets its reflection, then run the exact phase-free circuit. In the same bank, the coarse cluster test is also counted.

|n|all-short core/tail pairs (half-cap)|short-gap cluster rejects|arbitrary phase cover|unshifted cover|
|---:|---:|---:|---:|---:|
|6|485|474|2|1|
|8|1874|1848|1|1|
|10|9215|9206|1|1|
|12|25339|25330|0|0|
|14|42553|42537|0|0|

All three unshifted covers are scaled AP boards gcd 2. The sole extra rotated cover is n6, core {1,2,3,5}, w=1, with I=(7/30,5/18) and its reflected interval. The allowed common center intersection is exactly H={3/2}, so its unique phase is 1/2; it is *not* a counterexample to usual LRC. At n12 and14 the entire bounded family survives even an adversarial choice of the tail phase at every height. This is stronger than the corresponding fixed-phase result, though still only a prescribed finite core pool. All exact rational arithmetic uses integers within safe ranges.

## 4. Replay

```js
const gcd=(a,b)=>b?gcd(b,a%b):a,ce=(a,b)=>-Math.floor(-a/b);
function fs(N,m,a,b){let qa=Math.floor(a/m),qb=Math.floor(b/m),z=qa*N*(N-1)/2+qb*N;a-=qa*m;b-=qb*m;for(;;){if(a>=m){z+=(N-1)*N*Math.floor(a/m)/2;a%=m}if(b>=m){z+=N*Math.floor(b/m);b%=m}let y=a*N+b;if(y<m)return z;N=Math.floor(y/m);b=y%m;[m,a]=[a,m]}}
function prepare(n){let V=Array.from({length:n+8},(_,i)=>i+1).filter(v=>v%n),P=new Map([["0/1",[0,1]],["1/2",[1,2]]]);for(let v of V)for(let k=0;k<=v;k++)for(let s of [-1,1]){let a=n*k+s,b=n*v;if(a<0||2*a>b)continue;let g=gcd(a,b);a/=g;b/=g;P.set(a+"/"+b,[a,b])}let pts=[...P.values()].sort((a,b)=>a[0]*b[1]-b[0]*a[1]),masks=[];for(let i=0;i<pts.length-1;i++){let [a,b]=pts[i],[c,d]=pts[i+1],x=a*d+c*b,y=2*b*d,mask=0;for(let j=0;j<V.length;j++){let r=x*V[j]%y;if(n*Math.min(r,y-r)<y)mask|=1<<j}masks.push(mask)}return {V,pts,masks}}
function count(n,[a,b,c,d],W){let w=Math.min(W,Math.floor(2*b*d/(n*n*(c*b-a*d))));if(!w)return 0;return w+fs(w,n*b,n*n*a,n*n*a+b)+fs(w,n*d,-n*n*c,-n*n*c+d)}
function covers(n,[a,b,c,d],w){return Math.floor((n*n*w*a+b)/(n*b))>=ce(n*n*w*c-d,n*d)}
function run(n){let {V,pts,masks}=prepare(n),total=0,short=0,one=0,minSum=0,actual=0,nonprim=0,prim=0,maxW=0,bad=[],shortCores=0,oneCores=0;function rec(j,k,S,g){if(!k){total++;let ints=[],s=-1,W=1e9;for(let i=0;i<masks.length;i++){if(!(S&masks[i])){if(s<0)s=i}else if(s>=0){let [a,b]=pts[s],[c,d]=pts[i];ints.push([a,b,c,d]);W=Math.min(W,Math.floor(2*b*d/(n*n*(c*b-a*d))));s=-1}}if(s>=0){let [a,b]=pts[s],[c,d]=pts[pts.length-1];ints.push([a,b,c,d]);W=Math.min(W,Math.floor(2*b*d/(n*n*(c*b-a*d))))}
if(!ints.length)throw Error("no safe core");if(W<=0)return;short+=W;shortCores++;maxW=Math.max(maxW,W);
let mn=W;for(let I of ints){mn=Math.min(mn,count(n,I,W));if(!mn)break}minSum+=mn;if(!mn){one+=W;oneCores++;return}
let best=ints.reduce((a,b)=>count(n,a,W)<=count(n,b,W)?a:b);for(let w=1;w<=W;w++)if(covers(n,best,w)&&ints.every(I=>covers(n,I,w))){actual++;if(gcd(g,n*w)===1){prim++;bad.push([V.filter((_,j)=>S>>j&1),w])}else {nonprim++;bad.push([V.filter((_,j)=>S>>j&1),w])}}return}
for(let i=j;i<=V.length-k;i++)rec(i+1,k-1,S|1<<i,gcd(g,V[i]))}rec(0,n-2,0,0);return {n,cores:total,cells:masks.length,short,zeroCountOneInterval:one,minCountSum:minSum,actualCovered:actual,primitive:prim,nonprimitive:nonprim,maxW,shortCores,oneCores,bad}}

function full(I){let J=I.map(x=>x.slice());for(let z=I.length-1;z>=0;z--){let [a,b,c,d]=I[z],R=[d-c,d,b-a,b];if(J.length&&J.at(-1)[2]*R[1]===R[0]*J.at(-1)[3]){let q=J.at(-1);q[2]=R[2];q[3]=R[3]}else J.push(R)}return J}
function cluster(n,ints,w){const J=full(ints),m=J.length,X=n*w;let breakAt=-1,small=[];for(let i=0;i<m;i++){let [a,b,c,d]=J[i],[e,f]=J[(i+1)%m];if(i===m-1)e+=f;let num=e*d-c*f,den=d*f;let sh=n*X*num<(n-2)*den;small.push(sh);if(!sh)breakAt=i}if(breakAt<0)return true;let start=(breakAt+1)%m;let [a,b]=J[start];let lift=0;for(let z=0;z<m;z++){let i=(start+z)%m;if(z&&i===0)lift++;let [,,c,d]=J[i];if(n*X*((c+lift*d)*b-a*d)>2*b*d)return true;if(!small[i]&&z+1<m){let j=(i+1)%m;let [aa,bb]=J[j];let nextLift=lift+(j===0?1:0);a=aa+nextLift*bb;b=bb}}return false}

function phase(n,ints,w){const J=full(ints),m=J.length,N=n*n*w,lo=[],hi=[];for(let [a,b,c,d] of J){lo.push([N*c-d,n*d]);hi.push([N*a+b,n*b])}let s=0,L=lo[0],U=hi[0];for(let i=0;i<m;i++){let j=(i+1)%m,add=j===0?n*w:0;let [al,bl]=lo[j],[au,bu]=hi[i],[cu,du]=hi[j],[cl,dl]=lo[i];let dlb=ce(al*bu-au*bl+add*bl*bu,bl*bu),dub=Math.floor((cu*dl-cl*du+add*du*dl)/(du*dl));if(dlb>dub)return [false,false];if(dlb!==dub)throw Error("not unique");s+=dlb;if(j===0){if(s!==n*w)return [false,false]}else{let l=[al-s*bl,bl],u=[cu-s*du,du];if(l[0]*L[1]>L[0]*l[1])L=l;if(u[0]*U[1]<U[0]*u[1])U=u;if(L[0]*U[1]>U[0]*L[1])return [false,false]}}return [true,ce(L[0],L[1])<=Math.floor(U[0]/U[1])]}
function calc(n){let {V,pts,masks}=prepare(n),total=0,clusterReject=0,phasePass=0,actualPass=0,pass=[];function rec(j,k,S){if(!k){let ints=[],s=-1,W=1e9;for(let i=0;i<masks.length;i++){if(!(S&masks[i])){if(s<0)s=i}else if(s>=0){let [a,b]=pts[s],[c,d]=pts[i];ints.push([a,b,c,d]);W=Math.min(W,Math.floor(2*b*d/(n*n*(c*b-a*d))));s=-1}}if(s>=0){let [a,b]=pts[s],[c,d]=pts[pts.length-1];ints.push([a,b,c,d]);W=Math.min(W,Math.floor(2*b*d/(n*n*(c*b-a*d))))}for(let w=1;w<=W;w++){total++;if(cluster(n,ints,w))clusterReject++;let [p,q]=phase(n,ints,w);if(p){phasePass++;if(pass.length<8)pass.push({core:V.filter((_,i)=>S>>i&1),w})}if(q)actualPass++;if(q!==ints.every(I=>covers(n,I,w)))throw Error("phase mismatch");}return}for(let i=j;i<=V.length-k;i++)rec(i+1,k-1,S|1<<i)}rec(0,n-2,0);return {n,total,clusterReject,phasePass,actualPass,pass}}for(let n of [6,8,10,12,14])console.log(calc(n));
```

Three archive lenses: [S575 endpoint circuit](https://github.com/eliottcassidy2000/math/commit/8cdeff61b56049e1a676d1ff0f6ff4a71d6e321e), [S48 signed alignment bands](https://github.com/eliottcassidy2000/math/blob/05b1b1785b6289e26588c9b5b4656419e1a3e83c/01-canon/theorems/THM-619-alignment-band-confinement.md), [named paired endpoints](https://github.com/eliottcassidy2000/math/commit/9ca37b535e335deca68965cbe6315dccf5f8f483). The two-rail reflection reduction is the geometric analogue of [negacyclic tournament converse](https://github.com/eliottcassidy2000/proven-conjectures/commit/6989d7a96f5a3e2728fa3b2fa604141b8f80d388): a symmetry imposes a genuine sign-dependent constraint, not just a scalar average. General unrestricted LRC or arbitrary phase for unconstrained cores is not established.

## Wider [1,n+11] core pool

The same full-circuit exact bank extends the arbitrary-phase theorem to the larger pool at n12 and n14. Exhaustive independent two-rail test reproduces the circuit result without use of the winding algorithm.

|n|cores|all-short core/tail pairs|short-gap cluster rejects|arbitrary phase cover|unshifted cover|
|---:|---:|---:|---:|---:|---:|
|12|646646|208581|208569|1|1|
|14|2704156|530224|530189|0|0|

The sole n12 cover is the gcd-2 scaled AP with w=1, core {2,4,6,8,10,14,16,18,20,22}. Thus all primitive cores in both larger finite banks admit a strict witness for arbitrary tail phase and every multiple height. The n14 conclusion allows all 2,704,156 distinct cores (not just a sample).

Standalone wider two-rail replay:
```js
const gcd=(a,b)=>b?gcd(b,a%b):a,ce=(a,b)=>-Math.floor(-a/b);
function fs(N,m,a,b){let qa=Math.floor(a/m),qb=Math.floor(b/m),z=qa*N*(N-1)/2+qb*N;a-=qa*m;b-=qb*m;for(;;){if(a>=m){z+=(N-1)*N*Math.floor(a/m)/2;a%=m}if(b>=m){z+=N*Math.floor(b/m);b%=m}let y=a*N+b;if(y<m)return z;N=Math.floor(y/m);b=y%m;[m,a]=[a,m]}}
function prepare(n){let V=Array.from({length:n+11},(_,i)=>i+1).filter(v=>v%n),P=new Map([["0/1",[0,1]],["1/2",[1,2]]]);for(let v of V)for(let k=0;k<=v;k++)for(let s of [-1,1]){let a=n*k+s,b=n*v;if(a<0||2*a>b)continue;let g=gcd(a,b);a/=g;b/=g;P.set(a+"/"+b,[a,b])}let pts=[...P.values()].sort((a,b)=>a[0]*b[1]-b[0]*a[1]),masks=[];for(let i=0;i<pts.length-1;i++){let [a,b]=pts[i],[c,d]=pts[i+1],x=a*d+c*b,y=2*b*d,mask=0;for(let j=0;j<V.length;j++){let r=x*V[j]%y;if(n*Math.min(r,y-r)<y)mask|=1<<j}masks.push(mask)}return {V,pts,masks}}
function count(n,[a,b,c,d],W){let w=Math.min(W,Math.floor(2*b*d/(n*n*(c*b-a*d))));if(!w)return 0;return w+fs(w,n*b,n*n*a,n*n*a+b)+fs(w,n*d,-n*n*c,-n*n*c+d)}
function covers(n,[a,b,c,d],w){return Math.floor((n*n*w*a+b)/(n*b))>=ce(n*n*w*c-d,n*d)}

function half(n,[a,b,c,d],w){return Math.floor((2*n*n*w*a+2*b-n*b)/(2*n*b))>=ce(2*n*n*w*c-2*d-n*d,2*n*d)}
function check(n){let {V,pts,masks}=prepare(n),tot=0,phase=0,actual=0,cores=0;function rec(j,k,S){if(!k){cores++;let ints=[],s=-1,W=1e9;for(let i=0;i<masks.length;i++){if(!(S&masks[i])){if(s<0)s=i}else if(s>=0){let [a,b]=pts[s],[c,d]=pts[i];ints.push([a,b,c,d]);W=Math.min(W,Math.floor(2*b*d/(n*n*(c*b-a*d))));s=-1}}if(s>=0){let [a,b]=pts[s],[c,d]=pts[pts.length-1];ints.push([a,b,c,d]);W=Math.min(W,Math.floor(2*b*d/(n*n*(c*b-a*d))))}for(let w=1;w<=W;w++){tot++;let x=ints.every(I=>covers(n,I,w)),y=ints.every(I=>half(n,I,w));actual+=Number(x);phase+=Number(x||y)}return}for(let i=j;i<=V.length-k;i++)rec(i+1,k-1,S|1<<i)}rec(0,n-2,0);return{n,cores,tot,phase,actual}}for(let n of [12,14])console.log(check(n));
```

Independent audit and separate exhaustive replay on the five original banks confirms the full circuit logic, the cluster counts, both-rail counts, unique half-shift seam, and exact reflection reduction. The wider banks were checked by both the full circuit and the two-rail algorithm.
