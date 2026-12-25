# All bad indicator supports, high-connectivity witnesses, and the exact regular three-bad census

Transfer 436/5413 index 172: [Opus March 9 S51n](https://github.com/eliottcassidy2000/math/commit/fcbab37127c5d3e2469ebd12d5738eca618a7633). The archive finite census observes every support of size at most three among zero-H1 parents; there is no fixed three-dimensional linear compatibility subspace. We prove literal support realizability for all orders, including strongly connected parents, and classify the regular-score extreme exactly.

## 1. Full indicator support even inside strong parents

Use the [all-order bound](https://github.com/eliottcassidy2000/each-problem/commit/3572046e42019d1e5a86f0046e229fed248c8936): a zero-H1 parent has at most three bad vertices, where bad means H1 after deleting that vertex is Z. The module contraction in the [integral H1 classification](https://github.com/eliottcassidy2000/each-problem/commit/f239e7993d09f5e635b5cc6d7d6a766a69de2712) preserves H1. Replacing a vertex by a nonempty transitive module preserves strongness if the outer tournament is strong. If the new module has more than one vertex, deleting one clone leaves the quotient unchanged; none of those clones is bad. Deleting any original unexpanded site has exactly the old H1 status by contraction. Thus an arbitrary nonbad vertex can be inflated without changing the precise bad set. Inflating a bad vertex makes exactly that old bad coordinate disappear.

The six-site low-to-high orientation masks 83,18,20,152 have respectively zero-H1 and bad sets ∅,{2},{3,4},{1,4,5}; each is strong. Exact binary TT ranks establish these claims because the integral degree-one groups are free. Inflating any nonbad vertex realizes all four sizes at every n≥6, and relabeling realizes every individual subset of size ≤3. At n=5 the empty set occurs on a transitive board; a source over a positive four-site board realizes size one; strong masks 10 and 41 realize two and three. Strong order five permits only the latter two sizes (complete finite replay below). Consequently the indicator support is exactly the Hamming ball of radius three for all n≥5, and even for the strong restriction at n≥6. The vectors of singleton support give the full integral lattice and full linear span over every field, not merely dimension n over R.

The high-connectivity version is not restricted to a small fixed bottleneck. For t≥2 take the [three-bad marked C5 family](https://github.com/eliottcassidy2000/each-problem/commit/76cc5fa83dcb76b19950e2358d6e23d4d45de028) of slot sizes (t,t,t,1,t), reversing the marked w→u between slots 0,1. It is zero-H1 with exactly three bad vertices, at total order 4t+1, and **vertex connectivity exactly t+1**. If at most t vertices are deleted and all four nonsingleton slots remain, the three macroshores (W∪U),C,D form a directed triangle and hence a strong core. The singleton v, if present, joins because C→v→D. If an entire size-t slot is removed, no further sites are deleted. Removing W or U leaves an obvious directed cycle through the other slots. Removing C leaves U→v→D→U, and W joins via v→W and its unflipped arcs toward U. Removing D leaves W→C→v→W, and U joins via its unflipped contacts with W and U→C. These paths work for every physical vertex, even when the marked arc is reversed, because t≥2. Conversely removing C and v makes D a source module over W∪U, disconnecting the tournament. Thus the threshold is exact. Cloning any selected subset of the three bad vertices kills precisely those coordinates and cannot decrease connectivity (a deletion of ≤t physical vertices removes at most t whole quotient sites; when contracted remaining slots are strong the lift is strong). This provides arbitrarily highly connected zero-H1 parents with any prescribed bad-set cardinality.

## 2. Regular three-bad parents exist on exactly one congruence class

Let n be odd, n≥5. A regular tournament with H1=0 and exactly three bad vertices exists **iff n=6k−1 for k≥2**. In that case its revived carousel has r=2k+1 slots with sizes
```
s_0=s_1=2, s_(k+1)=1, all other s_i=3.
```
Here w (slot 0) is the internal source, u (slot 1) the internal sink, and every 3-slot is the directed triangle. The unique marked arc reversal w→u makes the original board regular. In particular there is one isomorphism class at each permitted order, and the exact labeled count is
```
n! / 3^(r−3) = n! / 3^(2k−2).
```

Proof. Use the prior complete three-bad classification to revive the parent T to T'=C_r[S_0,...,S_(r−1)] with r=2k+1≥5, v the singleton of slot k+1, and the directed marked arc from w in slot 0 to u in slot 1. In T' the physical scores are the common regular outdegree K=(n−1)/2 except w has K+1 and u has K−1. In any other slot the identical external score implies an internally regular tournament, hence odd slot size. Let P be the cyclic shift (P s)_i=s_(i+1) and B the outer skew matrix, B=Σ_(j=1..k)(P^j−P^(−j)). Taking the average outdegree in each slot gives
```
(Bs)_0=2/s_0, (Bs)_1=−2/s_1, other coordinates zero.
```
Indeed 2 exterior score plus mean twice internal outdegree minus n−1 is precisely Bs. Thus s_0,s_1 divide 2; since all other slots are odd and r,n are odd, they are both one or both two. Both one is impossible: subtracting the adjacent equations gives (Bs)_0−(Bs)_1=s_0+s_1−2s_(k+1)=0, instead of 4. Both two gives Bs=e_0−e_1.

The skew matrix B has kernel exactly the constant vector. Put Q=P^(k+1), so Q²=P and (I−P)B=(I−Q)². If Bz=0 then (I−Q)²z=0; a finite cyclic shift is diagonalizable over Q extended to C, or simply summing along each shift orbit gives (I−Q)z=0. Since gcd(k+1,r)=1, z is constant. Moreover (I−P) annihilates precisely constants, and both Bs and the target e_0−e_1 have zero sum. Consequently checking the equation after applying (I−P) is sufficient. Directly,
```
s = 3·1 − e_0 − e_1 − 2 e_(k+1)
```
satisfies (I−Q)²s=(I−P)(e_0−e_1): this follows on e_0 using e_1=Q^(-2)e_0 and e_(k+1)=Q^(-1)e_0. Thus it is the unique solution with s_(k+1)=1. Its sum is 3r−4=6k−1. The mean constraints force the indicated orientations inside the paired slots (w source, u sink) and regular directed triples outside. Conversely the score computation then holds at every vertex, and reversing the marked arc yields a valid regular three-bad parent by the earlier classification.

The marked triple is recovered from the deletion bank, so the revived quotient with w at slot zero has no rotational divisor. Both doubled slots have two possible choices for the marked site and then one forced internal orientation. Every size-three slot has two directed cyclic orientations. Dividing labeled placements by 2!² and (3!)^(r−3), then multiplying by 2² and 2^(r−3) gives the stated n!/3^(r−3). First admissible n=11 has 4,435,200 labeled regular three-bad boards. No regular three-bad boards at n5,7,9; the next sizes are 17,23,29.

Finite replay: all 1,024 and 32,768 labeled boards at n5,6, full strong bad distributions respectively {2:120,3:120} and {0:1680,1:4320,2:7200,3:4320}. Slot equations scanned n5,7,...,19. Explicit regular witnesses checked by actual TT ranks and all deletion cards at n11,17,23,29. All vertex deletions through the first disconnection checked in t=2,3 high-connectivity examples giving κ=3,4.
```js
function board(n,b){let A=Array.from({length:n},()=>Array(n).fill(0)),k=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){A[i][j]=(b>>k++)&1;A[j][i]=1-A[i][j];}return A;}
function strong(A){for(let rev of [0,1]){let S=new Set([0]),q=[0];for(let i=0;i<q.length;i++)for(let j=0;j<A.length;j++)if(!S.has(j)&&(rev?A[j][q[i]]:A[q[i]][j])){S.add(j);q.push(j);}if(S.size!==A.length)return false;}return true;}
function child(A,v){return A.filter((_,i)=>i!==v).map(r=>r.filter((_,j)=>j!==v));}
function h1(A){let n=A.length,D=new Map(),E=0,ix=Array.from({length:n},()=>Array(n));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)ix[i][j]=ix[j][i]=E++;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)if(!(A[i][j]===A[j][k]&&A[j][k]===A[k][i])){let x=(1n<<BigInt(ix[i][j]))^(1n<<BigInt(ix[j][k]))^(1n<<BigInt(ix[i][k]));while(x){let a=x&-x;if(D.has(a))x^=D.get(a);else{D.set(a,x);break;}}}return E-n+1-D.size;}
function bad(A){return A.map((_,i)=>i).filter(i=>h1(child(A,i))===1);}
function check(n){let H={},R={},w={};for(let b=0;b<1<<(n*(n-1)/2);b++){let A=board(n,b);if(!strong(A)||h1(A))continue;let B=bad(A),k=B.length;H[k]=(H[k]||0)+1;w[k]??={b,B};if(A.every(r=>r.reduce((a,b)=>a+b,0)===((n-1)/2)))R[k]=(R[k]||0)+1;}return {H,R,w};}

function compositions(n,r){if(r===1)return n>=1?[[n]]:[];let P=[];for(let i=1;i<=n-r+1;i++)for(let s of compositions(n-i,r-1))P.push([i,...s]);return P;}
function chart(s){let r=s.length,k=(r-1)/2,slot=s.flatMap((a,i)=>Array(a).fill(i)),N=slot.length,w=0,u=s[0],v=s.slice(0,k+1).reduce((a,b)=>a+b,0),A=slot.map((a,i)=>slot.map((b,j)=>a===b?+(i<j):+((b-a+r)%r<=k)));for(let i=0;i<N;i++)for(let j=i+1;j<N;j++)if(slot[i]===slot[j]&&s[slot[i]]===3&&j-i===2){A[i][j]=0;A[j][i]=1;}if(s[1]===2){A[u][u+1]=0;A[u+1][u]=1;}A[w][u]=0;A[u][w]=1;return {A,w,u,v};}
function regScan(n){let hits=[];for(let r=5;r<=n;r+=2){let k=(r-1)/2;for(let s of compositions(n,r)){if(s[k+1]!==1||s[0]>2||s[1]>2||s.slice(2).some(x=>x%2===0))continue;let a=s.map((x,i)=>2*Array.from({length:k},(_,j)=>s[(i+j+1)%r]).reduce((p,q)=>p+q,0)+x-n),right=s.map((x,i)=>i===0?2/x:i===1?-2/x:0);if(a.every((x,i)=>x===right[i]))hits.push(s);}}return hits;}
function demo(k){let s=Array(2*k+1).fill(3);s[0]=s[1]=2;s[k+1]=1;let {A,w,u,v}=chart(s),n=A.length;return {n,regular:A.every(x=>x.reduce((a,b)=>a+b,0)===(n-1)/2),H1:h1(A),bad:bad(A),marked:[w,u,v]};}
function del(A,S){return A.filter((_,i)=>!S.includes(i)).map(r=>r.filter((_,j)=>!S.includes(j)));}
function conn(A){let n=A.length;for(let d=0;d<n-1;d++){let S=[];function rec(p){if(S.length===d)return !strong(del(A,S));for(let i=p;i<n;i++){S.push(i);if(rec(i+1))return true;S.pop();}return false;}if(rec(0))return {d,S};}return {d:n-1};}

console.log(check(5),check(6));
console.log(Array.from({length:8},(_,i)=>({n:5+2*i,hits:regScan(5+2*i)})));
console.log([2,3,4,5].map(demo));
console.log([2,3].map(t=>{let T=chart([t,t,t,1,t]);return {t,conn:conn(T.A),bad:bad(T.A)};}));
```

## Archive connections

- [Positive clock via module expansion](https://github.com/eliottcassidy2000/math/blob/b4bf4613adf33d28d6c066db893c538d75ff4d04/session197/positive-clock/PROOF.md) gives the correct exterior incidence carrier; here it preserves or removes named bad labels, rather than just Hamilton growth.
- [Rule 90 carousel arc-fault radius](https://github.com/eliottcassidy2000/math/blob/b4bf4613adf33d28d6c066db893c538d75ff4d04/research/first-42-carousel-rule90-port-odd-even-arrow-fault-radius.md) separates one physical edit from equivalent circular charts; the uniquely recovered revived edge here is exactly such a mark.
- [Cyclic unit-bracket frieze quotient](https://github.com/eliottcassidy2000/math/blob/b4bf4613adf33d28d6c066db893c538d75ff4d04/research/heraclitus_mc3_frieze_carousel_tournament_simplex_exact_quotient.md) retains the shear and its shift, as does Q=(P^(k+1)) in this finite score equation.
- [Peer coefficientwise deletion deck optimization](https://github.com/eliottcassidy2000/math/commit/9b647d1c1e16fb25473ad3538a5359e56485829c) relates the positive-parent image deck to a score chart. Here regularity of the zero-H1 parent after a marked reversal forces a completely different, rigid integer size vector. The [two-pole three-score extremum](https://github.com/eliottcassidy2000/each-problem/commit/739787d226fca4e81e52b7c52fc74da160e5d136) gives a second reason to retain the marked score difference.

Next: characterize the regular one-bad and two-bad families, and the exact maximum vertex connectivity at each bad-set cardinality and order. No higher homology vanishing or Hamilton extremal claim.
