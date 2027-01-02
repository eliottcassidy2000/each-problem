# Every positive induced Hamilton increment pays for every old triangle

For any tournament T let H count directed Hamilton paths, c count directed triangles, and write $H(\varnothing)=1$. If S contains T as an induced tournament and $H(S)>H(T)$, then
$$
 H(S)-H(T)\ge 2c(T).
$$
There is **no bound on the number of added vertices or on their incidences**. In particular two returns cannot keep the positive increment bounded while the old triangle count grows. This extends the [one-return estimate](https://github.com/eliottcassidy2000/each-problem/commit/4f1cc4d826b37b8051fda01598293d2d15e7bd18). The hypothesis matters: [moving existing arcs](https://github.com/eliottcassidy2000/each-problem/commit/2b23fb2c798b28b77ef5ce0535d05140c7ee023d) can give a gap of two at unbounded old triangle count. In that example each inversion contributes a triangle.

## A single new point, any cut

Add x, let O be its out-neighbors and I its in-neighbors, and mark every crossing $e=(u,v)$ with $u\in O$, $v\in I$, $u\to v$. Put $R_e=T-\{u,v\}$, $m_e=|\{a:v\to a\to u\}|$, and let $b_e$ count triangles internal to O containing u or internal to I containing v. Write $f(0)=1$, $f(m)=2^{m-1}$ for $m\ge1$. We prove
$$
 D=\frac{H(T+x)-H(T)}2
 \ \ge\ \sum_e\left(H(R_e)-1+f(m_e)+b_e\right).
$$

Use the [odd-cycle deletion identity](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/01-canon/theorems/THM-4876-deletion-and-flip-increments-of-the-hamiltonian-path-count-an-increment-of-two-forces-at-most-three-paths-the-increment-ladder-thm-013-for-all-orders-and-what-extension-spectra-forbid-for-chan-pak.md): D is the sum of H on complements of odd directed cycles through x. Every directed cycle through x needs a marked crossing; each crossing already gives a triangle, so D is positive exactly when there is a crossing.

* For each even subset of the $m_e$ partners, build a cycle as follows: from x visit the chosen O partners by any Hamilton path in their induced tournament, then u, v, then the chosen I partners by a Hamilton path, then x. The required adjacencies follow from $v\to a\to u$; empty sides work too. Such paths exist by the usual vertex insertion proof. The only O-to-I step is e. Different subsets give different cycles, and the empty subset contributes $H(R_e)$ rather than merely one.
* An internal triangle $u\to a\to b\to u$ on O gives $x,a,b,u,v,x$. This is not a partner subset because u beats a. An internal triangle $v\to a\to b\to v$ on I gives $x,u,v,a,b,x$; b beats v. These two families have different shore patterns and again e is recoverable.

Each mixed old triangle uses exactly one O-to-I crossing, so there are $\sum_e m_e$ of them, and $f(m)\ge m$. Let h be the number of internal triangles. For each e separately, $H(R_e)-1\ge2(h-b_e)$ by the odd-cycle formula. Thus with r crossings,
$$
 D\ge c(T)+(r-1)h+\sum_e\big(h-b_e+f(m_e)-m_e\big)
$$
when $r>0$. All surplus terms are nonnegative. Equality $D=c(T)$ occurs for instance when T is a triangle and the extension is strong of order four. For several added points order them arbitrarily and apply the result at the first positive step, using monotonicity of H and c.

## A finite test for each positive one-point increment

Let the component containing x after insertion have order n. Other strong components contribute a common odd multiplicative factor g by concatenation, unchanged on removing x. Thus $D=g d$, where d is the local half-increment. Write r for the number of triangles containing x, all local.

A strong n-tournament has at least $n-2$ triangles and a cycle through x of each length from 3 to n. For clarity, start at a triangle through x (otherwise its out-shore cannot reach its in-shore). Extend a cycle by inserting a mixed outside vertex. If every outside vertex has uniform incidence to the cycle, strongness gives an arc from a vertex dominated by the cycle to one dominating it. Replace one cycle vertex other than x by this ordered pair, increasing length by one. The triangle bound follows by induction using the strong subtournament on an $(n-1)$-cycle and a triangle through the omitted vertex, with base n=3.

Now $d\ge n-2-r$ by applying the increment bound to the local old tournament, and $d\ge r+\lfloor(n-3)/2\rfloor$ by cycles through x. Therefore
$$
 n-2+\lfloor(n-3)/2\rfloor\le 2d.
$$
Here the local old tournament retains all but the r new triangles. Outside components can be stripped of singletons and have at most $3(g-1)/2$ remaining sites because every such site meets a triangle. This makes every fixed D finite.

For $D\le4$ only $n\le8$ is needed. Rotate the Hamilton cycle of the strong component so that x is first. Complete all other comparisons freely. The source orders $H(T)$ across all sizes are exactly:

|increment|starting H|
|---:|:---|
|2|1, 3|
|4|1, 5|
|6|3, 5, 9|
|8|1, 5, 9, 11|

Here $g=1$ except possibly $g=3,d=1$, which yields only 3 and 9 again. The table applies to a **single** new point. It is not an interval theorem for Chan–Pak.

## Replay

JavaScript, no packages. The first test scans all labelled extensions at total orders 3 to 6 with x fixed last. The second exhausts a marked Hamilton cycle with x first. The triangle-count and cycle inequalities leave respectively 1, 4, 31, 280, 91, 16 completions for the last-vertex DP at orders 3 through 8. Strong local pairs (d, old H) are (1,1) at 3; (1,3),(2,1) at 4; (2,5),(3,3),(3,5),(4,1),(4,5) at 5; (3,9),(4,11),(4,9) at 6; none at 7 or 8 under this cutoff.

```js
function check(n){
 let q=0,y=0,eq=0,slots=new Set,ds={};
 for(let m=0;m<2**(n*(n-1)/2);m++){
 let B=Array(n).fill(0),s=0;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(m>>s++&1)B[i]|=1<<j;else B[j]|=1<<i;
 let N=1<<n,all=N-1,G=new Int32Array(N*n),H=new Int32Array(N);H[0]=1;
 for(let i=0;i<n;i++)G[n*(1<<i)+i]=1;
 for(let S=1;S<N;S++)for(let a=0;a<n;a++){
 let c=G[n*S+a];if(!c)continue;H[S]+=c;
 for(let u=B[a]&~S;u;u&=u-1){let w=u&-u;G[n*(S|w)+31-Math.clz32(w)]+=c}
 }
 let v=n-1,O=B[v],R=(1<<v)-1,I=R^O;
 let c3=0,mono=0,tri=[],tot=0,e=0
 for(let a=0;a<v;a++)for(let b=a+1;b<v;b++)for(let c=b+1;c<v;c++){
 let U=(1<<a)|(1<<b)|(1<<c)
 if([a,b,c].every(i=>{let z=B[i]&U;return z&&!(z&(z-1))})){c3++;if(!(U&O)||!(U&I)){mono++;tri.push(U)}}
 }
 for(let a=0;a<v;a++)if(O>>a&1)for(let b=0;b<v;b++)if((I&B[a])>>b&1){
 let w=(1<<a)|(1<<b),d=0;for(let i=0;i<v;i++)if((B[b]>>i&1)&&(B[i]>>a&1))d++;
 e++;tot+=H[R^w]-1+2**Math.max(0,d-1)+tri.filter(U=>U&w).length
 }
 let D=(H[all]-H[R])/2
 if(!e){if(D)throw Error('zero');continue}
 if(D<tot||tot<c3||D<e)throw Error("err "+[n,m,D,tot,c3,e])
 if(D===tot)y++;if(D===c3)eq++;if(D<=6)(ds[D]??=new Set()).add(H[R]);q++
 }
 return [n,q,y,eq,Object.entries(ds).map(([a,b])=>[a,[...b].sort((a,b)=>a-b)])]
}
for(let i=3;i<=6;i++)console.log(check(i))
function census(n){
 const all=(1<<n)-1, E=[],M=new Set(),pop=x=>{let r=0;while(x){r++;x&=x-1}return r}
 const B=Array.from({length:n},(_,i)=>1<<((i+1)%n)),J=Array(1<<n).fill(0).map((_,j)=>pop(j));
 for(let i=0;i<n;i++)for(let j=i+2;j<n;j++)if(i||j<n-1)E.push([i,j])
 let leaves=0,checked=0
 function dfs(h){
 if(h<E.length){
 let [a,b]=E[h];B[a]|=1<<b;dfs(h+1);B[a]^=1<<b;
 B[b]|=1<<a;dfs(h+1);B[b]^=1<<a;return
 }
 leaves++;
 let c=(n-1)*(n-2)*(n-3)/6,r=0;
 for(let i=1;i<n;i++){
 let z=J[B[i]&~1];c-=(z*(z-1))/2;
 if(B[0]>>i&1)r+=J[B[i]&~B[0]&~1]
 }
 if(c>4||r+Math.floor((n-3)/2)>4)return;
 checked++
 const W=new Int32Array(n*(1<<n))
 for(let i=0;i<n;i++)W[(1<<i)*n+i]=1;
 let a=0,b=0;
 for(let S=1;S<=all;S++)for(let i=0;i<n;i++){
 let f=W[S*n+i];if(!f)continue;
 if(S==all)a+=f;if(S==all-1)b+=f
 for(let t=B[i]&~S;t;t&=t-1){let w=t&-t;W[(S|w)*n+31-Math.clz32(w)]+=f}
 }
 if((a-b)<=8)M.add(((a-b)/2)+":"+b)
 }
 dfs(0)
 return [n,leaves,checked,[...M].sort()]
}
for(let n=3;n<=8;n++)console.log(census(n))
```
