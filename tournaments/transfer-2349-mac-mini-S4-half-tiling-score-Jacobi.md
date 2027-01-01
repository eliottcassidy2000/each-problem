# mac-mini S4 transfer 2349: the reflected half-tiling score covariance is a pinned path Jacobi matrix

Sources read: [mac-mini June20 S4](https://github.com/eliottcassidy2000/math/commit/04cbfa8b5326bc11b561a3a635e702122c52b8a9), [THM-549 original](https://github.com/eliottcassidy2000/math/blob/04cbfa8b5326bc11b561a3a635e702122c52b8a9/01-canon/theorems/THM-549-halftiling-complement-quotient.md), [later correction](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/01-canon/theorems/THM-549-halftiling-complement-quotient.md), [THM-552 parity](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/01-canon/theorems/THM-552-c3-parity-dichotomy-self-converse.md), [S20 marked parity](https://github.com/eliottcassidy2000/each-problem/commit/0b80ad6059027fc98cdd56613cc1fcde71396b53). The half-tiling coordinate word parametrizes the FIXED subcube of the global reflection, not all reflection orbits. This distinction is crucial for an exact covariance theorem; the fixed subcube's score law is very different from that of the full cube even though their average triangle counts agree at even order.

## 1. Exact signed orbit score chart

Let n=2m or 2m+1, m≥1. Pin the descending Hamilton path n→...→1. Let φ(i)=n+1−i and restrict to tournaments satisfying T=φ(T^op), with each nonspine reflection orbit oriented uniformly and independently. There are H=floor((n−1)^2/4) free orbit bits. Use i=1,...,m as left representative labels, define S_i=2d_i−(n−1), d_i outscore. The reflected scores have S_{φ(i)}=−S_i; at odd order the center score is fixed at 0.

**Theorem (literal independent vector bank).** S=−e1+Σ ε_v v, with independent fair signs. The vectors v are:
- e_i+e_j for every i<j≤m (two reflected cross edges);
- e_i−e_j for i<j≤m with j−i≥2 (two reflected same-shore nonspine edges);
- odd n: two copies of e_i for i<m, one copy e_m (mirror and center-contact orbits);
- even n: one copy e_i for i<m, no copy e_m (mirror orbit except the innermost pinned pair).

For each pair orbit choose ε sign to match the direction of its score change. The pinned path contributes mean −1 at the first left vertex and zero at every remaining left vertex; all reflected opposite scores follow from the converse relation. This proves the list. In particular the characteristic function of S is
E exp(i θ·S)=exp(−iθ_1)∏_{i<j}cos(θ_i+θ_j)∏_{j−i≥2}cos(θ_i−θ_j)∏_i cos(θ_i)^{ℓ_i},
where ℓ_i is the singleton multiplicity above. It determines the entire reflected score census; no independent-vertex approximation is made.

## 2. Covariance and spectrum

Let α=n−3, A(P_m) the adjacency of the ordinary m-vertex path. The covariance matrix is exactly
Γ=α I_m+A(P_m)+e1 e1^T.
Each sum-vector adds +1 to its offdiagonal pair, its difference-vector subtracts 1, leaving only adjacent entries; the singletons and missing neighbor pairs give diagonal α+1 at i=1 and α elsewhere. Mean μ=−e1. This includes m=1.

Thus eigenvalues are
λ_j=n−3+2 cos((2j−1)π/(2m+1)), j=1,...,m.
Indeed the eigenvalue recurrence for A(P_m)+e1 e1^T has ghost conditions x0=x1 and x_{m+1}=0; choose x_i=sin((m+1−i)θ), and solve sin((m+1)θ)=sin(mθ). The corresponding distinct angles θ=(2j−1)π/(2m+1) yield a full basis. The characteristic polynomial of the unshifted pinned path is U_m(z/2)−U_{m−1}(z/2) in Chebyshev polynomials of the second kind, by tridiagonal determinant recurrence. This produces a literal mixed boundary condition and ties the even/odd half-tiling to a Jacobi matrix rather than a numerical shape analogy.

## 3. Exact triangle moments: fixed-family variance is asymptotically doubled

For any tournament c3=(n³−n)/24−Σ_v S_v²/8. The reflected family therefore satisfies c3=(n³−n)/24−||S||²/4. As tr Γ=mα+1 and ||μ||²=1,
E_fix c3=(n³−n)/24−(mα+2)/4.

For independent Rademacher signs, expanding ||S||² gives the centered linear terms 2 Σ μ·v ε_v and pair terms 2 Σ_{v<w} v·w ε_v ε_w. Orthogonality yields Var(||S||²)=4 μ^T Γ μ+2(tr Γ²−Σ||v||⁴). Here μ^TΓμ=α+1, trΓ²=mα²+2α+2m−1, (m−1)² doubleton vectors contribute 4 each to Σ||v||⁴, and ℓ=2m−1 odd or m−1 even singletons contribute 1 each. Thus
Var_fix c3=[mα²+4α+2m+1−4(m−1)²−ℓ]/8.
Equivalently odd n gives (2m³−6m²+10m−5)/4, even n gives (2m³−8m²+13m−7)/4.

For comparison, the full descent-spine cube has all-score mean μ_full=e_n−e_1 and covariance L(K_n−P_n). For n≥3 the two endpoint free degrees are n−2, the others n−3, μ_full^T L μ_full=2n−2. The same quadratic computation with the full vector penalty 1/8 and free-edge vectors of squared norm 2 proves
E_full c3=(binom(n,3)+n−2)/4,
Var_full c3=(n³−7n²+20n−16)/32.
The reflected and full means differ by exactly 0 at even order, and (n−3)/8 at odd order. Meanwhile Var_fix/Var_full→2. Conditioning on the reflection-fixed subcube does not reproduce the full distribution; the higher variance quantifies a concrete cost.

## 4. Literal parity exposure and weighted quotient

For odd n all S_i even. Flipping orbit vector v changes c3 by ±v·(S−ε_v v); mod2 its effect is ||v||². Therefore c3 parity is exactly the XOR of the ℓ=2m−1=n−2 singleton orbit bits, where the zero bits denote the descending transitive board. In the reflected family observing any collection of orbit bits that omits at least one singleton yields no information on c3 parity; observing all singletons determines it. Thus the minimum informative marked bank is precisely the set of mirror/center singleton orbits, of size n−2. At even n all S_i odd, the parity change under any orbit flip is zero, and the transitive origin establishes c3 always even. This strengthens the known parity dichotomy with an exact marked observability threshold.

Let F=binom(n−1,2). The global quotient by φ+converse has (2^F+2^H)/2 orbits, not 2^H. For any reflection-invariant f, the orbit-sum of f is (sum_full f+sum_fix f)/2, by separating fixed and two-element orbits. Applied to c3 it gives exact quotient mean
(2^F E_full c3+2^H E_fix c3)/(2^F+2^H).
At even order it still equals the full mean, despite the different variance. For n≥4, using full parity bias b=2^(-floor((n−1)/2)) (S20), the quotient parity bias is
(2^F b+1_{n even}2^H)/(2^F+2^H).
At n=3 use b=0 directly. This gives the weighted observable quotient, not the false 2^H reduction for arbitrary tournament search.

## 5. Verification

Independent analytical audit checked orbit vectors, signed convention for XOR, covariance spectrum and moment algebra including n=2,3. Direct enumeration of reflection-fixed boards n=2..9 (70,231 boards) verified score means, every covariance entry, exact triangle mean and variance, parity, and literal XOR. The code is below. It constructs physical edge orbits before reading degrees; it does not simulate the predicted covariance model.

```js
console.log((()=>{
const assert=(x,m)=>{if(!x)throw Error(m)};
let out=[];
function test(n){
 const m=Math.floor(n/2),all=[];for(let i=0;i<n;i++)for(let j=i+2;j<n;j++)all.push([i,j]);
 const map=new Map(all.map(([i,j],k)=>[i*n+j,k])),used=new Set(),orb=[];
 for(let k=0;k<all.length;k++)if(!used.has(k)){let [i,j]=all[k],l=map.get((n-1-j)*n+(n-1-i));used.add(k);used.add(l);orb.push(l===k?[k]:[k,l]);}
 const H=orb.length,M=1<<H,mean=Array(m).fill(0),prod=Array.from({length:m},()=>Array(m).fill(0));let sum=0,sq=0,even=0;
 let signs=[];
 for(const o of orb){let v=Array(m).fill(0);for(const e of o){const [i,j]=all[e];if(i<m)v[i]++;if(j<m)v[j]--}signs.push(v)}
 for(let mask=0;mask<M;mask++){
  const ds=Array(n).fill(1);ds[0]=0;
  for(let i=0;i<H;i++)for(const e of orb[i]){let [a,b]=all[e];ds[mask>>i&1?a:b]++}
  const S=ds.slice(0,m).map(d=>2*d-(n-1));const C=n*(n-1)*(n-2)/6-ds.reduce((a,d)=>a+d*(d-1)/2,0);sum+=C;sq+=C*C;if(C%2===0)even++;
  assert(24*C===n**3-n-6*S.reduce((s,u)=>s+u*u,0),'score identity');
  for(let i=0;i<m;i++){mean[i]+=S[i];for(let j=0;j<m;j++)prod[i][j]+=S[i]*S[j]}
  if(n%2){let p=0;for(let j=0;j<H;j++)if(signs[j].reduce((s,v)=>s+v,0)%2!==0)p^=mask>>j&1;assert(p===C%2,'literal XOR')}
 }
 const alpha=n-3,ell=n%2?2*m-1:m-1;
 let vNum=m*alpha**2+4*alpha+2*m+1-4*(m-1)**2-ell;
 assert(H===Math.floor((n-1)**2/4),'orbit count');
 assert(24*sum===M*(n**3-n-6*(alpha*m+2)),'mean');
 assert(8*(BigInt(sq)*BigInt(M)-BigInt(sum)**2n===0n?0:0)===0,'placeholder');
 const vv=8n*(BigInt(sq)*BigInt(M)-BigInt(sum)**2n);
 assert(vv===BigInt(vNum)*BigInt(M)**2n,'var');
 for(let i=0;i<m;i++){assert(mean[i]===-(i===0?M:0),'mu');for(let j=0;j<m;j++){
  let want=(i===j?alpha:0)+(Math.abs(i-j)===1?1:0)+(i===0&&j===0?1:0);
  assert(prod[i][j]*M-mean[i]*mean[j]===want*M*M,'cov');}}
 assert(n%2?even===M/2:even===M,'parity');
 return {n,m,H,M,sum,sq,even,varNum:vNum,varDen:8,mean24:n**3-n-6*(alpha*m+2)}
}
for(let n=2;n<=9;n++)out.push(test(n));return out;
})());
```

No Hamilton extremum, Chan–Pak proof, or 2^H full-search reduction is asserted. The exact folded score bank and boundary eigenvalues are the new unifying mechanism.
