# Opus S4b: SCC factorization of signed transfer Gram; the backlog modulo-four question

Grouped source receipts [transfer symmetry](https://github.com/eliottcassidy2000/math/commit/f87a18a07eeb73f75f1c711ca4b080189955bc59) and [31-lead backlog](https://github.com/eliottcassidy2000/math/commit/2123224bafb36fdaf1522b4d72e62df852760d07), actual diffs read. INV-001's symmetry already follows from the [squarefree endpoint identity](https://github.com/eliottcassidy2000/each-problem/commit/12a120f84d1a8ef8cd77db158c870e97dd464dd8). The historical claim that symmetry alone proves OCF needs the separate cycle correction; the archived transposition-automorphism idea is impossible in a tournament (it reverses the pair arc). We extend INV-001 to a literal rank theorem for a family, and resolve the score-only possibility in INV-011.

## Full linear port bank and SCC factorization
On a core M with squarefree variables x, put a_i(X)=(Q1)_i, Q=X(I−AX)^(-1). Thus a_i is the nonempty path enumerator starting at i, and H=1+sum a_i. For an external port with outgoing vector o, R_o=1+sum o_i a_i; by the signed endpoint law E_o(-X)=R_o/H.
The full top-coefficient transfer form on affine port coordinates (1,o) is the symmetric (m+1)-square matrix
G_ab=[x_M] f_a f_b/H, f_0=1, f_i=a_i.
This is the source transfer matrix before evaluating a specific bank of ports, not a stochastic kernel.

Order the SCCs C_1→...→C_r. Write H_j for local generating series, h_j its top coefficient, s_j=|C_j|; local matrix B_j is the vertex-vertex block of G(C_j). Write b_j,e_j for vectors of Hamilton start/end counts in C_j. Set pre_j=prod_(k<j)(−1)^s_k h_k, post_j=prod_(k>j)h_k. Then
* G_00=(−1)^m prod h_j.
* G_{0,C_j}=0 except j=r, where it is pre_r (−1)^(s_r+1) e_r^T.
* G_{C_j,C_j}=pre_j post_j B_j.
* G_{C_j,C_(j+1)}=pre_j post_(j+1) (−1)^(s_j+1) e_j b_(j+1)^T.
* all other off-diagonal component blocks vanish, with the transpose giving their opposite blocks.

Proof: H=prod H_j and a_i for i in C_j equals its local a_i times prod_(k>j)H_k, because any directed path visits the components in order. In the expression f_a f_b/H, every strictly intervening component of distinct nonadjacent blocks cancels to 1, so its full-variable coefficient vanishes. Earlier components contribute top H_j^-1=(−1)^s_j h_j and later components contribute h_j. At the left boundary use [x_C_j](a_i/H_j)=(−1)^(s_j+1)e_j(i), by multiplying the prior resolvent identity for Q(-X)^T by 1 (or taking the coefficient of E_o(-X)=R_o/H). At the right boundary the top a_i equals b_j(i). This proves the exact block ledger.

### Rank consequences
A cyclic-triangle SCC supplies two independent invisible directions regardless of ALL other SCCs. It has b=e=(1,1,1) and B=0: diagonals vanish since a_i²=0; for distinct i,j the missing third vertex k contributes −1 from H^-1 plus 1 from the two possible length-two start extensions, since exactly one of i,j beats k. Thus every zero-sum vector on the triangle, extended by zero, is annihilated by every block of G.

If all r SCCs are cyclic triangles or singletons, the nullity is EXACTLY m−r and rank r+1. Aggregate ports by their component sums. Every local vertex-vertex block vanishes, adjacent blocks are nonzero rank-one constants, and the extra constant port couples only to the last component. The compressed form is a tridiagonal path with zero diagonal on all component nodes, nonzero offdiagonal weights, and one nonzero diagonal entry at the extra terminal node. Determinant recurrence gives a nonzero alternating product (times that final diagonal if the size is odd). Thus the tridiagonal form is nonsingular. In particular a transitive core retains all m+1 dimensions, while inserting r_3 ordered cyclic triangle modules destroys precisely 2r_3. This is exact regardless of the positions of the triangle blocks. An arbitrary strong core can have additional degeneration; we make no rank classification there.

### Replay
1339 boards (exhaustive through m=5 and 120 deterministic boards at each m=6,7), 52,174 exact coefficient equalities of the predicted and directly convolved matrix.
```js
const pop=x=>{let k=0;while(x){x&=x-1;k++}return k};function det(a){a=a.map(r=>r.map(BigInt));let n=a.length,s=1n,p=1n;for(let i=0;i<n-1;i++){let k=i;while(k<n&&!a[k][i])k++;if(k===n)return 0n;if(k!==i){[a[i],a[k]]=[a[k],a[i]];s=-s;}let q=a[i][i];for(let j=i+1;j<n;j++)for(let l=i+1;l<n;l++)a[j][l]=(a[j][l]*q-a[j][i]*a[i][l])/p;for(let j=i+1;j<n;j++)a[j][i]=0n;p=q}return s*a.at(-1).at(-1)}
function gram(n,out){let N=1<<n,full=N-1;let a=Array.from({length:n+1},()=>Array(N).fill(0));a[0][0]=1;function go(start,last,S){a[start+1][S]++;for(let i=0;i<n;i++)if(!(S>>i&1)&&(out[last]>>i&1))go(start,i,S|1<<i)}
for(let i=0;i<n;i++)go(i,i,1<<i);let H=Array.from({length:N},(_,S)=>a.reduce((s,p)=>s+p[S],0)*(-1)**pop(S));let G=Array.from({length:n+1},()=>Array(n+1).fill(0));for(let i=0;i<=n;i++)for(let j=i;j<=n;j++){let v=0;for(let S=full;;S=(S-1)&full){let R=full^S;for(let U=R;;U=(U-1)&R){v+=a[i][S]*a[j][U]*H[R^U];if(!U)break}if(!S)break}G[i][j]=G[j][i]=v}return G}

function components(n,out){let r=out.map((x,i)=>x|1<<i);for(let k=0;k<n;k++)for(let i=0;i<n;i++)if(r[i]>>k&1)r[i]|=r[k];let used=0,p=[];for(let i=0;i<n;i++)if(!(used>>i&1)){let B=[];for(let j=0;j<n;j++)if((r[i]>>j&1)&&(r[j]>>i&1)){B.push(j);used|=1<<j}p.push(B)}p.sort((a,b)=>((out[a[0]]>>b[0])&1)?-1:1);return p}
function stats(B,out){let s=B.length,local=B.map(i=>B.reduce((a,j,k)=>a+(((out[i]>>j)&1)<<k),0)),C=gram(s,local),h=Math.abs(C[0][0]),e=C[0].slice(1).map(v=>v*(-1)**(s+1)),b=Array(s).fill(0);function go(first,last,seen){if(seen===(1<<s)-1){b[first]++;return}for(let j=0;j<s;j++)if(!(seen>>j&1)&&(local[last]>>j&1))go(first,j,seen|1<<j)}for(let i=0;i<s;i++)go(i,i,1<<i);return {B,s,C,h,e,b}}
function predicted(n,out){let st=components(n,out).map(B=>stats(B,out)),g=Array.from({length:n+1},()=>Array(n+1).fill(0));g[0][0]=st.reduce((a,t)=>a*t.h*(-1)**t.s,1);for(let j=0;j<st.length;j++){let x=st[j],pre=st.slice(0,j).reduce((a,t)=>a*t.h*(-1)**t.s,1),post=st.slice(j+1).reduce((a,t)=>a*t.h,1);
for(let a=0;a<x.s;a++)for(let b=0;b<x.s;b++)g[x.B[a]+1][x.B[b]+1]=pre*post*x.C[a+1][b+1];if(j===st.length-1){for(let a=0;a<x.s;a++)g[0][x.B[a]+1]=g[x.B[a]+1][0]=pre*x.e[a]*(-1)**(x.s+1)}else{let y=st[j+1],after=st.slice(j+2).reduce((a,t)=>a*t.h,1);for(let a=0;a<x.s;a++)for(let b=0;b<y.s;b++)g[x.B[a]+1][y.B[b]+1]=g[y.B[b]+1][x.B[a]+1]=pre*after*(-1)**(x.s+1)*x.e[a]*y.b[b]}}
return g}
let checks=0,boards=0,seed=2026;for(let n=1;n<=7;n++){let es=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)es.push([i,j]);for(let z=0;z<(n<=5?2**es.length:120);z++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;let b=n<=5?z:seed;let out=Array(n).fill(0);es.forEach(([i,j],k)=>{if(b>>k&1)out[i]|=1<<j;else out[j]|=1<<i});let A=gram(n,out),B=predicted(n,out);if(JSON.stringify(A)!==JSON.stringify(B))throw Error([n,z,A,B]);boards++;checks+=(n+1)**2}}console.log({checks,boards});
```

## INV-011: score-only H modulo four fails from n=5 onward
Literal row bitmasks A=[24,1,3,6,14], B=[18,8,3,5,14]. They have identical named scores [2,1,2,2,3] but respective H=11,13, so H mod4 differs while the number of directed triangles agrees by the score formula. Hence parity of all directed odd cycles cannot always equal triangle count parity, by H≡1+2 alpha_1 mod4. At n<=4 all odd cycles are triangles, so the assertion is true there. Appending any number of dominating singleton sources preserves H and the equality of named score vectors, giving all n>=5. This refutes the score-only proposal, not every possible congruence classification.
```js
let outp=[];for(let n=3;n<=7;n++){let es=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)es.push([i,j]);let seen=new Map(),witness=null,check=0;for(let b=0;b<2**es.length;b++){let out=Array(n).fill(0);es.forEach(([i,j],k)=>{if(b>>k&1)out[i]|=1<<j;else out[j]|=1<<i});let d=out.map(x=>x.toString(2).replace(/0/g,"").length),key=d.join(","),N=1<<n;let dp=Array.from({length:N},()=>Array(n).fill(0));for(let i=0;i<n;i++)dp[1<<i][i]=1;for(let S=1;S<N;S++)for(let i=0;i<n;i++)if(dp[S][i]){let p=out[i]&~S;while(p){let k=p&-p;p-=k;dp[S|k][31-Math.clz32(k)]+=dp[S][i]}}let H=dp.at(-1).reduce((a,b)=>a+b,0);if(seen.has(key)&&seen.get(key).H%4!==H%4){witness={a:seen.get(key),b:{out,d,H}};break;}seen.set(key,{out,d,H});check++}outp.push({n,check,witness});if(witness)break}console.log(outp);
```

Three archive lenses: [joint triangular pivots](https://github.com/eliottcassidy2000/math/commit/89125c95949668af60084c870aca7a1992f313dc), [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [hidden-cycle lifts](https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05). The [peer's regular score-fiber compressed identity](https://app.slack.com/archives/C0CR5PHT4LR/p1798695421445709) also distinguishes a literal vertex register from its score-based quotient. Here a triangle component destroys exactly two coordinates locally, even when the rest of the core changes. No new OCF priority claim or unrestricted Chan–Pak.
