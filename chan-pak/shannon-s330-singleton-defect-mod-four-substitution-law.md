# S330: a singleton-defect law for arbitrary tournament substitution modulo four

**Theorem.** Let R be any tournament and G_i any nonempty tournament fibers of sizes m_i. In the substituted tournament T=R[G_i], write H for Hamiltonian path count. Then
[
 H(T)\equiv \prod_i H(G_i)+2\sum_{C\ {m simple\ directed\ cycle\ of}\ R}\#\{i\in C:m_i=1\}\pmod4.
]
The cycles in this sum have *all* lengths, not just odd lengths. In particular, if every fiber has at least two vertices, H(T)≡∏H(G_i) mod4. If the fibers are transitive and all have size≥2, H(T)≡1 mod4, with no parity restriction at all on their sizes. This sharpens the first-level [S330 even-transitive-inflation obstruction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session330_hidden_composition_20261114/ARITHMETIC_MEETS_COMPOSITION.md), which provided the stronger powers of two under uniform divisibility but only asserted mod4 when every fiber was even.

## 1. A free involution on repeated module runs
For any literal nonempty support meeting several fibers, consider a directed simple cycle in T on that support. Its maximal contiguous cyclic runs in each fiber give a cyclic word of modules. If some module has multiple runs, choose the least repeated module i and a different occupied module j (a cross-cycle necessarily has one). Root the cycle at the least labeled vertex of its support in fiber j. Swap the full directed subpaths in the first two i-runs of this rooted cyclic order. Cross-fiber edges are uniform, so the resulting cycle is directed. It stays on the exact same support, with the same cyclic run word, same root and number of runs in every module. This operation is a fixed-point-free involution: the two disjoint paths have different vertices and neither contains the root. Thus all repeated-run contributions vanish modulo two, support by support.

For a cycle with precisely one run in each occupied fiber, its cyclic run word is an actual simple directed cycle of R, in bijection with a choice of one directed Hamiltonian path on each nonempty occupied subset of that fiber. Rédei's theorem gives odd path count on every such subset, regardless of its internal tournament. Thus for each quotient cycle the parity enumerator of cross-cycle lengths is the following product over F₂:
[
 F_C(x)=\prod_{i\in C}((1+x)^{m_i}-1).
]
Each nonzero subset contributes one to parity, with x marking its cardinality. Summing over simple quotient cycles of all lengths gives the *entire* cross-cycle length parity polynomial; internal cycles retain their own parity. This works for arbitrary unequal, nontransitive fibers. No quotient loop or 2-cycle occurs.

## 2. Full optional-slot polynomial and Hamilton specialization
By the positive odd-cycle packing formula, in Q_T(z) modulo four all terms containing two or more nontrivial cycles vanish, and a single odd cycle of length l contributes 2 z^(N-l+1), where N=Σm_i. Therefore
[
 Q_T(z)\equiv \prod_i Q_{G_i}(z)+2\sum_{C}\sum_{l\ {m odd}}[x^l] F_C(x)\,z^{N-l+1}\pmod4,
]
where the coefficient is taken in F₂ before multiplying by two. This is an all-order coefficientwise congruence, retaining the literal fiber sizes and quotient-cycle supports rather than only total order.

The sum of odd-degree coefficients of F_C is F'_C(1) over F₂. Every factor has value 1 at x=1. Its derivative at 1 is 1 exactly for m_i=1, and zero otherwise. By the product rule this proves the displayed H formula at z=1. In particular the singleton support is the *entire* cross-fiber correction to H mod4, although for the full Q polynomial the actual m_i binary digits still matter. C3 with transitive fibers (1,1,1) gives H=3 mod4; with all fibers size≥2 the residue is 1. This does not prohibit 3 mod4 for arbitrary strong tournaments, only for transitive substitutions without singleton fibers. If each internal fiber has H≡1 mod4, the same obstruction holds even when the fibers are not transitive.

