# Transfer 2362 — all-height generated triple collision and the exact singleton-context ray

Historical S71 metadata [e1f49b](https://github.com/eliottcassidy2000/math/commit/e1f49b5f1f2b9aebe289337559c6cd75c43bf3f1); actual [compatibility scout](https://github.com/eliottcassidy2000/math/commit/f839347955b1a5aaedbe7eef5a12a315b52e68dc), [depth-law split](https://github.com/eliottcassidy2000/math/commit/f0d5743ec0aef45a8a3b419c453c09bf724a739e), [relation-code bridge](https://github.com/eliottcassidy2000/math/commit/e037768f17250193aa0fd87e9187ad25ea03f033), [final renumbering HYP-2727](https://github.com/eliottcassidy2000/math/commit/1b700113cad81fde04704b9dd87f099d1425266d). The source's requested singleton generated-word exclusion is proved for **every primitive three-site block**, not just the finite span-13 bank. This is a generated independent-carrier context theorem, not the unrestricted LRC or a coherent context-merging theorem.

## 1. Exact three-site collision compiler at arbitrary span
Fix integer p≥2, let x,θ be independent uniform circle phases, color the three sites θ, θ+a x, θ+b x by their p equal half-open sectors. Normalize 0<a<b and gcd(a,b)=1 (translation and common dilation preserve the law). Write C_p(a,b) for probability all three sites occupy one sector.

The endpoint pair at positions 0,b agrees with probability 1/p. Condition on x=(j+v)/b, with j uniform 0..b−1. The endpoint event depends on v,θ only. Within that event the endpoints have short lifted distance ≤1/p. The middle phase a x mod1 runs over a b-grid because gcd(a,b)=1. In the near-zero endpoint chart, j=0 gives the interpolation of endpoint positions; in the near-one chart, j=b−1 does the same along the negative short arc. Thus at least one grid point lies in their common sector, with at most ceil(b/p) almost everywhere. In particular
```
C_p(a,b)=1/(pb) for b≤p,
1/(pb)≤C_p(a,b)≤ceil(b/p)/(pb) for all b.
```

There is also an exact constant-sized floor formula for arbitrary b. Define
```
S_p(n)=Σ_{k=1}^{floor(n/p)}(n−pk)²
      = q n²−n p q(q+1)+p² q(q+1)(2q+1)/6, q=floor(n/p).
C_p(a,b) = (1/(pb)) [1+(S_p(b)−S_p(a)−S_p(b−a))/(a(b−a))].
```
Derivation: by symmetry the near-zero and near-one endpoint charts contribute equally. Let s=1/p and λ=a/b. In the near-zero chart, after shifting the sector origin, (v,z) with v,z≥0, v+z≤s has uniform area density, where z is the first point's coordinate within its sector. The third phase is z+λv shifted by integer k/b. For k≥0 its success condition is z+λv≤s−k/b; for negative k, use z→s−v−z and λ→1−λ. The shifts satisfying |k|<b/p are distinct mod b (zero-area endpoints irrelevant). In a unit simplex, CDF of Z+λV is Fλ(t)=t²/λ−(t−λ)_+²/[λ(1−λ)] for 0≤t≤1, by triangular area subtraction. The k=0 shift always succeeds. Hence
```
C_p(a,b)= (1/(pb))[1+Σ_(1≤k<b/p)( Fλ(1−pk/b)+F_(1−λ)(1−pk/b) )].
```
Expand the squares and use the stated floor sums to get the compact formula. Equivalent simplex formula independently verified. 57 primitive triples b≤13 directly integrated in p=7 sector laws, every value agreeing exactly.

For p≥5 and all non-AP primitive triples (b≥3), ceil(b/p)/b≤1/3. Proof: b≤p gives 1/b≤1/3; for b>p, write b≥(m−1)p+1 for m=ceil(b/p)≥2, and (m−1)p+1≥3m for p≥5. Thus C_p(a,b)≤1/(3p), achieved by b=3, while C_p(1,2)=1/(2p). The uniform collision gap δ=C_p(1,2)−C_p(a,b)≥1/(6p) is sharp; at p=7 only b=3 attains it (bound strict for b≥4).

## 2. Every generated singleton-context triple has exactly one signed atom direction
All three pair-collision probabilities equal 1/p since each nonzero difference multiplies Haar x. If H is number of occupied full sectors, its law is (C,3/p−3C,1−3/p+2C) at H=1,2,3. Thus the consecutive-minus-challenger difference is δ(1,−3,2), not an arbitrary three-depth signed law.

The anchor sector 0 is discarded. Conditional on H=h the cyclic shift symmetry puts any particular sector in the complement with probability (p−h)/p. Let T be the number of empty **inner** sectors. E[binom(T,j)|H=h]=(p−j)/p·binom(p−h,j), by counting all j-subsets of missing full sectors and excluding the distinguished sector. Now add r independent singleton phase draws in the same generated context. Any named j-subset remains missing with probability ((p−j)/p)^r. Therefore the exact factorial difference after these draws is
```
W_j = δ ((p−j)/p)^(r+1)
      [ binom(p−1,j) − 3 binom(p−2,j) + 2 binom(p−3,j) ].
```
All challenger dependence is one scalar δ. For total p sites (r=p−3), the exact origin gain is
```
Q0 = δ (p−2)(p−3)!/p^(p−3).
```
To see this directly, let g_r(t) be probability r singleton draws hit every one of t specified colors. For t=r it equals r!/p^r; t=r−1 permits either a repeated target or one of the four non-target colors and equals (p+4)/2 times r!/p^r. For H=1 no cover is possible. For H=2 only T=r (probability (p−2)/p) can cover. For H=3 the T=r−1 and T=r probabilities are (p−3)/p and 3/p. Combining −3 and +2 coefficients yields the factor p−2. For p≥5 and b≥3 the sharp minimum is (p−2)(p−3)!/(6 p^(p−2)).

At p=7:
```
W/δ = (0,−7776,−9375,−2048,486,96,1)/16807
Q0/δ =120/2401
Q/Q0 = (1,4,−3/2,−109/30,1/40,3/28,1/840)
(|W1|+|W2|)/Q0=5717/280
min Q0=20/16807.
```
In particular W1 alone never vanishes for a strict primitive nonconsecutive triple with this context; the entire normalized direction is independent of span or arithmetic relation-code support. The smallest gain and normalized vector in S71's singleton scout are explained exactly, for all heights, rather than empirically. This answers part of the physical-realization challenge from the [abstract Chebyshev tax](https://github.com/eliottcassidy2000/each-problem/commit/dd25c7495f3d1f227106fa2f1f91dee1609a4dc3): in this generated family the signed atom kernel cannot even hide its first moment, so none of the abstract low-moment-hidden optimal directions or Gaussian sign windows can be approximated after normalization. It is stronger than simply fixing a common mean. It does not apply to arbitrary coherent context merges or arbitrary physical rows.

## 3. Remaining finite context scout
The literal S71 final_missed_count_law calls the archived S64 product engine at slab midpoints. This is exact for all-singleton context (the context's conditional law is constant), but not for a general product of multiple affine coherent-block laws. Apply the full polynomial histogram quadrature in [2360](https://github.com/eliottcassidy2000/each-problem/commit/c3439172a0bd70ca1db2c0c431e8706f5035adef) before trusting the coherent-context extrema. The shape-selection step is unaffected because it integrates a SINGLE affine block law; independent exact reconstruction produced 72 frontier shapes in the original counts 56,7,8,1. All **318** original generated-context comparisons were recomputed by exact rational quadrature of the full OR-convolved mask histograms. The midpoint run reproduces the reported original outputs; after correction, all 318 origin gains are still positive, B2/q0 is nonpositive in 59, U4/q0 is always positive and tail45/q0 always nonnegative. The sharp frontier values change:
| coordinate | old midpoint | exact quadrature | corrected witness (shape; context partition) |
|---|---:|---:|---|
| q0 | 20/16807 | 20/16807 | 0,1,3; 1+1+1+1 |
| tax | 136551/61661 | 209639/96125 | 0,1,2,3,5; 2 |
| W1 | 0/1 | 0/1 | 0,1,2,4; 1+1+1 |
| W12 | 144154/63487 | 44432/19733 | 0,1,2,4,5; 2 |
| W123 | 284898/63487 | 438544/98665 | 0,1,2,4,5; 2 |
| b2 | -1135/282 | -1135/282 | 0,1,3,4; 1+1+1 |
| u4 | 2187/2005 | 209/188 | 0,1,3,4; 1+1+1 |
| tail | 182/2005 | 21/188 | 0,1,3,4; 1+1+1 |
This is finite coherent-word evidence only; no all-shape context merging claim.

## 4. Bounded replay
```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function* comb(n,k,base=[],j=1){if(!k){yield [0,...base];return}for(let i=j;i<=n-k+1;i++)yield*comb(n,k-1,[...base,i],i+1)}
function limit(B,C,p=7){let all=[...B,...C];for(let a of C)for(let b of C)if(a>b)all.push(a-b);let D=1;for(let a of all)if(a)D=D/gcd(D,a)*a;let cuts=new Set([0,p*D]);for(let a of all)if(a)for(let j=0;j<=p*a;j++)cuts.add(j*D/a);let U=[...cuts].sort((a,b)=>a-b),num=0,M=2*D,full=(1<<p)-1;for(let i=1;i<U.length;i++){let a=U[i-1],b=U[i],u=a+b;let mask=0;for(let v of B)mask|=1<<(Math.floor(v*u/M)%p);let bounds=new Set([0,M]),P=C.map(v=>v*u);for(let v of P)if(v%M)bounds.add(M-v%M);let F=[...bounds].sort((a,b)=>a-b);for(let j=1;j<F.length;j++){let f=F[j-1]+F[j],cm=0;for(let v of P)cm|=1<<(Math.floor((2*v+f)/(2*M))%p);for(let s=0;s<p;s++){if((mask|(((cm<<s)|(cm>>(p-s)))&full))===full)num+=(b-a)*(F[j]-F[j-1])}}}let den=p*p*D*M,g=gcd(num,den);return [num/g,den/g]}
function G(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}
function Q(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=G(a,b);return[a/g,b/g]}
function add(a,b){return Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1])}function neg(a){return[-a[0],a[1]]}function sub(a,b){return add(a,neg(b))}function mul(a,b){return Q(a[0]*b[0],a[1]*b[1])}function div(a,b){return Q(a[0]*b[1],a[1]*b[0])}function floor(a){let q=a[0]/a[1];return a[0]<0n&&a[0]%a[1]!==0n?q-1n:q}function phi(t){let f=sub(t,Q(floor(t)));return mul(f,sub(Q(1),f))}

function productAll(blocks,p=7){let det=[];for(let B of blocks)for(let a of B)for(let b of B)if(a!==b)det.push(Math.abs(a-b));for(let B of blocks)det.push(...B.filter(x=>x));let D=1;for(let n of det)D=D/gcd(D,n)*n;let cuts=new Set([0,p*D]);for(let n of det)for(let j=0;j<=p*n;j++)cuts.add(j*D/n);let U=[...cuts].sort((a,b)=>a-b),g=blocks.length,full=(1<<p)-1,weights=[];for(let i=0;i<=g;i++){let poly=[Q(1)];for(let j=0;j<=g;j++)if(i!==j){let q=Array.from({length:poly.length+1},()=>Q(0));for(let k=0;k<poly.length;k++){q[k]=add(q[k],mul(poly[k],Q(-j,i-j)));q[k+1]=add(q[k+1],mul(poly[k],Q(g,i-j)))}poly=q}weights.push(poly.reduce((s,x,k)=>add(s,div(x,Q(k+1))),Q(0)))}function evalAt(u){let hist=Array.from({length:1<<p},()=>0n);hist[1]=1n;let m=D*g*2;for(let B of blocks){let walls=new Set([0,p*m]);for(let c of B)for(let k=Math.ceil(c*u/m);k<=Math.floor(p+c*u/m);k++)walls.add(k*m-c*u);let V=[...walls].sort((a,b)=>a-b),h=Array.from({length:1<<p},()=>0n);for(let j=1;j<V.length;j++){let v=V[j-1]+V[j],mask=0;for(let c of B)mask|=1<<(Math.floor((2*c*u+v)/(2*m))%p);h[mask]+=BigInt(V[j]-V[j-1])}let out=h.map(()=>0n);for(let i=0;i<hist.length;i++)if(hist[i])for(let j=0;j<h.length;j++)if(h[j])out[i|j]+=hist[i]*h[j];hist=out}return hist.map(h=>Q(h,BigInt(p*m)**BigInt(g)))}let z=Array.from({length:1<<p},()=>Q(0)),old=z.map(()=>Q(0));for(let i=1;i<U.length;i++){let a=U[i-1],b=U[i],w=Q(b-a,p*D);for(let j=0;j<=g;j++){let h=evalAt(2*(g*a+j*(b-a)));for(let k=0;k<h.length;k++)z[k]=add(z[k],mul(w,mul(weights[j],h[k])))}let h=evalAt(g*(a+b));for(let k=0;k<h.length;k++)old[k]=add(old[k],mul(w,h[k]))}return {exact:z,midpoint:old}}
function S(n,p){let a=BigInt(n),q=a/BigInt(p),v=BigInt(p);return q*a*a-a*v*q*(q+1n)+v*v*q*(q+1n)*(2n*q+1n)/6n}function triple(a,b,p){return div(add(Q(1),Q(S(b,p)-S(a,p)-S(b-a,p),BigInt(a)*BigInt(b-a))),Q(p*b))}
let count=0;
for(let b=2;b<=13;b++)for(let a=1;a<b;a++)if(gcd(a,b)===1){
 const law=productAll([[0,a,b]]).exact;
 // bit 0 is the fixed discarded anchor, so mask 1 means all sites hit color 0.
 const q=mul(Q(7),law[1]);
 if(q.join()!==triple(a,b,7).join())throw Error("mismatch");
 count++;
}
if(count!==57)throw Error("wrong test bank");
```

For the exact frontier replay append the following code (moment and frontier functions are given to make the corrected bank reproducible):
```js
function pop(n){let c=0;while(n){c++;n&=n-1}return c}function bin(n,k){if(k>n)return 0;let r=1;for(let i=1;i<=k;i++)r=r*(n-i+1)/i;return r}function moments(P,A,p=7){let Qatom=Array.from({length:p},()=>Q(0));for(let m=0;m<P.length;m++){let t=p-pop(m);if(t===p)continue;Qatom[t]=add(Qatom[t],sub(P[m],A[m]))}let W=Qatom.map((_,j)=>Qatom.reduce((s,q,t)=>add(s,mul(q,Q(bin(t,j)))),Q(0)));let even=Q(0),odd=Q(0),e=Q(0),o=Q(0);for(let j=0;j<p;j++){let a=W[j][0]<0n?neg(W[j]):W[j];if(j%2){odd=add(odd,a);o=add(o,W[j])}else{even=add(even,a);e=add(e,W[j])}}let share=div(odd,add(odd,even));return{Qatom,W,even,odd,share,signedOdd:(o[0]<0n?neg(o):o)[0]*(e[0]<0n?neg(e):e)[1]>(e[0]<0n?neg(e):e)[0]*(o[0]<0n?neg(o):o)[1]}}
function* combinations(n,k,B=[],i=1){if(!k){yield[0,...B];return}for(let j=i;j<=n-k+1;j++)yield*combinations(n,k-1,[...B,j],j+1)}function* part(n,m=n,B=[]){if(!n){yield B;return}for(let i=Math.min(n,m);i>=1;i--)yield*part(n-i,i,[...B,i])}function capacity(H){let Z=Array.from({length:128},()=>Q(0));for(let h=0;h<128;h++)if(H[h][0])for(let s=h;;s=(s-1)&h){Z[s]=add(Z[s],H[h]);if(!s)break}return Z}function compare(a,b){return a[0]*b[1]-b[0]*a[1]}function frontier(){let out=[];for(let k=3;k<=6;k++){let C=Array.from({length:k},(_,i)=>i),base=capacity(productAll([C]).exact);for(let B of combinations(k===3?13:k+2,k-1)){if(B.reduce(gcd,0)!==1||B.join()===C.join())continue;if(k!==3&&(B.reduce((s,b,i)=>s+b-i,0)>4||B.some((b,i)=>b-i>2)))continue;let Z=capacity(productAll([B]).exact);if(Z.some((z,m)=>!(m&1)&&pop(m)>0&&pop(m)<=4&&compare(z,base[m])>0n))out.push(B)}}return out}function report(F){let out=[];for(let B of F){let k=B.length,C=Array.from({length:k},(_,i)=>i);for(let P of part(7-k)){let blocks=P.map(n=>Array.from({length:n},(_,i)=>i));let A=productAll([...blocks,C]),D=productAll([...blocks,B]);out.push({B,P,exact:moments(A.exact,D.exact),old:moments(A.midpoint,D.midpoint)})}}return out}
const bank=frontier();if(bank.length!==72)throw Error("frontier");
const rows=report(bank);if(rows.length!==318||rows.some(r=>r.exact.Qatom[0][0]<=0n))throw Error("positive margin");
```
Independent audit verified the grid bound, simplex formula, factorial transformation, sharp uniform singleton margin and all seven normalized atom coefficients.
