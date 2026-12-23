# S222: all-order eventual diagonal growth and its exact matching clock

Status: PROVED on every nonzero framed tiling after a finite explicit endpoint-separation threshold; at threshold zero it proves strict growth from the original board. General first-step monotonicity before the threshold is still open. Exact finite controls.

Primary source [S222 L/diagonal shells](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session222_tiling_recursions_20261107/shells/REPORT.md). The archive checked two-diagonal growth through all order-seven frames and samples at eight, but did not prove all-order monotonicity. Its coordinate convention: baseline high→low; each selected free cell (x,y), x≥y+2, reverses that arc to y→x. Anchoring r extra diagonals changes (x,y)→(x+r,y). We prove an honest all-order partial answer: the obstruction cannot persist indefinitely. The first r steps may move overlapping endpoints inconsistently, and remain separate.

## 1. A general physical cut-insertion theorem

Take any tournament X with a nonempty partition into low shore A, high shore B (they need not be chains). Insert a transitive chain of m new vertices, all dominated by B and all dominating A. Leave every old arc unchanged. Denote H_m its Hamilton count. Let ν be the matching number in the bipartite graph of actual A→B arcs.

If ν=0, H_m=H_0 for all m by ordinal factorization. If ν>0, every inserted vertex participates in an actual directed triangle with a fixed old A→B arc, so every insertion is positive. S214's audited forced-shuffle inequality gives

    H_(m+1)+1 ≥ (3/2)(H_m+1).

Furthermore the exact exponential growth of this family is governed by ν, not by the number of reversed cells.

For a permutation w of the old vertex names, admit it if each consecutive old step is an actual directed arc except that B→A steps may be missing (then they must be bridged by new vertices). Let s(w) be its eligible slots: initial if the first old vertex belongs to A, final if last belongs to B, internal at every B→A transition. Let r(w) be the number of missing old arcs in those internal B→A slots. A full Hamilton word restricts to exactly one admitted w, and assigning new vertices to slots reconstructs it uniquely; within each slot transitive order is forced. Every required slot must receive at least one new vertex, all other eligible slots may be empty. Thus

    H_m = Σ_(admitted w) Σ_{j=0}^{r(w)} (−1)^j binom(r(w),j) (s(w)−j)^m,

with 0^0=1, valid even at m=0. This is a literal insertion formula, not preservation of every old word under arbitrary endpoint shifting.

The binary shore sequence satisfies s(w)=1+#(A→B consecutive transitions). Each such transition is an actual old arc, and all those transitions use distinct A and B vertices, hence they form a matching of size≤ν. Conversely take a maximum matching l_i→h_i, i=1..ν. Form a permutation using a Hamilton word of all unmatched B vertices, followed by l_1,h_1,...,l_ν,h_ν, followed by a Hamilton word of unmatched A vertices (omit empty blocks). These leftover words exist by Rédei. All required same-shore and A→B arcs are valid, and the connecting B→A steps are admitted regardless of their actual orientation. Thus s=ν+1 occurs. Every such permutation contributes leading coefficient one to (ν+1)^m, and no smaller s contributes that clock. Consequently for ν≥1,

    H_m = C (ν+1)^m + O_X(ν^m)      (m→∞),

where C>0 is the exact integer number of admitted permutations with ν marked A→B consecutive transitions. The all-m expression has no polynomial m factors. This is related to S216 matching-root run support but counts a different physical bridge: the matching is across the original partition, not a rooted-module cut.

## 2. Apply it to diagonal anchoring

Given a nonempty set of upward arcs y→x in the original n-vertex framed tiling, define L=max y and U=min x. Let r0=max(0,L−U+1). After r0 anchored diagonals all low endpoints are≤L and all high endpoints x+r0>L. Cut immediately after vertex L. Increasing r by one from r≥r0 inserts exactly one new vertex immediately after L with all higher vertices beating it and it beating all lower vertices; all upward endpoints on the high shore shift by one, all on the low shore stay put. No new upward arc occurs. Therefore from that threshold onward the **actual** diagonal sequence is precisely the cut-insertion family of Section 1.

In particular every nonzero framed tiling has strict Hamilton count growth for EACH further single diagonal layer once r≥r0, with H_(r+1)+1≥1.5(H_r+1), and thus for paired layers H_(r+2)+1≥2.25(H_r+1). The threshold satisfies r0≤max(0,n−4) since y≤n−2,x≥3. If all original selected arcs already cross a common cut (all high endpoints strictly above all low endpoints), r0=0, so the full requested first-step strict theorem holds for this entire class. The zero tiling remains transitive with H=1.

