# Regular parents with marked bad vertices: complete ternary atlas and sharp existence of one, two and three bad sites

Transfer 437/5413 index 173: the pinned [S51o close marker](https://github.com/eliottcassidy2000/math/commit/13840285a6542f8937a3d1f17c6c7c17e093b728) clears session state only. Commit search recovered the actual [S51o mathematical note](https://github.com/eliottcassidy2000/math/commit/4df5d6f598c5d3c4c660762f66fe1fde8099614b), independently checking the full bad-indicator span on the zero-H1 slice. The previous [all-order support and regular three-bad classification](https://github.com/eliottcassidy2000/each-problem/commit/320da96fe2686026b37c5870af6886cab5799496) establishes the full support without a finite rank argument. Here we close the marked regular-parent atlas and the sharp existence orders for **exactly one or two** bad vertices. Counts of those unmarked classes at every large order remain a separate question.

## 1. Complete marked atlas

Let T be regular on n=2m+1 vertices and let x have H1(T−x)=Z. By the [integral carousel classification](https://github.com/eliottcassidy2000/each-problem/commit/f239e7993d09f5e635b5cc6d7d6a766a69de2712), the child has intrinsic carousel slots s_i>0 on r=2k+1≥3, total N=n−1=2m. Define the cyclic shift P, Q=P^(k+1), and B=sum_(j=1..k)(P^j−P^(−j)). Set α=Bs. The complete necessary and sufficient slot rule is
```
sum_i s_i = N even, α_i in {-1,0,1} for all i.
```
Each odd slot has regular interior. Each even slot has nearly-regular interior with half its physical vertices at each of the two neighboring scores. On α=+1 slots, x beats all vertices; on α=−1 slots, all beat x; on α=0 (even) slots, x beats precisely the internally high-score vertices. There is no further free orientation choice at the apex.

Proof: the child has scores m or m−1. If p_i vertices of a slot beat x, that slot's mean child outdegree is m−p_i/s_i. On the other hand it is (s_i−1)/2 plus the sum of the next k slot sizes. Hence α_i=1−2p_i/s_i, an integer in [-1,1]. Its parity is s_i mod2, since N is even. For odd size α is ±1, so every interior score equals (s_i−1)/2. For even size α=0 and both neighboring interior scores must occur in equal numbers. This also proves the direction rule. Conversely build interiors and wire x by this rule; every other vertex has outdegree m in T, and x then has outdegree m by the total edge count.

Equivalently every balanced ternary word α_i∈{-1,0,1}, sum α_i=0, supplies the entire size family by the recurrence
```
(I-Q)s=(I+Q)α,  i.e.  s_i-s_(i+k+1)=α_i+α_(i+k+1).
```
Choose an integer initial height of parity α at the corresponding slot, then integrate along the one Q-cycle. Sum α=0 closes the recurrence; its parity identity shows s_i≡α_i mod2. All size solutions are an arithmetic progression under common even translation, and sufficiently large translations give all sizes positive. The equation follows from (I-P)B=(I-Q)^2 and P=Q². Both sides have zero sum; I+Q is invertible at odd order, so it is equivalent to Bs=α, not a necessary relaxation.

**Exclude exactly two H1-positive parent subfamilies.** A regular H1-positive parent must itself have equal odd slot sizes d: average exterior-plus-interior degrees give B s=0, whose only solutions are constants, then every interior must be regular. If deleting x leaves a positive child, either x was in a nonsingleton slot (d≥3) and its child vector is d·1−e_i, or the parent had singleton slots and deleting x merged the two opposite slots, giving child vector 1+e_i. Conversely these child size vectors force the unique score-compatible apex extension into the corresponding regular positive parent. For the first, α=−B e_i gives the proper insertion into slot i; its near-regular interior is completed to a regular odd interior. For the second, the double slot splits back into two ordered singleton positions with the inserted apex at its opposite position; the vertex contact rule gives exactly the enlarged carousel. Thus every other chart in the atlas gives a regular H1-zero parent with the designated bad vertex x.

For any fixed order, this gives a finite *exact marked census formula*: sum over the permitted ordered vectors s of length r, weighting by
```
n!/r times product_i U_(s_i)/s_i!,
```
where U_s counts labeled regular interiors for odd s and labeled nearly-regular interiors for even s. Exclude the two positive-parent size patterns. The factor n! includes the choice of the marked apex; division by r accounts for exactly the cyclic rotations of intrinsic slots. This counts (T,x) with x bad, not unmarked T. The unmarked one-/two-bad census additionally requires grouping by how many bad marks each parent has.

## 2. Sharp existence of the singleton indicator in the regular slice

For **every odd n≥7**, put r=n−4≥3. On C_r choose any outer directed triangle and double exactly those three slots, leaving all other slots singleton. Then Bs=B 1_triangle has α=0 at the doubled slots, since the three marks are cyclic, and α=±1 everywhere else: an outside slot cannot be uniform to a directed triangle in a locally transitive carousel. So this vector lies in the atlas.

The new apex x beats the internally high vertex of each double and loses to the internally low one. Those three highs form one live triangle dominated by x; the three lows form a disjoint live triangle dominating x. Either is enough to kill the old generator in the parent. Deleting any other physical vertex leaves at least one of these two disjoint marked killer triangles. The old child after that deletion still has H1=Z: when r≥5 all single-deletion cards are positive, and when r=3 none of its slots can vanish after one deletion. By the positive-to-positive inclusion theorem, the remaining live triangle would map to a primitive generator if the apex-extended card were positive. But the apex marks the triangle, contradiction. Hence x is the **only** bad vertex. Relabeling shows that every singleton indicator is realized inside the regular slice, not merely a general zero-H1 slice, for every odd n≥7. No regular zero-H1 tournament at n=5 has a bad vertex (the unique regular class is C5).

More generally, for any atlas chart with a uniform killer outer triple (a triple contained in α≥0 or in α≤0) and all slots of size at least four, every other deletion preserves such a triangle. Thus sufficiently large common even translation of any such balanced ternary chart gives a regular uniquely-bad parent. This conclusion respects the actual input labels, rather than introducing a linear compatibility space.

## 3. Sharp existence of exactly two bad vertices in the regular slice

For **every odd n≥13**, set k=(n−7)/2≥3, r=2k+1, and choose sizes all one except
```
s_(k-1)=2, s_k=s_(2k)=3.
```
Then N=r+5 and n=N+1. Direct substitution gives α=+1 at 0,...,k except k−1, α=0 at k−1, and α=−1 at k+1,...,2k. Put a directed triangle in each 3-slot and a single oriented edge in the double slot. By the atlas, x beats the high (source) of that double and loses to its low (sink) y.

For each j in k+1,...,2k−1, the triple of slots k−1,j,2k is cyclic: both forward gaps are ≤k and the wrap from 2k to k−1 has length k. Choosing the low y and any physical representatives in j,2k gives a live parent-child triangle dominating x. Thus the parent is zero-H1. If y is deleted, x has exactly the same external comparisons as slot 0: it beats 0 as well as slots 1,...,k and loses to the rest. It joins that module; the remaining child quotient is the original carousel, so T−y is H1-positive. If any other z≠x,y is deleted, at least one of the named killer triangles remains: slot 2k has size three and the bank of intermediate singleton slots has at least two members. As before the positive child after deletion stays positive and the killer triangle rules out positive H1 after adding x. Therefore the bad set is **exactly {x,y}**. The k=2 boundary loses the second intermediate slot and is in the three-bad regime rather than this proof.

The complete marked atlas also excludes exactly-two-bad regular parents at n=5,7,9,11. Here are exact small labeled parent counts (not a sample):
| n | exactly 1 bad | exactly 2 bad | exactly 3 bad |
|---:|---:|---:|---:|
|5|0|0|0|
|7|1680|0|0|
|9|362880|0|0|
|11|87816960|0|4435200|
|13|31135104000|691891200|0|

Why the finite enumeration is exhaustive: for even N≤12 enumerate every odd-length composition s into positive parts and keep |Bs|≤1. The largest possible part in that complete bank is four. All permitted interior types at sizes one, two, three, four are unique up to isomorphism: singleton, directed edge, regular cyclic triangle, and the strong near-regular four tournament, with labeled multiplicities 1,2,2,24. These are obtained by the same degree check on all 2^6 four-site boards. Thus one canonical interior per slot suffices, and the apex is forced. Compute actual TT ranks on each completed parent and its deletion cards, sum label weights n! product U_s/s! / r, then divide by the actual number of bad vertices for unmarking. This proves the small-order exclusion, not merely a random or canonical-interior estimate beyond the justified bank. Together with the previous [regular three-bad classification](https://github.com/eliottcassidy2000/each-problem/commit/320da96fe2686026b37c5870af6886cab5799496), this gives exact existence conditions for all three nonzero bad cardinalities in the regular slice.

## Replay

```js
function board(n,b){let A=Array.from({length:n},()=>Array(n).fill(0)),k=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){A[i][j]=(b>>k++)&1;A[j][i]=1-A[i][j];}return A;}
function strong(A){for(let rev of [0,1]){let S=new Set([0]),q=[0];for(let i=0;i<q.length;i++)for(let j=0;j<A.length;j++)if(!S.has(j)&&(rev?A[j][q[i]]:A[q[i]][j])){S.add(j);q.push(j);}if(S.size!==A.length)return false;}return true;}
function child(A,v){return A.filter((_,i)=>i!==v).map(r=>r.filter((_,j)=>j!==v));}
function h1(A){let n=A.length,D=new Map(),E=0,ix=Array.from({length:n},()=>Array(n));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)ix[i][j]=ix[j][i]=E++;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)if(!(A[i][j]===A[j][k]&&A[j][k]===A[k][i])){let x=(1n<<BigInt(ix[i][j]))^(1n<<BigInt(ix[j][k]))^(1n<<BigInt(ix[i][k]));while(x){let a=x&-x;if(D.has(a))x^=D.get(a);else{D.set(a,x);break;}}}return E-n+1-D.size;}
function bad(A){return A.map((_,i)=>i).filter(i=>h1(child(A,i))===1);}
function check(n){let H={},R={},w={};for(let b=0;b<1<<(n*(n-1)/2);b++){let A=board(n,b);if(!strong(A)||h1(A))continue;let B=bad(A),k=B.length;H[k]=(H[k]||0)+1;w[k]??={b,B};if(A.every(r=>r.reduce((a,b)=>a+b,0)===((n-1)/2)))R[k]=(R[k]||0)+1;}return {H,R,w};}

function makechild(s){let r=s.length,k=(r-1)/2,slot=s.flatMap((a,i)=>Array(a).fill(i)),N=slot.length,A=Array.from({length:N+1},()=>Array(N+1).fill(0));let p=s.map((_,i)=>s.slice(0,i).reduce((a,b)=>a+b,0));
for(let i=0;i<N;i++)for(let j=i+1;j<N;j++){let a=slot[i],b=slot[j],win;if(a!==b)win=+((b-a+r)%r<=k);else{let d=s[a],R=d+(d%2===0?1:0),u=i-p[a],v=j-p[a];win=+((v-u+R)%R<=(R-1)/2);}A[i][j]=win;A[j][i]=1-win;}
for(let i=0;i<N;i++){let o=A[i].reduce((a,b)=>a+b,0);if(o!==N/2&&o!==N/2-1)return null;A[i][N]=+(o===N/2-1);A[N][i]=1-A[i][N];}
return A.every(x=>x.reduce((a,b)=>a+b,0)===N/2)?A:null;}
function test(s){let A=makechild(s);return {s,n:A?.length,h:A?h1(A):null,bad:A?bad(A):null};}

function compositions(n,r){if(r===1)return n>=1?[[n]]:[];let P=[];for(let a=1;a<=n-r+1;a++)for(let t of compositions(n-a,r-1))P.push([a,...t]);return P;}

function fact(n){let a=1n;for(let i=2;i<=n;i++)a*=BigInt(i);return a;}function census(N){let counts={},charts={},L=3n*5n*7n*9n*11n;for(let r=3;r<=N;r+=2)for(let s of compositions(N,r)){let A=makechild(s);if(!A||h1(A))continue;let b=bad(A).length;let W=fact(N+1);for(let a of s){W=W/fact(a)*BigInt([0,1,2,2,24][a]);}counts[b]=(counts[b]||0n)+W*(L/BigInt(r));charts[b]=(charts[b]||0)+1;}return {n:N+1,charts,counts:Object.fromEntries(Object.entries(counts).map(([j,w])=>[j,String(w/(L*BigInt(j)))]))};}
console.log([4,6,8,10,12].map(census));
for(let k=3;k<=7;k++){let s=Array(2*k+1).fill(1);s[k-1]=2;s[k]=s[2*k]=3;let A=makechild(s);console.log(A.length,h1(A),bad(A));}
```

## Archive lenses

- [Near-regular apex and fixed-score Hall deficiency](https://github.com/eliottcassidy2000/math/blob/ec3fcd8b9102104c60b45d8c66dc571c3fdbb822/research/near_regular_apex_antipodes_and_hall_deficiency_20261212.md) keeps the exact high/low apex contact rule that forces our atlas.
- [Balanced ternary return ports](https://github.com/eliottcassidy2000/math/blob/ec3fcd8b9102104c60b45d8c66dc571c3fdbb822/05-knowledge/results/balanced_ternary_returns_20261103/RECOVERY.md) provides a different example of a finite marked ternary state that must balance; here the exact discrete primitive integrates all sign words.
- [Finite marked peeling of constant-center carousels](https://github.com/eliottcassidy2000/math/blob/4c0454ed390d6859c5acde99e2c60a3c059f9dcc/05-knowledge/results/hardy_rule30_constant_center_carousel_and_marked_peeling_20261211.md) retains the individual carrier positions under contraction.
- [Peer's two-pole three-score extremum](https://github.com/eliottcassidy2000/each-problem/commit/739787d226fca4e81e52b7c52fc74da160e5d136) also converts the prescribed score chart to an exact physical contact law. The [positive-parent deletion image polynomial](https://github.com/eliottcassidy2000/each-problem/commit/8b0a51f4849ed869dfd167ccfa4c7f3b610f42a6) ensures the old triangle survives where the apex destroys its image.

Next: classify exactly which small-slot ternary words give two bad marks at arbitrary order; the existence thresholds are settled, but the complete unmarked regular one-/two-bad enumeration is not. No universal higher path-homology conclusion.
