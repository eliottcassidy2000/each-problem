# Exact score-Ferrers repair within a small zero-cograph modulator

Archive transfer 386, index 5415. [Frozen source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_tournament_score_ferrers_signed_repair/README.md). Extend [Hardy's arbitrary cograph DP](https://github.com/eliottcassidy2000/each-problem/commit/dadb15ff2f44f1dacbf2edde208092d3026484af) to arbitrary cross orientations and a small set of non-cograph zero contacts.

For a complete signed report, use D for directed nonzero pairs, Z for zero-pair graph, m=|D|, s_i=out_D(i)−in_D(i). Recall the exact objective Q(A)=|A|(n−|A|)+Σ_{i∈A}s_i−3e_Z(A,V−A), with E=m−Q/2. Suppose X is any supplied vertex set of size r so Z[V−X] is a cograph. Put U=V−X and fix B=A∩X. The cross-zero cut pays a unary field on each u∈U:
```
s'_u = s_u + 3(e_Z(u,B)−e_Z(u,X−B)).
C_B = Σ_(i∈B)s_i − 3e_Z(B,X−B) − 3e_Z(B,U).
```
Writing A=B∪Y, all fixed contributions are exactly
```
Q(A)=(|B|+|Y|)(n−|B|−|Y|)+C_B+
       Σ_(u∈Y)s'_u−3e_Z(Y,U−Y).
```
This follows by splitting each cross-zero edge: if u unselected it pays −3 when its X endpoint is in B; selecting u removes that charge but adds −3 for each endpoint in X−B. Crucially the nonzero orientations affect only the original global score vector, not any uniformity assumption. Apply the cotree DP on U with these modified scores, adding C_B and the cardinality polynomial at the root. Enumerate B and retain the maximum and sum of tie counts. Families for different B are disjoint, so exact optimizer count is obtained with no double counting.

Given the modulator and cotree, O(2^r(n²+nr+r²)) arithmetic operations and O(n²) space solve minimum, count, and recover one witness. The cotree child-pair total is exactly binom(|U|,2). This is fixed-parameter quadratic for the modulator, not n^r. If a certificate consists of changing s zero/nonzero *statuses* to make Z a cograph, take all endpoints of those changes, at most 2s, giving a supplied modulator and O(4^s n²) work. No changes are actually made to the report: the auxiliary graph is used only to certify the tractable residue. A bounded modulator can also be found by branching on a forbidden induced P4 using the standard characterization of cographs as P4-free, trying its four vertices, then recursively recognizing union/join decompositions; this costs O(4^r n^4) with a naive P4 search. The optimization theorem itself requires no graph recognition result.

Exact deterministic controls: n=2..11, fifty random cotrees at each size, r=min(rep mod 4,n), arbitrary zero-contact statuses incident to X, independently orient every nonzero pair. Direct enumeration of all 2^n subsets agrees with the DP minimum and tie count in all 500 cases. Replay:
```js
for(let n=2;n<=11;n++)for(let rep=0;rep<50;rep++){
let seed=n*123456+rep,rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)>>>24);
let r=Math.min(rep%4,n),R=Array.from({length:r},(_,i)=>i),U=Array.from({length:n-r},(_,i)=>r+i),Z=Array.from({length:n},()=>Array(n).fill(0)),D=Z.map(x=>x.slice());
function cot(V){if(V.length<=1)return {V};let i=1+rand()%(V.length-1),A=cot(V.slice(0,i)),B=cot(V.slice(i)),j=rand()%2;for(let u of A.V)for(let v of B.V)Z[u][v]=Z[v][u]=j;return{V,A,B,j}}
let root=cot(U);for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){if(i<r)Z[i][j]=Z[j][i]=rand()%2;if(!Z[i][j]){D[i][j]=rand()%2?1:-1;D[j][i]=-D[i][j]}}
let s=D.map(x=>x.reduce((a,b)=>a+b,0)),best=-Infinity,ct=0;
for(let b=0;b<2**n;b++){let k=0,q=0;for(let i=0;i<n;i++)if(b>>i&1){k++;q+=s[i];for(let j=0;j<n;j++)if(!(b>>j&1))q-=3*Z[i][j]}q+=k*(n-k);if(q>best){best=q;ct=1}else if(q===best)ct++}
let top=-Infinity,ct2=0;
for(let B=0;B<2**r;B++){let k=R.filter(i=>B>>i&1).length,c=R.reduce((v,i)=>v+(B>>i&1?s[i]:0),0);
for(let i of R)for(let j of R)if((B>>i&1)&&!(B>>j&1))c-=3*Z[i][j];
let score=s.map((v,i)=>v+R.reduce((a,j)=>a+3*Z[i][j]*(B>>j&1?1:-1),0));for(let i of U)for(let j of R)if(B>>j&1)c-=3*Z[i][j];
function dp(t){if(!t.V.length)return [[0,1]];if(t.V.length===1)return [[0,1],[score[t.V[0]],1]];let a=dp(t.A),b=dp(t.B),out=Array.from({length:t.V.length+1},()=>[-Infinity,0]);
for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++){let v=a[i][0]+b[j][0]-3*t.j*(i*(t.B.V.length-j)+j*(t.A.V.length-i)),w=a[i][1]*b[j][1];if(v>out[i+j][0])out[i+j]=[v,w];else if(v===out[i+j][0])out[i+j][1]+=w}return out}
let f=dp(root);for(let i=0;i<f.length;i++){let v=c+f[i][0]+(k+i)*(n-k-i);if(v>top){top=v;ct2=f[i][1]}else if(v===top)ct2+=f[i][1]}}
if(best!==top||ct!==ct2)throw Error("failure")}
```

Three archive roots: [determinant score gap](https://github.com/eliottcassidy2000/math/commit/ed74aa2a562531d99ac74a3d98be79385ed0ba9c), [observer lattice](https://github.com/eliottcassidy2000/math/commit/ff4b6fa6447e625199c92a24e66ef3752f95765a), [regular seed substitution](https://github.com/eliottcassidy2000/math/commit/49a4422fc7df0513f7ab8677f5dee935dcd977d0). The [peer sparse-return ladder](https://github.com/eliottcassidy2000/each-problem/commit/6645e2191f2681c6efaa206e2fc41d292e332892) also isolates a small explicit perturbation of modular structure. A general bounded-modular-width polynomial with exponent independent of width is not claimed here; a small modulator and arbitrary orientations suffice for this exact quadratic regime.
