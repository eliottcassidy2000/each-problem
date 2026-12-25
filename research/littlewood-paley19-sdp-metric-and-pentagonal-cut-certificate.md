# Exact order-19 quadratic SDP gap and a four-inequality cut certificate

Littlewood pass 467/5413, pinned index203. [Opus S62b](https://github.com/eliottcassidy2000/math/commit/fe6bba0ce285bda449a882088d854264c12cca28) asks to measure the SDP gap at p=19 and links the changing Walsh landscape to relaxation hierarchies. The [previous complete cube](https://github.com/eliottcassidy2000/each-problem/commit/2c150445807a6915c83e21adbdcd979667c2acde) gives actual integer coefficients and refutes the universal Paley quadratic maximum. Here the actual degree-two SDP has an algebraic optimum, the metric LP has a rational optimum, and two extra odd-card constraints close the latter exactly. These are relaxations of H_2, **not** of the entire higher-degree H.

## 1. The exact SDP relaxation

In the QR ordering (1,4,16,7,9,17,11,6,5) there are m=9 sign slots. Let w_i be 512 times the degree-two pair Walsh coefficient at cyclic distance i, for i=1,2,3,4:
```
w=(62544959772,-106355145636,-3217793412,-92352641764).
```
Let J be the zero-diagonal circulant matrix with entries w_distance/512. The quadratic objective is H_2(x)=x^t J x/2. The Boolean maximum is 862491525808/512 = 1684553761.34375.

For a symmetric circulant J on any odd number m of slots, the SDP max of tr(JX)/2 over X>=0 and diag X=1 is exactly m lambda_max(J)/2. The upper bound is the spectral theorem and tr X=m. To attain it, take the Fourier-mode Gram matrix X_ab=cos(2pi k(a-b)/m) for any maximizing mode k (constant matrix for k=0). It is PSD with diagonal 1 and image in the maximizing real eigenspace. Hence the SDP cannot choose arbitrary eigenvalues separately from the corresponding unit Gram realization.

At p19 the maximizing mode is k=1 or 8 by the exact cubic brackets in the earlier pass. Let a be the unique root of a^3−3a+1=0 in (1.532,1.533). Then
```
SDP_19 = (9/(2*512)) * [(w2-w4)a²+(w1-w4)a−2w2−w3+2w4].
```
Value approximately 2,071,333,025.41928; absolute gap about 386,779,264.07553, positive certified already by the rational cubic bracket. This is a true relaxation gap to the Boolean quadratic optimum, not the difference between quadratic and quartic terms used in some archival displays. At p7 and p11 the maximal constant mode makes the rank-one Paley assignment exactly SDP-optimal, reproducing the audited small cases.

## 2. Rotation-averaged metric LP

For an arbitrary Boolean x define d_i=(1/9)Σ_j 1[x_j≠x_(j+i)] for distances i=1,...,4. The quadratic objective becomes
```
H_2 = [9 Σ w_i + 18 c·d]/512,   c=−w.
```
Every cut distance vector obeys the triangle inequalities and perimeter bound d_a+d_b+d_c<=2 for each triangular distance multiset. The seven possible triples of distances in order nine are (112),(123),(134),(144),(224),(234),(333). Add 0<=d_i<=1, yielding 27 distinct linear constraints.

The metric LP has optimum d=(2,4,4,6)/7. It satisfies all seven types immediately. The following exact rational dual proves optimality. Use four rows
```
A=[[-2,1,0,0],[-1,0,-1,1],[0,2,0,1],[0,1,1,1]]
b=[0,0,2,2]
Y=(112502534836,212809648732,198324641000,235334202616).
7 c = Y^t A,   all Y>0.
```
The four rows are active at the displayed vector. Thus the metric LP optimum for H_2 is 6830739244656/3584 = 1,905,898,226.7455357. It is below the SDP but still above the Boolean optimum. Its own correlation matrix is non-PSD (constant-mode eigenvalue −1/7); the two relaxations are distinct, not nested.

## 3. Four-row certificate closing the quadratic objective

Add just two extra inequalities to the triangle metric LP:
```
9(d1+d2+d3+d4) <= 20
-4d1+3d2-2d3+d4 <= 0.
```
The first is the odd-size cut cardinality bound (at most 4*5 crossing edges of K9). The second is a pentagonal inequality. Take b=(1,-1,1,-1,0,0,0,0,-1), with odd coordinate sum. For every spin vector (Σ b_j x_j)^2>=1, so Σ_(i<j) b_i b_j [x_i≠x_j] <= ((Σ b_i)^2−1)/4=0. Average its nine cyclic translates; the resulting coefficients at the four distances are exactly −4,3,−2,1.

Now form
```
A=[[-2,1,0,0],[-1,0,-1,1],[9,9,9,9],[-4,3,-2,1]]
b=[0,0,20,0]
Y=(1017268020432,1311943198608,264614639396,462393926208).
45 c = Y^t A,  all Y>0.
```
This exact nonnegative dual bounds c·d by 5292292787920/45. It is attained at d=(2,4,6,8)/9, a literal cut consisting of four consecutive negative slots. The four active equations are independent (determinant ±90), so every optimum has that projected vector. Because d1=2/9 means exactly two sign changes around the nine-cycle, the cut is a consecutive block; the total squared-cut bound at equality makes its size exactly 4 or 5. Thus the **only** quadratic maximizers are the 18 rotations/converses of mask15, in the QR gauge. Actual H on that orbit is 1,166,614,794,027, which is less than both Paley and the interval Hamilton maximizer. This exact cut certificate is therefore not a solution of the complete Hamilton optimization.

The construction gives a useful relaxation-level distinction: degree-two SDP exact at 7 and11, nonzero SDP gap at19, triangle inequalities alone also fail, but adding one all-nine cardinality row and one five-slot odd-square row gives a complete dual for the quadratic problem. This is a local cut-polytope certificate, no implication about unrelated Unique Games instances or a global SOS phase transition.

## Replay and discovery

The certificates can be verified directly with four integer dot products each. The underlying 27-row metric chart and a cut-generation discovery use exact small integer Cramer determinants and BigInt comparisons. The latter scans all signed vectors b in {-1,0,1}^9 with odd sum; averaged distinct hypermetrics number 284. A seven-site cut was added by greedy discovery but is unnecessary in the final four-row certificate. Use the exact coefficient table from the earlier full cube (or replace load('data466') by that table) in these snippets:
```js
function det(A){let n=A.length;if(n===1)return A[0][0];let s=0;for(let j=0;j<n;j++)s+=(j%2?-1:1)*A[0][j]*det(A.slice(1).map(r=>r.filter((_,i)=>i!==j)));return s;}
function gcd(a,b){while(b){[a,b]=[b,a%b]}return Math.abs(a)}
let out=[];for(let p of [7,11,19]){let z=load("data466").find(a=>a.p===p),m=z.Q.length,k=(m-1)/2,w=z.coeff.slice(1,k+1).map(BigInt),cq=w.map(x=>-2n*BigInt(m)*x);let cons=[],set=new Set();function put(a,b,label){let key=JSON.stringify([a,b]);if(!set.has(key)){set.add(key);cons.push({a,b,label})}}
for(let i=0;i<k;i++){let a=Array(k).fill(0);a[i]=1;put(a,1,"d"+(i+1)+"<=1");a=a.map(x=>-x);put(a,0,"d"+(i+1)+">=0");}
function d(a,b){let t=Math.abs(a-b);return Math.min(t,m-t)-1;}
for(let a=1;a<m;a++)for(let b=a+1;b<m;b++){let ds=[d(0,a),d(0,b),d(a,b)];for(let j=0;j<4;j++){let r=Array(k).fill(0);for(let i=0;i<3;i++)r[ds[i]]+=j===3||j===i?1:-1;put(r,j===3?2:0,ds.map(x=>x+1).join(",")+":"+j)}}
let best=null,vert=0,ids=[];function rec(i,L){if(L.length<k){for(let j=i;j<cons.length;j++)rec(j+1,L.concat(j));return}let a=L.map(i=>cons[i].a),b=L.map(i=>cons[i].b),D=det(a);if(!D)return;let x=Array.from({length:k},(_,j)=>det(a.map((r,i)=>r.map((v,h)=>h===j?b[i]:v))));if(D<0){D=-D;x=x.map(v=>-v);}if(cons.some(c=>c.a.reduce((s,v,j)=>s+v*x[j],0)>c.b*D))return;vert++;let num=x.reduce((s,v,j)=>s+BigInt(v)*cq[j],0n)+BigInt(D)*BigInt(m)*w.reduce((s,v)=>s+v,0n);if(best===null||num*BigInt(best.D)>best.num*BigInt(D)){best={x,D,num,L};}}rec(0,[]);
let {x,D,num,L}=best;let g=x.reduce((g,a)=>gcd(g,a),D),act=cons.filter(c=>c.a.reduce((s,v,j)=>s+v*x[j],0)===c.b*D);
out.push({p,m,k,cons:cons.length,verticesWithMultiplicity:vert,best:{x:x.map(a=>a/g),D:D/g,num:String(num),den:String(BigInt(D)*(1n<<BigInt(m))),act,chosen:L.map(i=>cons[i])}});}
return out;
```
```js
const z=load("data466").at(-1),m=9,k=4,w=z.coeff.slice(1,5).map(BigInt),cq=w.map(x=>-18n*x);
function det(A){let n=A.length;if(n===1)return A[0][0];let s=0;for(let j=0;j<n;j++)s+=(j%2?-1:1)*A[0][j]*det(A.slice(1).map(r=>r.filter((_,i)=>i!==j)));return s;}
function gcd(a,b){while(b){[a,b]=[b,a%b]}return Math.abs(a)}
let cons=[],seen=new Set(),hyper=[],sh=new Set();function put(a,b,label,cs=cons,st=seen){let key=JSON.stringify([a,b]);if(!st.has(key)){st.add(key);cs.push({a,b,label,key})}}
for(let i=0;i<k;i++){let a=Array(k).fill(0);a[i]=1;put(a,1,"d"+(i+1)+"<=1");put(a.map(x=>-x),0,"d"+(i+1)+">=0")}
function d(a,b){let t=Math.abs(a-b);return Math.min(t,m-t)-1;}
for(let a=1;a<m;a++)for(let b=a+1;b<m;b++){let ds=[d(0,a),d(0,b),d(a,b)];for(let j=0;j<4;j++){let r=Array(k).fill(0);for(let i=0;i<3;i++)r[ds[i]]+=j===3||j===i?1:-1;put(r,j===3?2:0,ds.map(x=>x+1).join(",")+":"+j)}}
for(let mask=0;mask<3**m;mask++){let v=mask,b=[];for(let i=0;i<m;i++){b.push(v%3-1);v=Math.floor(v/3)}let s=b.reduce((a,x)=>a+x,0);if(s%2===0)continue;let a=[0,0,0,0];for(let i=0;i<m;i++)for(let j=i+1;j<m;j++)a[d(i,j)]+=b[i]*b[j];put(a,(s*s-1)/4,b.join(","),hyper,sh)}
function solve(){let best=null;function rec(i,L){if(L.length<4){for(let j=i;j<cons.length;j++)rec(j+1,L.concat(j));return}let a=L.map(i=>cons[i].a),b=L.map(i=>cons[i].b),D=det(a);if(!D)return;let x=Array.from({length:k},(_,j)=>det(a.map((r,i)=>r.map((v,h)=>h===j?b[i]:v))));if(D<0){D=-D;x=x.map(v=>-v);}if(cons.some(c=>c.a.reduce((s,v,j)=>s+v*x[j],0)>c.b*D))return;let num=x.reduce((s,v,j)=>s+BigInt(v)*cq[j],0n)+BigInt(D)*9n*w.reduce((s,v)=>s+v,0n);if(best===null||num*BigInt(best.D)>best.num*BigInt(D)){best={x,D,num,L};}}rec(0,[]);return best;}
let steps=[];for(let iter=0;iter<15;iter++){let b=solve(),g=b.x.reduce((a,c)=>gcd(a,c),b.D),x=b.x.map(a=>a/g),D=b.D/g,best={x,D,num:String(b.num),den:String(BigInt(b.D)*512n)};let cuts=hyper.map(c=>({c,gap:c.a.reduce((s,v,j)=>s+v*x[j],0)-c.b*D})).filter(a=>a.gap>0&&!seen.has(a.c.key)).sort((a,b)=>b.gap-a.gap);steps.push({best,violated:cuts[0],nc:cons.length});if(!cuts.length)break;let {a,b:rhs,label}=cuts[0].c;put(a,rhs,label);}
return {nh:hyper.length,steps,cons};
```

## Cross-index

* [Gilbreath saturated quintic pentagonal boundary](https://github.com/eliottcassidy2000/math/blob/cf2c7c6e0b690d9f1707a64231831a3d79334f8a/05-knowledge/results/riemann_gilbreath_quintic_saturation_pentagonal_boundary_20261212.md): the same odd-five cut inequality can detect a physical obstruction missed by smaller marginals; this is not a proof for prime gaps.
* [Covering-min LP lower bound](https://github.com/eliottcassidy2000/math/blob/cf2c7c6e0b690d9f1707a64231831a3d79334f8a/04-computation/covering_min_lp_lower_bound_klein.py): separate a feasible relaxation from an exact dual with a realizable equality witness.
* [LRC weighted cyclic odd bank](https://github.com/eliottcassidy2000/math/blob/cf2c7c6e0b690d9f1707a64231831a3d79334f8a/04-computation/lrc14_owner_weighted_odd_bank_thm2527.py): the translation-invariant physical cut profile is the small register; marked signed inequalities supply what raw autocorrelation loses.
* [Peer's score-constant voltage residual](https://github.com/eliottcassidy2000/math/commit/cab06554ac5711ede892e32aee8ce15748d2e8c3): a certificate for one projection can be exact in its own scope while not proving all local ordering. The gap here is explicit rather than inferred from a missing numerical optimizer.
