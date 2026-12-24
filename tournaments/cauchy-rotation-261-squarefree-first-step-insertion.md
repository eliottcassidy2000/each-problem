# Rotation 261 — Opus S5b: close the first-step coupling by squarefree Schur insertion

Historical [S5b first-step proof attempt](https://github.com/eliottcassidy2000/math/blob/46b516235bfc6b60ceed5c000c6f85144219b7f3/04-computation/q009_general_proof_attempt.py) records that cutting off the first vertex mixes endpoint couplings, preventing scalar induction. Here the same induction has an exact matrix-valued interface. We also obtain the original coefficient identity without appealing to OCF itself.

Use commuting vertex variables with x_i²=0, P=(I−XA)^−1X, Q=P(−X), u=ones, F=1+u^TPu. Then P_{ab} enumerates named a→b directed paths; F enumerates all single-slot Hamilton paths on subsets including empty. Let
G=F(P−Q)
be the doubled odd-path/complement register, whose full squarefree coefficient is twice the matrix L of rotation241. The complementary adjacency property is A_ab+A_ba=1; in the algebra diagonals need not be assigned.

**Noncircular coefficient identity.** The reciprocal resolvent Q+P^T+Quu^TP^T=0 gives −Qu=P^Tu/F and −u^TQ=u^TP^T/F. Thus
F(Q+P^T)=(P^Tu)(u^TP^T).
The RHS counts ordered disjoint path pairs with first ending at a and second starting at b. Let W_ab be its full coefficient; let h_a be starting plus ending Hamilton counts at a. Then immediately
W^T−W=[prod x]F[(P−Q)−(P−Q)^T]=2(L−L^T).
The row/column sum identities follow by the same contractions:
rowsum(W)+h=2L^Tu, colsum(W)+h=2Lu.
Indeed rowsum(W) extracts E_a(F−1), and adding E_a+S_a gives FE_a+S_a=F[(P^T−Q^T)u]_a. The column calculation transposes. These are the exact skew and linear identities needed to match the original s-coefficients on the two sides, using the direct path resolvent instead of first assuming OCF. To complete the induction use the corrected formal odd-cycle packing difference: its complementary Hamilton weights are justified by smaller-order OCF only; the above identities match those weights to the direct swap differences. Start with transitive H=1, then all boards follow along arc flips. Thus the previously circular route is now a direct algebraic compatibility proof, consistent with the known general OCF theorem.

## Exact one-vertex insertion law

Add new vertex v with x_v=y, y²=0. Let a=A_{old,v} (column), b^T=A_{v,old} (row). Define ℓ=1+u^TPa, r=1+b^TPu. The full path matrix and unmarked series satisfy

P' = [[P+y Pab^TP, y Pa],[y b^TP, y]],
F'=F+y ℓ r.

Proof: a simple directed path can visit v at most once; the two old path segments must be disjoint and are exactly enforced by squarefree multiplication. This treats the coupling the historical first-step attempt could not scalarize. It includes paths beginning or ending at v and the singleton v. Replacing X,y by −X,−y gives Q' exactly.

Write [y]G' as its coefficient of the new variable, a matrix-valued squarefree polynomial on old vertices. Then

old-old block: ℓ r(P−Q) + F(Pab^TP+Qab^TQ);
old-v column: F(P+Q)a;
v-old row: F b^T(P+Q);
v-v entry: 2F.

In particular the old-old correction consists of the old odd-path register times the exact boundary coupling plus TWO named outer products, one from each phase. The new-port off-diagonal entries are the **even**-vertex path register, not the odd one. This gives an all-depth recurrence under arbitrary actual vertex births, with no division by a potentially zero arc weight. The outer products are rank one over the coefficient ring; their numerical full coefficients need not be rank one because the subset convolution couples the labels. This is a gluing mechanism rather than a scalar compression result. It does not assert that only H or the final full matrix suffices to update; the entire subset coefficient state is retained.

Verification: 100 seeded weighted complementary boards through five old vertices, arc weights including −1,0,1,2 with reverse 1−weight; 34,480 coefficient equalities to literal all-path enumeration on the new board. Nonzero and zero arc factors are both covered.
```js
function mul(a,b,N){let c=Array(N).fill(0n);for(let m=0;m<N;m++)for(let s=m;;s=(s-1)&m){c[m]+=a[s]*b[m^s];if(!s)break}return c;}function pi(A){let n=A.length,N=1<<n,P=Array.from({length:n},()=>Array.from({length:n},()=>Array(N).fill(0n))),F=Array(N).fill(0n);F[0]=1n;function rec(a,b,s,v){P[a][b][s]+=v;F[s]+=v;for(let i=0;i<n;i++)if(!(s>>i&1)&&A[b][i])rec(a,i,s|1<<i,v*A[b][i]);}for(let i=0;i<n;i++)rec(i,i,1<<i,1n);return {P,F};}let seed=73911;function rnd(){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%4;}let tests=0;for(let n=1;n<=5;n++){let N=1<<n;for(let t=0;t<20;t++){let A=Array.from({length:n+1},()=>Array(n+1).fill(0n));for(let i=0;i<=n;i++)for(let j=i+1;j<=n;j++){A[i][j]=BigInt(rnd()-1);A[j][i]=1n-A[i][j];}let {P,F}=pi(A.slice(0,n).map(r=>r.slice(0,n))),{P:PP,F:FF}=pi(A);let sign=s=>s.toString(2).replace(/0/g,"").length%2?-1n:1n,Q=P.map(row=>row.map(p=>p.map((x,s)=>x*sign(s))));let add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]),scale=(a,k)=>a.map(x=>x*k),zero=()=>Array(N).fill(0n);let pa=P.map(r=>r.reduce((s,p,j)=>add(s,scale(p,A[j][n])),zero())),qa=Q.map(r=>r.reduce((s,p,j)=>add(s,scale(p,A[j][n])),zero())),bp=Array.from({length:n},(_,j)=>P.reduce((s,r,i)=>add(s,scale(r[j],A[n][i])),zero())),bq=Array.from({length:n},(_,j)=>Q.reduce((s,r,i)=>add(s,scale(r[j],A[n][i])),zero()));let l=pa.reduce(add,zero()),r=bp.reduce(add,zero());l[0]++;r[0]++;let lr=mul(l,r,N);for(let i=0;i<=n;i++)for(let j=0;j<=n;j++){let pred;if(i<n&&j<n)pred=add(mul(lr,sub(P[i][j],Q[i][j]),N),mul(F,add(mul(pa[i],bp[j],N),mul(qa[i],bq[j],N)),N));else if(i<n)pred=mul(F,add(pa[i],qa[i]),N);else if(j<n)pred=mul(F,add(bp[j],bq[j]),N);else pred=scale(F,2n);let actual=mul(FF,PP[i][j].map((x,s)=>x*(1n-sign(s))),2*N).slice(N);if(actual.some((x,s)=>x!==pred[s]))throw Error([n,t,i,j]);tests+=N;}}}return tests;
```

Archive roots S5b inductive failure, [S241 named two-cover observer](https://github.com/eliottcassidy2000/each-problem/commit/ed539d240179428d78fef54b0ec552e106795600), [S245 matrix claim B](https://github.com/eliottcassidy2000/each-problem/commit/5cf97b816294e4083f5f78108e0beab7553418c1). Peer [S181 physical multiport repair](https://github.com/eliottcassidy2000/each-problem/commit/7f373d224dcce9601f0cdce23d0d45158cd56ff0) and [Klein named curl inverse](https://github.com/eliottcassidy2000/each-problem/commit/d7ee9bc7768d22738b08c6f5220f504d93812731) emphasize the essential endpoint and transport names. Our prior S258 reflected marked slot arity changes arise from the same split term. This closes the old inductive obstruction, not Chan–Pak.
