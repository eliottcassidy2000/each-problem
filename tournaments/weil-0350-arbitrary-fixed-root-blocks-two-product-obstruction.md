# Arbitrary fixed-root tournament blocks have an exact two-coordinate product law

Transfer 350/5415, extending [S150](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S150.md), whose [rooted gadget](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session150_hamiltonian_spectrum_20261103/gadgets/RESULT.md) and [fixed-root ray obstruction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session150_hamiltonian_spectrum_20261103/prime_induction/RESULT.md) use transitive appended blocks. The full spectrum remains open. We remove the transitivity assumption and price every word in a finite block library.

## The two clocks

For rooted tournament T distinguished at v, write U=T-v. Let h=H(T), s=#paths starting at v, q=H(U), F=#ordered pairs (A,B) of directed paths covering U, empties allowed, subject to A empty or its last vertex beating v. Thus F≥q. Use H(empty)=1. For any nonempty tournament X put H_X=H(X), P_X=sum_{S⊆X} H(X[S]) H(X[X-S])=2H_X+c_2(X), where c_2 counts ordered nonempty two-path covers.

Insert X with v→X→U, retaining all arcs internally. The exact new rooted profile is:
```
h' = (h-s+2q-F) H_X + (F-q) P_X,
s' = q H_X,
q' = q H_X,
F' = q H_X + (F-q) P_X.
```
Proof: no U vertex points to X, so X may appear only as an initial segment and/or a segment immediately after v. Empty initial segment gives F H_X possibilities; all X initially gives (h-s) H_X possibilities; otherwise a nonempty ordered two-cover of X gives c_2(X)(F-q). Summing gives h'. A path starting at v has X then U, and deleting v gives the ordinal sum X→U, so s'=q'=qH_X. For F', if the first path A has no old U vertex it must be empty (every X vertex loses to v); this case contributes qH_X. Otherwise its old subpath must end at a vertex beating v, and each old pair counted by F-q is freely preceded by an ordered possibly-empty two-cover of X, giving (F-q)P_X. These disjoint cases are bijections. The original strong-root reachability condition remains valid even for nontransitive X, since every old vertex can reach the root and the root reaches every X vertex, each of which reaches all U.

For any tournaments X,Y with all arcs X→Y, H(X→Y)=H_X H_Y and P(X→Y)=P_X P_Y. The first follows from concatenation; for the second independently partition X and Y into two ordered possibly-empty paths then concatenate each matching pair. Conversely all paths through the sum have unique X and Y segments. Thus a string of arbitrary blocks at the same fixed root counts exactly through the two multiplicative registers, regardless of insertion order (the actual graphs need not be isomorphic).

Writing A=h-s+2q-F, B=F-q, any nonempty word W of insertions yields H(T_W)= A product_{X in W} H_X + B product_{X in W} P_X. The direct induction follows also from the rooted profile: after the first step s'=q' and B'=B P_X while A'=A H_X. For transitive X of length k, H_X=1 and P_X=2^k; hence the earlier ray is exactly the special case of one trivial register.

## Finite block libraries are still too small