Let ν be the matching number of the ORIGINAL upward arc incidence graph using one copy for low endpoint names and another for high endpoints (the two copies matter when a physical name appears in both roles before separation). It is unchanged by x→x+r. The largest eventual diagonal exponential clock is exactly ν+1. This recovers the single-defect law's base2 when ν=1, but applies to arbitrary selected sets once separated. No claim that H_(r+1)>H_r at r<r0, where the new vertex is not a common induced extension. Neither finite tests nor eventual strictness prove that earlier inequality.

## 3. Independent checks

5,358 labelled tournament/cut panels: every board through n4, deterministic mask multiples of7 at n5, all nonempty proper cuts. Independently enumerate admitted permutations and compute matching number, compare maximal eligible slot count with ν+1. For m=0..3, compare the full formula with literal vertex-subset Hamilton DP on the enlarged board, and check the 3/2 growth bound on all ν>0 cases. 21,432 equalities, no failures. The arbitrary-cut test is broader than only separated staircase tilings.

```js
function paths(adj){let n=adj.length,N=1<<n,dp=new Uint32Array(N*n);for(let i=0;i<n;i++)dp[(1<<i)*n+i]=1;for(let s=1;s<N;s++)for(let i=0;i<n;i++)if(dp[s*n+i])for(let v=adj[i]&~s;v;v&=v-1)dp[(s|(v&-v))*n+31-Math.clz32(v&-v)]+=dp[s*n+i];return dp.slice((N-1)*n).reduce((x,y)=>x+y,0)}
function bin(n,k){let a=1;for(let i=1;i<=k;i++)a=a*(n-i+1)/i;return a}
let checks=0,boards=0;for(let n=2;n<=5;n++){let es=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)es.push([i,j]);for(let mask=0;mask<1<<es.length;mask++){if(n===5&&mask%7!==0)continue;let adj=Array(n).fill(0);for(let k=0;k<es.length;k++){let[i,j]=es[k];if(mask>>k&1)adj[i]|=1<<j;else adj[j]|=1<<i}for(let A=1;A<(1<<n)-1;A++){let inA=i=>A>>i&1,B=((1<<n)-1)^A,nu=0;function mat(i,used,c){if(i===n){nu=Math.max(nu,c);return}mat(i+1,used,c);if(inA(i))for(let v=adj[i]&B&~used;v;v&=v-1)mat(i+1,used|(v&-v),c+1)}mat(0,0,0);
let coeff=Array.from({length:n+2},()=>Array(n+2).fill(0)),maxs=0;function perm(w,rem){if(rem){for(let v=rem;v;v&=v-1){let x=31-Math.clz32(v&-v);perm([...w,x],rem^(v&-v))}return}let s=inA(w[0])+1-inA(w[n-1]),r=0;for(let k=0;k+1<n;k++){let x=w[k],y=w[k+1],gate=!inA(x)&&inA(y);if(gate){s++;if(!(adj[x]>>y&1))r++}else if(!(adj[x]>>y&1))return}coeff[s][r]++;maxs=Math.max(maxs,s)}perm([],((1<<n)-1));if(maxs!==nu+1)throw Error([n,mask,A,nu,maxs]);let hprev=0;
for(let m=0;m<=3;m++){let x=0;for(let s=1;s<=maxs;s++)for(let r=0;r<=s;r++)if(coeff[s][r])for(let j=0;j<=r;j++)x+=coeff[s][r]*(-1)**j*bin(r,j)*(s-j)**m;let a=adj.slice();for(let i=0;i<m;i++){let v=n+i,out=A;for(let j=i+1;j<m;j++)out|=1<<(n+j);a.push(out)}for(let i=0;i<n;i++)if(!inA(i))for(let j=0;j<m;j++)a[i]|=1<<(n+j);let y=paths(a);if(x!==y||(m&&nu&&2*y<3*hprev+1))throw Error([n,mask,A,m,nu,x,y,hprev]);hprev=y;checks++;}boards++;}}}console.log({boards,checks})
```

S214 forced shuffle and our triangle-bootstrap birth budget, S215 Stirling homogeneous slots, S216 matching support, and S222 shell equivalence meet on this exact induced embedding. Parmenides's recent partition-seam rank emphasizes that distinct endpoint copies are necessary; before r0 the two roles can refer to the same name, afterwards their separation is a real graph construction. The early-step diagonal monotonicity challenge can now be isolated to r<max(0,L−U+1). Unrestricted Chan–Pak remains open.
