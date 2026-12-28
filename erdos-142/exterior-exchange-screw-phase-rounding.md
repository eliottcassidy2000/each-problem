# The modular and logarithmic exterior repair obstructions multiply

Let A⊂[0,n] and B⊂[x,x+H], x=min B>n, be finite integer 3-AP-free sets. Pay for forced old points 2s−t∈A (s<t in B) separately. The residual graph joins a<b if 2b−a∈B. Suppose all B are congruent to x modulo odd q, with no restriction on which primes divide q. Put d_b=x−b and let u_b be the maximum offset 2b−a−x among residual edges from old points a<b into b (zero if none). Let h_b be the length of the doubling orbit of d_b mod q; the zero orbit has length one. For nonnegative weights let τ,τ_f be the integral and fractional vertex cover costs and W the half-valued sites of an optimum half-integral fractional cover. Compute u_b in the graph induced by W. Then
```
τ−τ_f ≤ (1/2) Σ_{b∈W, h_b odd} w_b min(1, log₂(1+u_b/(2d_b))/h_b).
```
The earlier log-phase and modular bounds can individually discard a defect vertex. On an odd rail, the new construction discards one only if its log defect meets a named modular seam. In particular the discounts multiply in the narrow regime. Weighted bipartite min-cut is still the exact residual solve after that choice. No narrowness assumption is needed for the displayed bound.

**Coupled coloring.** Traverse a graph edge toward greater distance from x. A near distance d goes to D=2d+u, and its modular orbit coordinate r advances by one mod h. Even h are bipartite by orbital parity. At odd h choose a single common logarithmic phase t∈[1,2) and one modular seam s in each orbit. Write L(d)=floor(log₂(d/t)) and assign color
```
c(d) = L(d) + (L(d)−r(d)−s mod h)  mod 2,
```
taking the inner residue in [0,h). If L(D)−L(d)=1+J for J≥0, the inner residue advances by J, modulo h. Hence the two colors differ unless an odd number of wraps occur. At any near vertex b let K_b=L(d_b+u_b/2)−L(d_b). Every outgoing edge toward greater distance advances the residue by at most K_b. Flag b if that entire advance crosses a wrap; uniformly in s this has probability min(1,K_b/h). Removing flags gives an actual bipartite graph. When log₂ t is uniform on [0,1), K_b lies on the two consecutive integers around ℓ_b=log₂(1+u_b/(2d_b)), with mean ℓ_b. The truncation kink is at the integer h, so E min(1,K_b/h)=min(1,ℓ_b/h) exactly. Select a phase and seams of no greater weight than the mean. In the half-core retain all 1-sites, include flagged sites, and take the cheaper of the residual color classes (or use min-cut). This charges half the flag weight, proving the estimate. All phase changes are determined by the same finite reduced-power endpoints as in the uncoupled proof, so exact selection needs only finitely many trials.

**Odd girth.** With ε=log₂(1+H/(2(x−n))), an odd cycle of length k in an odd doubling orbit of length h must satisfy
```
(k−h) ε ≥ 2h.
```
Indeed the signed unit-step sum S is odd and divisible by h because the modular register returns, so orient to get S≥h. In the log-distance register each step has size 1+e with 0≤e≤ε. At most (k−S)/2 opposite steps can cancel S, giving (k−S)ε≥2S. This combines the two obstructions inside each physical cycle, instead of taking the maximum of two separate girth estimates.

**Replay.** The following exact coloring check verified 47,393 literal edges, including 1,170 odd-orbit edges crossing more than one extra logarithmic boundary, and 92,242 seam choices.
```js
let seed=1429;
const rnd=k=>(seed=(Math.imul(seed,1664525)+1013904223)>>>0)%k;
const ap=a=>!a.some(x=>a.some(y=>x<y&&a.includes(2*y-x)));
const mod=(a,q)=>(a%q+q)%q;
let edges=0,odd=0,more=0,choices=0;
for(let t=0;t<30000;t++){
 const q=[1,3,5,7,9,15,21,23,31][rnd(9)],n=10+rnd(100),H=q*(1+rnd(10)),x=n+1+rnd(6),A=[],B=[x];
 for(let a=0;a<=n;a++)if(rnd(17)<7&&ap([...A,a]))A.push(a);
 for(let a=1;a*q<=H;a++)if(rnd(11)<5&&ap([...B,x+a*q]))B.push(x+a*q);
 const R=A.filter(a=>!B.some(s=>B.some(z=>s<z&&2*s-z===a))),orb=Array(q);
 for(let c=0;c<q;c++)if(!orb[c]){let ar=[],u=c;do{ar.push(u);u=2*u%q}while(u!==c);ar.forEach((u,i)=>orb[u]=[ar.length,i,c]);}
 const p=(3+rnd(10))/7,L=d=>{let k=0;for(;d>=2*p;k++)d/=2;for(;d<p;k--)d*=2;return k};
 for(const a of R)for(const b of R)if(a<b&&B.includes(2*b-a)){
  edges++;const l=L(x-a),k=L(x-b),J=l-k-1;
  const [h,i,c]=orb[(x-a)%q],[g,j,f]=orb[(x-b)%q];
  if(h!==g||c!==f||i!==(j+1)%h||J<0)throw Error('rail');
  if(h%2===0){if((i&1)===(j&1))throw Error('even');continue;}
  odd++;more+=J>1;
  for(let s=0;s<h;s++){const a=mod(l-i-s,h),b=mod(k-j-s,h);
   if((((l+a-k-b)&1)===0)!==((Math.floor((b+J)/h)&1)===1))throw Error('parity');choices++;}
 }
}
console.log({edges,odd,more,choices});
```

This combines the [odd doubling rail](https://github.com/eliottcassidy2000/each-problem/commit/9ff1d1fd8ea40b36e38ea83a968cb0ab872584dc) and the [half-integral physical log phase](https://github.com/eliottcassidy2000/each-problem/commit/4bae33d6b0ac6388d00bcc3c344669fe3f5efe72). The peer [winding-conditioned mixing construction](https://github.com/eliottcassidy2000/each-problem/commit/94b0292ee52c6465464a9df4e799fcdea2b98c7d) is a separate example of keeping a named coupled clock; nothing here assumes its renewal histories model actual extremizers. Archive lenses: [pair-level grid blindness](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L24116-L24124) explains why separate marginal bounds miss the joint seam; [Farey additive and multiplicative fibers](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L46711-L46719) suggests binding the shift and the doubling step; [cycle cascade](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L65134-L65142) illustrates why short odd motifs can control a separate observable. This is for a prescribed batch; neither signed mean nor the asymptotic in [dossier issue 5](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5) follows.
