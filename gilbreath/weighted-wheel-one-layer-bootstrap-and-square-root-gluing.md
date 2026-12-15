# Weighted wheel collars: one-step propagation and a square-root lower bound

This extends the [sharp weighted cutoff table through 13](https://github.com/eliottcassidy2000/each-problem/blob/986eaeafc2fa54fc5cdd091bce55b920234df6b8/gilbreath/wheel-weighted-endpoint-collars-sharp-all-lengths.md). The wheel state is (gap,label). At a step of phase h, choose a sign, update gap by ±h and label by the new gap, and charge one if the arrival label is zero.

## One joint layer suffices

Let W_n(c) be the full min-charge matrix starting at phase c. Let F_L(c) be the minimum over exits after L steps; let G_R(d) be the minimum over entrances for the last R steps **ending** at phase d. Suppose for every phase c the exact equality W_K(c)=F_L(c)+G_R(c+K) holds entrywise (the first term depends only on entrance, the second only on exit). If G_(R+1)(d)=G_R(d) for every d, then this exact factorization holds at every n≥K. Indeed the next min-plus transition acts only on the exit factor, propagating G_R(d) to G_(R+1)(d+1). Thus one joint layer and a short suffix fixed-point test replace checking a whole p-length band of joint matrices.

The replay gives (K,L,R,max charge for nonzero endpoints) = (17,3,5,2) at p=17, (19,3,5,2) at p=19, (17,3,5,2) at p=23, (19,3,5,2) at p=29, and (18,3,5,2) at p=31. In each case K−1 is not additively separable. The max charge is attained because all entrance/end phase pairs occur eventually.

## Gluing length cannot be uniform or logarithmic in the wheel

Choose the starting phase so that, as ordinary integers, the K phase increments are consecutive and centered as closely as possible around zero. The sum of their absolute values is S=floor(K²/4). When K≥p the desired square-root lower bound already holds; otherwise this choice is a valid lift of the phases. Starting at any fixed state, the possible gap increments are S−2x with x a subset sum of these absolute weights. Zero contributes a choice but no weight. There are at most S+1 distinct gap residues. Every endpoint collar cost is finite (each signed step acts bijectively on the states), so additive separability through finite collars forces all exit gaps and labels to be reachable. Consequently S≥p−1 and K≥ceil(2 sqrt(p−1)).

There is also a counting improvement. If p−1≤S≤2p−2, put u=S−p+1. The exit gap class corresponding to x=u has no other lift in [0,S]. Its p labels need at least p sign histories. At most two absolute weights of each positive size occur and at most one zero occurs. For any λ>0 the number of histories at x=u is bounded by
```
2 exp(λu) ∏_(j≥1)(1+exp(−λj))² ≤ 2 exp(λu+2/λ).
```
For u>0 optimize λ, getting u≥log²(p/2)/8. If u=0 at most two histories occur, so this cannot be the gluing layer for odd p. If S≥2p−1 the resulting lower bound already holds. This is an obstruction even with unlimited permitted zero labels, hence also for the weighted reset factorization. It does not bound actual consecutive-prime gaps.

## One-layer replay

```js

function layers(p,c,K){
 const N=p*p, a=new Uint8Array(N*N),b=a.slice();
 let A=a,B=b; A.fill(250);for(let j=0;j<N;j++)A[j*N+j]=0;
 const out=[null];
 for(let n=1;n<=K;n++){
  B.fill(250);const h=(c+n)%p;
  for(let g=0;g<p;g++)for(let y=0;y<p;y++)for(const s of [-1,1]){
   const k=(g+s*h+p)%p,z=(y+k)%p,i=(g*p+y)*N,v=(k*p+z)*N,w=+(z===0);
   for(let j=0;j<N;j++){const x=A[i+j]+w;if(x<B[v+j])B[v+j]=x;}
  }
  [A,B]=[B,A];
  const F=new Uint8Array(N).fill(250),G=F.slice();
  for(let i=0;i<N;i++)for(let j=0;j<N;j++){const x=A[i*N+j];if(x<F[j])F[j]=x;if(x<G[i])G[i]=x;}
  const sep=A.every((x,k)=>x===F[k%N]+G[Math.floor(k/N)]);
  out.push({F,G,sep});
 }
 return out;
}
const eq=(a,b)=>a.every((x,i)=>x===b[i]);
const peak=(a,p)=>a.reduce((u,v,i)=>i%p?Math.max(u,v):u,0);
for (const [p,K] of [[17,17],[19,19],[23,17],[29,19],[31,18]]){
 const T=Array.from({length:p},(_,c)=>layers(p,c,K));
 let a=0,b=0;
 if(T.every(t=>t[K-1].sep))throw Error("missing sharp witness");
 for(let c=0;c<p;c++){
  const t=T[c];
  if(!t[K].sep||!eq(t[K].F,t[3].F)||!eq(t[K].G,T[(c+K-5)%p][5].G)||!eq(t[6].G,T[(c+1)%p][5].G))throw Error("one-layer test");
  a=Math.max(a,peak(t[3].F,p));b=Math.max(b,peak(t[5].G,p));
 }
 if(a+b!==2)throw Error("bad max charge");
 console.log(p,K,3,5,a+b);
}
```