## 3. Direction for Chan–Pak and structural seams
A purely module-enlarging scheme that never reintroduces singleton ports cannot change the H residue modulo four except by the product of its internal factors. This complements [Hadamard's two-module magnitude selector](https://github.com/eliottcassidy2000/each-problem/commit/afed2a0d2839faf06b58752c447845a9de474914), which deliberately preserves the named w contact rather than using only a uniform whole-fiber seam. For the [weighted carousel deletion deck](https://app.slack.com/archives/C0CR5PHT4LR/p1798171512571259), occupied masks control the parent H₁ class; here the same uniform module interface permits a different exact simplification, the singleton mask for Hamilton count residues. This is an analogy between two literal constructions, not an equivalence between homology and Hamiltonian paths.

Three archive lenses:
- [Opus S4c alternating convolution](https://github.com/eliottcassidy2000/math/commit/3f8c8e676e3d224ffa1ee0d57ddd4c79db0b1122): cancellation by paired terms, but here the elementary run-swap involution makes the parity reduction exact.
- [Codex S4 Mathieu ear ledger](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L69184): a distinguished port preserves extra information beyond aggregate occupancy.
- [Opus S288 seven-clock partition](https://github.com/eliottcassidy2000/math/commit/36bb7d5078bf2ec211aba02d88656018f6cfa9f8): partitions of literal named supports must be resolved before combining scalar masses.

## Replay
Independent endpoint-subset DP checked 1,946 random substitutions of orders up to 14, including 333 with no singleton fibers. An independent rooted cycle-count parity DP checked the entire length polynomial on 474 random substitutions of orders up to 13.

```js

function tournament(n){let r=Array(n).fill(0);for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(Math.random()<.5)r[i]|=1<<j;else r[j]|=1<<i;return r}
function blow(r,G){let a=[],n=0;for(let g of G){a.push(n);n+=g.length}let t=Array(n).fill(0);for(let i=0;i<G.length;i++)for(let u=0;u<G[i].length;u++){let v=a[i]+u;t[v]|=G[i][u]<<a[i];for(let j=0;j<G.length;j++)if(r[i]>>j&1)t[v]|=((1<<G[j].length)-1)<<a[j]}return t}
function paths(r){let n=r.length,M=1<<n,D=new Uint8Array(M*n),H=new Uint8Array(M);H[0]=1;for(let i=0;i<n;i++)D[(1<<i)*n+i]=1;for(let S=1;S<M;S++)for(let i=0;i<n;i++)if(D[S*n+i]){let v=D[S*n+i];H[S]=(H[S]+v)%4;for(let j=0;j<n;j++)if(!(S>>j&1)&&(r[i]>>j&1))D[(S|1<<j)*n+j]=(D[(S|1<<j)*n+j]+v)%4}return H[M-1]}
function cyc(r){let n=r.length,res=[];for(let i=0;i<n;i++){function rec(S,j,k){if(k>=3&&(r[j]>>i&1))res.push(S);for(let l=i+1;l<n;l++)if(!(S>>l&1)&&(r[j]>>l&1))rec(S|1<<l,l,k+1)}rec(1<<i,i,1)}return res}
function predict(r,G){let x=1;for(let g of G)x=x*paths(g)%4;for(let S of cyc(r))for(let i=0;i<G.length;i++)if((S>>i&1)&&G[i].length===1)x=(x+2)%4;return x}

function cycleParity(r){let n=r.length,out=new Uint8Array(n+1);for(let i=0;i<n;i++){let m=n-i-1,M=1<<m,D=new Uint8Array(M*m);
for(let u=0;u<m;u++)if(r[i]>>(i+1+u)&1)D[(1<<u)*m+u]=1;
for(let S=1;S<M;S++)for(let u=0;u<m;u++)if(D[S*m+u]){let j=i+1+u;if(r[j]>>i&1){let k=1;for(let a=S;a;a&=a-1)k++;if(k>=3)out[k]^=1}for(let v=0;v<m;v++)if(!(S>>v&1)&&(r[j]>>(i+1+v)&1))D[(S|1<<v)*m+v]^=1}
}return out}
function pred(r,G){let N=G.reduce((a,g)=>a+g.length,0),c=new Uint8Array(N+1);for(let g of G){let d=cycleParity(g);for(let l=3;l<d.length;l++)c[l]^=d[l]}
for(let S of cyc(r)){let v=1n;for(let i=0;i<G.length;i++)if(S>>i&1){let m=G[i].length,a=0n;for(let k=1;k<=m;k++)if((k&m)===k)a|=1n<<BigInt(k);let w=0n;for(let k=1;k<=m;k++)if(a>>BigInt(k)&1n)w^=v<<BigInt(k);v=w}for(let l=3;l<=N;l++)if(v>>BigInt(l)&1n)c[l]^=1}
return c}
for(let i=0;i<2000;i++){let n=3+Math.floor(Math.random()*4),r=tournament(n),G=Array.from({length:n},()=>tournament(1+Math.floor(Math.random()*3)));let N=G.reduce((a,g)=>a+g.length,0);if(N<=14&&paths(blow(r,G))!==predict(r,G))throw Error("H");if(i<500&&N<=13&&String(cycleParity(blow(r,G)))!==String(pred(r,G)))throw Error("cycle")}
```

Next: at mod8 the pairs of disjoint odd cycles survive and repeated runs need more than one free involution. Which two-port marked conditions determine that next coefficient?
