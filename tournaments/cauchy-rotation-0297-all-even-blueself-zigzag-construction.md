# Rotation 297 — opus S3: explicit blueself construction at EVERY even order

Pinned [S3](https://github.com/eliottcassidy2000/math/commit/4ce37597c0d038f4d66d74efd0921d7b50c2a5e0), THM-023, proves the necessary even-order boundary condition but only checks existence at small even sizes. Rotation274 gives the exact centralizer compiler and finite census. Here we close sufficiency with an explicit zigzag-cycle construction and a half-cycle cut. This does not reinstate the already refuted blueself-maximizer conjecture.

Use n=2m≥4, natural path 0→1→...→n−1, J(i)=n−1−i. Let τ be the clock position in zigzag order

  0,1,3,5,...,2m−1,2m−2,2m−4,...,2,

so τ(2a)=−a mod n, τ(2a−1)=a. J adds m to τ. The unmodified clock successor π increases τ by1 modn. For a directed ordered pair (x,y), a flip-comparing isomorphism is forced by

  orientation(πx,πy)=orientation(x,y) toggled iff |πx−πy|>1.

Demand also anti-symmetry under J and all literal path directions. The constraints are exactly rotation274's GF(2) system, but below we solve structurally.

Every forward backbone arc has a unique clock difference d∈{1,...,n−1}. If d odd, endpoints on the short unwrapped expression are τ(x)=−(d−1)/2, τ(y)=(d+1)/2, centered at 1/2. If d even, endpoints are m−d/2,m+d/2, centered at m. Reflection sends forward path contacts to backward ordered contacts with the same difference; each ordered difference orbit therefore has two antipodal contacts (one forward, one backward).

### m even (n divisible by four)

Use full clock successor π. Every ordered pair orbit has n elements; its two backbone contacts are antipodal, and across any half-cycle there is exactly one contact. Propagate the pinned forward orientation by toggling at every nonpath image. Full round has n−2 toggles (even), half-round has m−1 (odd), so consistency AND J anti-symmetry hold. Reverse ordered difference assignments agree automatically since the constraints reverse and respect the opposite pinned path directions. At difference m, reversing an ordered pair is itself the half-step J, already enforced. Thus precisely one skew board with this π is produced, GS and flip-isomorphic. This explains the observed exact no-free-component solution without search.

### m odd (n=4k+2)

Write m=2k+1. Split the zigzag clock into two contiguous halves of length m, with cutting boundaries at half-integers β and β+m, where

  β=(k+1)/2 when k even, β=−k/2 when k odd.

Let π advance by one independently and cyclically within each half. Equivalently take the unmodified n-cycle successor and exchange its images at the two last vertices of these halves. J exchanges halves and commutes with π. In the original natural labels that exchange occurs at i=k+(−1)^(k+1), J(i), as verified by τ formula.

We prove every ordered pair orbit of the modified π meets exactly one backbone contact (counting forward or backward). Write δ∈{1,...,m−1}. The original forward backbone at distance δ and at distance δ+m have shorter clock chords of lengths δ and m−δ. Their centers modulo m are 0 and 1/2 in opposite order (since m odd). The distances from β to these two centers on the circle of circumference m sum EXACTLY to m/2 by the choice of β: for k even they are β and β−1/2, for k odd they are |β| and |β|+1/2. A shorter chord crosses one of the two cut boundaries iff this center distance is strictly smaller than half its chord length. Equality is impossible because actual chord endpoints are integers and cuts half-integers. Because the distances sum to m/2 and the two half lengths also sum to m/2, exactly one of the two chords crosses and the other stays within a half.

Now identify each half with Z_m in successor order, J mapping identical indices to the other half. Within-half unordered difference classes δ↔−δ get exactly one path contact per half: among the two original forward distance pairs {δ,δ+m} and {m−δ,2m−δ}, the two noncrossing contacts are reflected counterparts, so each half receives one; ordered directions ±δ are both pinned by that contact. Across the halves the same two original distance families have one crossing contact and its reflection, providing exactly one contact for each ordered A-to-B difference δ and −δ. The remaining difference zero comes from the single original d=m path edge joining J-mates, necessarily crossing. These account for all 2m−1 path edges. Every such ordered pair orbit under π has m entries and exactly one contact; its other m−1 toggles are even. Propagation of the prescribed orientation is consistent. J and ordered reversal take each orbit to its corresponding orbit with its reversed pinned contact, so propagation obeys anti-symmetry and skewness. For the cross difference zero, J equals pair reversal, again consistent. This yields an actual GS board with π a flip-isomorphism, with no remaining free variables.

Together these give a construction for every n even≥4; n2 is trivial. Odd n impossible by the exact endpoint score law in rotation294 (flip changes C3 parity). **Thus blueself exists iff n is even**, now with the missing all-even constructive half of THM-023 proved. The self-flip board is not asserted to maximize H; n8 already refuted that.

## Independent finite replay

Parity union-find on all unordered pairs with pinned path, J constraint, and the explicit π verifies every even n4..80. At each tested order the selected isomorphism permits exactly one board (zero free components). The code also independently tries every reflection-pair swap in the full zigzag successor at n≡2mod4: through n82 exactly the predicted exchanged position is feasible. The uniqueness of *swap position* at all orders is not claimed; the all-even existence proof selects a specific one.

Three roots: S3 blueself endpoint parity, opus S2 pin/tournament sigma, rotation274 centralizer compiler. The peer blue-origin divisor clock emphasizes specifying actual rotation stabilizers, not simply counting reflection flags; here one paired cut changes the cycle period and makes every physical pair orbit compatible with exactly one fixed path contact. This is a constructive all-even object, not a Chan–Pak extremal result.

## Replay
```js
function solve(n,p){let E=[],idx=Array.from({length:n},()=>Array(n).fill(-1));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){idx[i][j]=idx[j][i]=E.length;E.push([i,j])}let N=E.length,par=Array.from({length:N+1},(_,i)=>i),ds=Array(N+1).fill(0);function root(x){if(par[x]!==x){let t=par[x];par[x]=root(t);ds[x]^=ds[t]}return par[x]}function join(a,b,c){let u=root(a),v=root(b),z=ds[a]^ds[b]^c;if(u===v)return z===0;par[u]=v;ds[u]=z;return true}for(let i=0;i<n-1;i++)if(!join(idx[i][i+1],N,1))return false;for(let i=0;i<N;i++){let [a,b]=E[i];if(!join(i,idx[n-1-a][n-1-b],0))return false;let c=p[a],d=p[b];if(!join(i,idx[c][d],+(Math.abs(c-d)>1)^+(c>d)))return false}let r=root(N),free=new Set;for(let i=0;i<N;i++)if(root(i)!==r)free.add(root(i));return {free:free.size}}function perm(n){if(n%4===0)return Array.from({length:n},(_,i)=>i===0?1:i===n-1?n-2:i%2?i+2:i-2);let m=n/2,a=[0,...Array.from({length:m-1},(_,i)=>2*i+1)],p=Array(n);for(let i=0;i<m;i++){p[a[i]]=a[(i+1)%m];p[n-1-a[i]]=n-1-p[a[i]]}return p}function test(){let out=[];for(let n=4;n<=80;n+=2)out.push({n,p: n<=14?perm(n):null,res:solve(n,perm(n))});return out}function swaps(n){let base=Array.from({length:n},(_,i)=>i===0?1:i===n-1?n-2:i%2?i+2:i-2),yes=[];for(let i=0;i<n/2;i++){let p=base.slice(),j=n-1-i;[p[i],p[j]]=[p[j],p[i]];let r=solve(n,p);if(r)yes.push([i,r.free])}return yes}
function explicit(n){let p=Array.from({length:n},(_,i)=>i===0?1:i===n-1?n-2:i%2?i+2:i-2);if(n%4===2){let k=(n-2)/4,i=k+(k%2?1:-1),j=n-1-i;[p[i],p[j]]=[p[j],p[i]];}return p;}
for(let n=4;n<=80;n+=2)console.log(n,solve(n,explicit(n)));
for(let n=6;n<=82;n+=4)console.log(n,swaps(n));
```
