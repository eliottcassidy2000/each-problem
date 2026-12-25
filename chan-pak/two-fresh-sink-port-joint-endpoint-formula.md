# All two-fresh-sink continuations from joint endpoint reads on one founder

2026-12-25. Extends [the single-port marginal identity](https://github.com/eliottcassidy2000/each-problem/commit/cc80e6e1cb04ef91c546a5e68b8ff05cafb8320d) and [adjoint frontier](https://github.com/eliottcassidy2000/each-problem/commit/5fb6f07f418de6ea13d49ccefb18aaf014ea1b10). After adding X with sole backward arc X->a, add Y with sole backward arc Y->b; b can be old or X. There is an exact formula for every pair (a,b) using only one/two endpoint marks on at most three paths in the founder. Thus two-rung lookahead does not mathematically require rerunning a full one-rung bank separately below every intermediate port. This is a count identity and an algorithmic interface, not an assertion of primality or an implementation benchmark at high order.

Write H for the founder Hamilton count, S_a,E_a for its Hamilton start/end counts, and U_a for the number of unordered spanning two-path covers with a as one head. Define:
- K_ab: Hamilton paths with head a and tail b.
- W_ab: unordered spanning two-path covers with *one component* having head a and tail b (possibly a=b for a singleton).
- V_ab: unordered spanning two-path covers with tail a and head b on *different* components. In particular V_aa=0.
- D_ab: the number of unordered spanning two- **or** three-path covers with both a and b as distinct heads. Put D_aa=0.

For b old the exact answer is
```
H2(a,b)=H + 2 S_b + S_a - E_a + 2 U_b + U_a
         - V_ab - K_ab - K_ba - W_ab - W_ba + 2 D_ab .
```
For b=X the answer is
```
H2(a,X)=H + 2(S_a+U_a).
```

## Disjoint decomposition

Assume first b is old, so X->Y. Delete X and Y from a Hamilton path and retain its nonempty old fragments.
1. If the two new vertices are adjacent they must appear as XY. At the beginning the old path has head b (S_b). At the end it can have any tail except a (H-E_a). In the middle the right component has head b and the left must not have tail a (U_b-V_ab).
2. If they are not adjacent and neither is last, they are followed by distinct old components whose heads are a,b. There are either two old components (one special vertex starts the full path) or three (the component without the named heads is first). Each such cover allows both X-before-Y and Y-before-X. Edges from a preceding old component to that next new vertex are automatically legal: the forbidden port sits in the following disjoint component. This gives 2D_ab.
3. If X is last and Y is not adjacent to it, either Y is first (S_b-K_ba) or Y separates the two old components (U_b-W_ba); in either case the last old tail cannot be a. If Y is last interchange a and b. This proves the first formula including the diagonal a=b.
4. When b=X, Y can only be last or directly followed by X. In the last case the penultimate vertex cannot be X, so there are S_a+U_a paths in the once-extended board ending at an old vertex. For a YX pair the beginning/middle/end options give S_a,U_a,H respectively. These options are disjoint.

## Marked-frontier consequence

Allow up to three expired heads. At the final layer assign each desired payoff to one or two endpoint slots: whether the two slots come from the same fragment or distinct fragments is still visible. Reverse a transition by copying each slot to its unique input origin, or emitting that endpoint's physical name when it is born. At most two endpoint slot indices need tracing jointly; allow two different slots to name the same vertex when a singleton requires it. Complete all pairs either by retaining the one emitted name until the second birth or by pinning the first query name before the reverse pass. Thus the second-order formula needs marked pair information, not just a pair of single-port count vectors. The O(n²) size of the full output is not hidden in a purported width-only bound.

Exhaustive replay: all 32,110 choices (labeled founder, a, b) through founder order five agree with direct Hamilton path enumeration.
```js
let checked=0;
function brute(n,edges){let r=Array.from({length:n+1},()=>[]);function go(mask,p){if(mask===(1<<n)-1){r[1].push(p);return;}for(let v=0;v<n;v++)if(!(mask>>v&1)&&(!p.length||edges[p.at(-1)][v]))go(mask|1<<v,[...p,v]);}go(0,[]);return r[1];}
function props(n,A){const N=1<<n,F=N-1,P=Array.from({length:N},()=>[]);function go(s,p){if(p.length)P[s].push(p);for(let v=0;v<n;v++)if(!(s>>v&1)&&(!p.length||A[p.at(-1)][v]))go(s|1<<v,[...p,v]);}go(0,[]);
let S=Array(n).fill(0),E=S.slice(),U=S.slice(),K=Array.from({length:n},()=>S.slice()),V=K.map(r=>r.slice()),W=K.map(r=>r.slice()),D=K.map(r=>r.slice());
for(let p of P[F]){S[p[0]]++;E[p.at(-1)]++;K[p[0]][p.at(-1)]++;}
for(let s=1;s<F;s++)for(let p of P[s])for(let q of P[F^s]){
 U[p[0]]++;V[p.at(-1)][q[0]]++;W[p[0]][p.at(-1)]++;D[p[0]][q[0]]++;
}
for(let s=1;s<F;s++){let rem=F^s;for(let t=(rem-1)&rem;t;t=(t-1)&rem){let u=rem^t;for(let p of P[s])for(let q of P[t])for(let r of P[u])D[p[0]][q[0]]++;}}
return {H:P[F].length,S,E,U,K,V,W,D};}
function add(A,a){return A.map((r,j)=>[...r,+(j!==a)]).concat([Array.from({length:A.length+1},(_,j)=>+(j===a))]);}
for(let n=1;n<=5;n++){let m=n*(n-1)/2;for(let w=0;w<2**m;w++){let A=Array.from({length:n},()=>Array(n).fill(0));let z=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){A[i][j]=w>>z++&1;A[j][i]=1-A[i][j];}const {H,S,E,U,K,V,W,D}=props(n,A);for(let a=0;a<n;a++)for(let b=0;b<=n;b++){const pred=b===n?H+2*(S[a]+U[a]):H+2*S[b]+S[a]-E[a]+2*U[b]+U[a]-V[a][b]-K[b][a]-K[a][b]-W[b][a]-W[a][b]+2*D[a][b];if(pred!==brute(n+2,add(add(A,a),b)).length)throw Error(n+" "+w+" "+a+" "+b);checked++;}}}console.log(checked);
```

Archive lenses: the [Hamilton path/cycle distinction](https://github.com/eliottcassidy2000/math/commit/57c80112bf5d52e88b26786fddbbe463004cb1d5) warns not to quotient the free ends when deleting new vertices; the [Motzkin cross-wiring warning](https://github.com/eliottcassidy2000/math/commit/8124f5a59a813f364aa0fab9198bbb579e80a155) motivates keeping same-component and different-component endpoint reads apart; the [pair-weight mismatch](https://github.com/eliottcassidy2000/math/commit/d8b311b6d6089d638f33515f328defca3af5add2) distinguishes a shared relation from its signed weights. Here the signed corrections are literal exclusions of forbidden ports.
