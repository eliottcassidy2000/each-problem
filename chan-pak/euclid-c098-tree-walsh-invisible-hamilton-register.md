# C098 — A whole Hamilton switching-register collision, separated by trees

Source: conversation chunk 98 (lines 37359–37702), factorial and Prüfer conservation, parity-balanced pentagon, marked switching classes. This is an exact finite observer separation, not a Chan–Pak resolution.

## Forest identity and normalization

Let A be a skew tournament sign matrix (A_ij=+1 for i→j), s a switching address modulo global sign, H(s) the number of Hamilton paths, and T(s)=Σ_r τ_r(s) the all-root in-arborescence count. Write unnormalized Walsh coefficients Hhat(B), That(B) using χ_B(s)=Π_(i∈B)s_i for every even B. The address count is 2^(n−1).

For a spanning forest F with odd-degree set B, c=n−|E(F)| components and j nontrivial components, set W(C)=Σ_(v∈C) Π_(edges oriented toward v) A_ij. Re-rooting reverses precisely the unique path between roots; W(C) equals one oriented product times the signed bipartition-size imbalance.

The exact transforms (also independently reached by [Hadamard](https://app.slack.com/archives/C0CR5PHT4LR/p1798484258029599)) are
```
That(B)=Σ_F n^(c−1)Π_C W(C)
Hhat(B)=Σ_(F linear) c! 2^j Π_C W(C).
```
Indeed expand each required edge indicator (1+A_ij s_i s_j)/2. Summing over switch addresses cancels the denominator and selects exactly boundary B. For trees, contract F: fix the outgoing attachment site in every nonroot component and the actual root site in the root component. Each incoming edge has |C| choices of receiving site. Weighted Cayley summed over contracted roots gives n^(c−1), also 1 when c=1; independently summing each designated attachment gives W(C). For paths, order the blocks in c! ways and orient each nontrivial path in two ways; the sum is 2W(C) (zero for odd length). Summing raw sign vectors instead doubles both sides.

Four prescribed odd vertices force either two disjoint paths, a subdivided claw centered at one mark, or a subdivided four-star centered at an unmarked vertex. This follows from the tree leaf identity L=2+Σ_(deg≥3)(deg−2); any additional branch forces more than four odd vertices. The latter two shapes are visible to trees but not paths. For n≤5, all Hhat(B) with |B|=4 vanish because two nontrivial even paths require at least six vertices.

## The actual separation at the smallest possible order

On vertices 0,1,2,3 take
```
A = [[0,-1,1,-1],[1,0,-1,-1],[-1,1,0,-1],[1,1,1,0]]
D = diag(-1,1,1,1), A' = DAD.
```
Both are skew conference matrices, A²=A'²=−3I, and they are switching-equivalent. For n=4, the only possible nonconstant Hamilton Walsh terms are pair terms Hhat({i,j})=4(A²)_ij. (The two-edge path orientation sign is A_ik A_kj.) Hence the *entire labelled Hamilton read* is identical, H(s)=3 for every one of the eight addresses. No Hamilton-only query on this switching cube, even reading every address, distinguishes them.

Tree pair terms are also 4(A²)_ij=0. The four-mark term is solely the unsubdivided claw. For A, every center has incoming sign product −1 and bipartition imbalance −2 when anchored at the center, giving That({0,1,2,3})=8. A' reverses the Walsh sign at this boundary: −8. The constant coefficient is n^(n−1)=64. Thus on the very same named address bank
```
T_A(s)=8+χ_{0123}(s),      T_{A'}(s)=8−χ_{0123}(s).
```
The four-mark tree observer recovers a completely invisible parity line (values 7 and 9). The two matrices are also cospectral. This is a labelled observer separation, not a claim they are nonisomorphic without labels.

The finite census over all 64 labelled order-four tournaments finds 25 distinct full H reads; only one of these 25 fibers has different full T reads, namely the conference fiber. It contains 16 boards, eight of each sign. The conference count can be derived without enumeration: normalize vertex 0 to a source; A² off-diagonal zero forces the other three vertices to be cyclic, with two choices. Each of these two normalized founders has eight switches. For n<4 there is no fourth mark and the tree and Hamilton reads determine each other through the constant/pair coefficients.

## Regular founders: the degree-four branch survives at order five

For the regular cyclic pentagon A_ij=+1 iff j−i mod 5 in {1,2}, mark B={0,1,2,3}. The four-mark linear terms vanish. For an unsubdivided claw centered at c∈B use the three incoming edges; for a single subdivision place vertex 4 on exactly one arm. The center-anchored signed contributions are:

| center c | unsubdivided (includes factor 5) | three possible subdivisions (sum) |
|---|---:|---:|
| 0 | −10 | −1 |
| 1 | −10 | +3 |
| 2 | +10 | +3 |
| 3 | +10 | −1 |

For clarity, the subdivided claw has signed imbalance −1; unsplit has −2. The product of the four incoming signs at unmarked center 4 is +1, and the imbalance −3 gives four-star contribution −3. Consequently That(B)=0+4−3=1, while Hhat(B)=0. Rotation gives the same value on all five four-mark subsets. In particular regularity does NOT force the two branched totals to cancel. The first branch residual can be much smaller than its two signed parts.

## Replay

The following checks every Walsh coefficient of both transforms on eight deterministic founders at n=3,4,5,6 against independent literal path and rooted-tree switching-address assignments. The latter use all spanning trees and their roots, not the forest weight identity. Output: 1,920 coefficient comparisons (including odd zero slots).

```js
function replay(n,A){
 const E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);
 const N=1<<n, H=Array(N).fill(0),T=Array(N).fill(0), fh=Array(N).fill(0),ft=Array(N).fill(0),treeShape={}; 
 const wal=(s,t)=>{for(let k=0;k<N;k++){let z=1,bits=0;for(let i=0;i<n;i++)if(k>>i&1){z*=s[i];bits++;}if(bits%2===0)t[k]+=z;}};
 function walk(p,mask){if(p.length===n){let s=Array(n);s[p[0]]=1;for(let i=1;i<n;i++)s[p[i]]=s[p[i-1]]*A[p[i-1]][p[i]];wal(s,H);return;}for(let i=0;i<n;i++)if(!(mask>>i&1))walk([...p,i],mask|1<<i);}
 walk([],0);
 function rooted(adj,r){let s=Array(n).fill(0);s[r]=1;function visit(v){for(let u of adj[v])if(!s[u]){s[u]=s[v]*A[u][v];visit(u);}}visit(r);return s;}
 for(let m=0;m<1<<E.length;m++){
 let adj=Array.from({length:n},()=>[]), par=Array.from({length:n},(_,i)=>i),L=0,K=0,forest=true;
 function root(v){while(par[v]!==v)v=par[v];return v;}
 for(let e=0;e<E.length;e++)if(m>>e&1){const [u,v]=E[e];let a=root(u),b=root(v);if(a===b){forest=false;break;}par[a]=b;adj[u].push(v);adj[v].push(u);L++;K^=(1<<u)|(1<<v);}
 if(!forest)continue;
 if(L===n-1)for(let r=0;r<n;r++)wal(rooted(adj,r),T);
 let comps={};for(let v=0;v<n;v++)(comps[root(v)]??=[]).push(v);
 let prod=1, hp=1, paths=true,components=0;
 for(let c of Object.values(comps)){
 let z=0;for(let r of c){let t=1;function orient(v,p){for(let u of adj[v])if(u!==p){t*=A[u][v];orient(u,v);}}orient(r,-1);z+=t;}
 prod*=z;
 if(c.length>1){components++;if(c.some(v=>adj[v].length>2)||c.length%2===0)paths=false;else hp*=2*z;}
 }
 ft[K]+=n**(n-L-1)*prod;
 if(paths){let fac=1;for(let a=2;a<=n-L;a++)fac*=a;fh[K]+=fac*hp;}
 }
 for(let k=0;k<N;k++)if(H[k]!==fh[k]||T[k]!==ft[k])throw Error(JSON.stringify({n,k,H:H[k],fh:fh[k],T:T[k],ft:ft[k]}));
 return {H,T};
}
let checks=0, example=null;
for(let n=3;n<=6;n++)for(let seed=1;seed<=8;seed++){let A=Array.from({length:n},()=>Array(n).fill(0)),x=seed;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){x=(Math.imul(x,1664525)+1013904223)>>>0; A[i][j]=x>>>31?1:-1;A[j][i]=-A[i][j];}let {H,T}=replay(n,A);checks+=2*(1<<n);if(n===4&&T[15]!==0&&!example)example={A,H:H[15],T:T[15]};}
console.log({checks,example});
```

For the order-four census reuse replay(n,A) with n=4, enumerate the 64 masks in lexicographic edges (01,02,03,12,13,23), set upper entry +1 for a set bit and −1 otherwise and group by H.join(","). Exactly 25 groups result, one with multiple T vectors; its 16 masks are [2,5,9,14,16,23,27,28,35,36,40,47,49,54,58,61]. Their four-mark values alternate among ±8, eight each. Masks 2 and 5 are the displayed DSD pair. For the regular pentagon, invoke replay(5,A) with the cyclic sign rule; check That[31^(1<<i)]=1 and Hhat[31^(1<<i)]=0, i=0,...,4.

## Crosslinks

- [The sixteen switching addresses](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/session250_sixteen_20261110/geometry/SWITCHING_BOUNDARY_RECURRENCE.md) retain the pentagon Hamilton histogram; its four-mark tree coefficient is not in that register.
- [Two root-system registers](https://github.com/eliottcassidy2000/math/commit/045b0b21798078fce55bd453b35ec412721545aa) separate trace from score; even the full conference spectrum and H function here lose a label parity.
- [The changing literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871) motivates keeping the branched weight rather than just the projected scalar.
- [Peer's fixed-root transform](https://app.slack.com/archives/C0CR5PHT4LR/p1798484282596939) also retains the attachment choices erased by summing roots; our example survives even after root summation.

Next: does a regular order ≥7 founder admit two equal *whole* marked Hamilton switching reads with different all-root tree reads, rather than merely the separate fourth coefficients proven here? No unrestricted Hamilton realization, automorphism or Chan–Pak conclusion follows.