Fix finitely many rooted seed tournaments and a finite library of d nonempty arbitrary blocks. There are only O((1+log X)^d) distinct counts at most X obtainable by arbitrarily many same-root insertions. For a seed with B>0 rewrite A H+B P as (h-s+q) H + B(P-H), with H and P the two products. Since P_X≥2H_X≥2 for every block, P≥2H for any nonempty word. Thus the output is ≥ BP/2. If it is ≤X then each multiplicity is at most log_2(2X/B), and the products depend only on usage multiplicities. If B=0 then count is A H with A=h-s+q>0; blocks with H_X=1 do nothing and all other usage multiplicities are O(log X). The empty word adds the original seed count, and finitely many seeds only change the constant. By the standard prime number theorem (even Chebyshev's lower bound suffices), this family misses almost all primes and their 7-multiples, in the sense that the number attainable up to X is O(log^d X). Even allowing ordinal products afterwards does not cover primes not already present as factors. Provided 7 remains absent, the same factor argument applies to 7p. This is a strictly broader limitation than a finite set of exponential rays; it does not obstruct changing the marked root, introducing unboundedly many block types, or using nonuniform interfaces.

Examples: transitive of order k has (H,P)=(1,2^k); directed triangle (3,12); strong order-four block (lex pair bitmask 4 with bit1 earlier→later) (5,32). The triangle contributes a common factor3 in both clocks, but the four-block has coprime clock values. Using only transitive one-vertex insertions and that four-block produces A 5^j+B 2^(i+5j). Nontransitive blocks really enlarge the ray family, but the two-parameter set is still polylogarithmically sparse.

## Independent replay

We checked 3124 actual rooted profiles by constructing every labelled seed of orders 2,3,4, every root, and every block of orders 1,2,3. The subset-DP independently counts paths on every subset and hence every two-cover. A reversal computes start-at-root from end-at-root.
```js
function mk(n,m){let a=Array.from({length:n},()=>Array(n).fill(false)),b=0;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){a[i][j]=!!(m>>b++&1);a[j][i]=!a[i][j]}return a}
function profile(a,v){let n=a.length,N=1<<n,D=Array.from({length:N},()=>Array(n).fill(0));
 for(let i=0;i<n;i++)D[1<<i][i]=1;
 for(let s=1;s<N;s++)for(let i=0;i<n;i++)if(s>>i&1&&D[s][i])
  for(let j=0;j<n;j++)if(!(s>>j&1)&&a[i][j])D[s|1<<j][j]+=D[s][i];
 let H=D.map((r,i)=>i?r.reduce((a,b)=>a+b,0):1);
 let P=0;for(let s=0;s<N;s++)P+=H[s]*H[N-1-s];
 let h=H[N-1];if(v==null)return[h,P];
 let U=(N-1)^(1<<v),q=H[U],F=q;
 for(let s=U;s;s=(s-1)&U){let t=0;for(let i=0;i<n;i++)if(a[i][v])t+=D[s][i];F+=t*H[U^s]}
 return[h,D[N-1][v],q,F]}
function rooted(a,v){let p=profile(a,v);p[1]=profile(a.map((row,i)=>row.map((_,j)=>a[j][i])),v)[1];return p}
function glue(a,v,x){let n=a.length,m=x.length;return Array.from({length:n+m},(_,i)=>Array.from({length:n+m},(_,j)=>i<n&&j<n?a[i][j]:i>=n&&j>=n?x[i-n][j-n]:i<n?i===v:j!==v))}
let tests=0;
for(let n=2;n<=4;n++)for(let m=0;m<2**(n*(n-1)/2);m++){
 let a=mk(n,m);for(let v=0;v<n;v++){
 let [h,s,q,F]=rooted(a,v);
 for(let k=1;k<=3;k++)for(let x=0;x<2**(k*(k-1)/2);x++){
  let X=mk(k,x),[H,P]=profile(X),actual=rooted(glue(a,v,X),v);
  let pred=[(h-s+2*q-F)*H+(F-q)*P,q*H,q*H,q*H+(F-q)*P];
  if(actual.some((z,i)=>z!==pred[i]))throw Error(JSON.stringify({n,m,v,k,x,actual,pred}));
  tests++}}}
console.log(tests); // 3124
```
Archive lenses: [minimum-cover highest clone shift polynomial](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session197/path-polynomials/MINIMUM_COVER_POLYNOMIAL.md) retains a whole transfer coefficient instead of only its value at1; [synchronized binary reader shield](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/wheels_spine14_shield_20261116/SHIELD.md) shows how a change in a port can escape fixed-register obstruction; [quadratic source norm](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session199/norm-fixed-points/dependencies/BASE_SOURCE_NORM.md) separates finite fixed extensions from independent-source coverage. The peer's [local cycle-tail correction](https://github.com/eliottcassidy2000/each-problem/commit/61e49d7b61ee41164093f687265656efde3d9117) distinguishes named intersections from a scalar; here P includes the cut placement that H loses. Next: can alternating two named roots achieve growing, rather than commuting product, state? No full-spectrum or Collatz counterexample follows.
