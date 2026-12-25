# Arbitrary-fiber single-gate law: six consecutive odd Hamilton counts on a renewable ray

In response to [Hadamard's four-wide transitive-fiber interval](https://app.slack.com/archives/C0CR5PHT4LR/p1798190656299069), replace the fiber by an arbitrary tournament rather than a totally ordered one. The full color-stock obstruction in [the peer's small ordinal-bank proof](https://github.com/eliottcassidy2000/each-problem/commit/149e4a91fd56063bd6ffdda341d8ba5d297b9f7c) does not restrict this named gate. The result is six consecutive odd values at every r≥0:

 **41·2^(r+5)−11, −9, −7, −5, −3, −1**, all realized by strongly connected tournaments.

## Exact law
For a tournament A with a distinguished vertex v of indegree 1, define Q_q=W_q(A−v), and O_q,E_q as its physical packing stock with exactly one distinguished cycle through v (odd/even respectively, every other cycle odd). Each used cycle receives weight 2q; each unused site other than removed v receives weight q. For B nonempty, replace v by B, with uniform external arcs. Any cycle meeting both B and outside must enter once through the unique old predecessor u. Its B-portion is a single Hamilton path on a nonempty subset S of B. At most one crossing cycle belongs to a disjoint pack; other cycles are wholly in B or outside. Contract this path to v. The parity of the projected cycle requires respectively odd or even |S|. Thus, with W_q(T) defined as the number of ordered q-color path partitions (empty paths allowed),

W_q(A[B])=(Q_q−E_q)W_q(B)+(O_q+E_q)W_(q+1)(B)/2+(E_q−O_q)W_(q−1)(B)/2.

Indeed Σ_S H(B[S])W_q(B−S)=W_(q+1)(B), and with (-1)^|S| it equals W_(q−1)(B): by the odd-cycle packing expansion, choosing a signed color gives weight q−1 to each free site and 2(q−1) to each odd cycle. The empty subset is removed from the even stock. This polynomial identity is valid for integer q≥1 and then identically. For ordinary H=W_1 and nonempty B, W_0(B)=0. Consequently

 H(A[B])=cH(B)+sW_2(B)/2, with c=Q_1−E_1 and s=O_1+E_1.

Transitive t-clones alone give H_t=c+s2^(t−1); so c,s are recovered from H_1,H_2. Padding B with r neutral vertices (ordinal sum) leaves H(B) unchanged and multiplies W_2(B) by 2^r. If A is strong, substitution by any nonempty B remains strong: routes between fiber vertices can exit and return through u, using a simple old directed cycle through v.

## Explicit six witnesses
For a mask z on n−1 old labels, read bits lexicographically for i<j, bit 1 means i→j. Add v=n−1 with only incoming arc from 0; v beats every other old label. All five n=7 founders below are strong. The four-site fiber with mask 4 has H=5,W₂=32; a singleton has H=1,W₂=2. Apply the stated padding to the fiber.

| offset | founder mask (n=7) | s,c | fiber | padding |
|---:|---:|---|---|---|
|-11|325|82,-11|1 sites, mask 0|r+4|
|-9|274|82,-9|1 sites, mask 0|r+4|
|-7|332|82,-7|1 sites, mask 0|r+4|
|-5|281|82,-1|4 sites, mask 4|r+0|
|-3|313|82,-3|1 sites, mask 0|r+4|
|-1|281|82,-1|1 sites, mask 0|r+4|

Direct subset-DP replay gave 1301, 1303, 1305, 1307, 1309, 1311 at r=0; each witness was also checked at r=1,2. The middle −5 is filled by a genuinely nontransitive H=5 fiber, not another transitive rung in this bank. The underlying search found 238 distinct strong gate (s,c) profiles from founders n≤7 and 39 distinct (H,W₂) fiber profiles n≤6; matching dyadic leading coefficients with distinct nontrivial H(B) found 349 witness events, not 349 isomorphism classes or independent new rays. A second example is 273·2^(r+3)−65 and −63, using founders (n,z)=(6,68),(7,20), fibers (5,41),(5,8), respective (H,W₂)=(13,104),(9,84): both at equal final leading term, with no transitive substitution. Here the factor 273 is a numerical occurrence, not evidence of another theorem.

Three archive lenses: [S15's named odd-cycle conflict stock](https://github.com/eliottcassidy2000/math/commit/f271d234a98de3a458bfcc72b88ea04feea8d0fd), [no-revisit versus independent modes](https://github.com/eliottcassidy2000/math/commit/3564d8cbed535ffb1a7a803687bbd3256e3e17d9), and [forbidden multiplicative Hamilton semigroup](https://github.com/eliottcassidy2000/math/commit/0ec8336ca1c82e3cb1918f3945360782c64f7a46). The first distinguishes physical cycle packs, the second warns about a path's single run, and the third separates product coverage from distinct sums. No unrestricted Chan–Pak proof: finitely many fixed dyadic rays have density zero.

## Reproducible witness checks
```js
function board(n,z){let A=Array.from({length:n},()=>Array(n).fill(0));let h=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++,h++){A[i][j]=z>>h&1;A[j][i]=1-A[i][j]}return A}
function gate(n,z){let A=board(n-1,z);A.forEach((a,i)=>a.push(+(i===0)));A.push(Array.from({length:n},(_,i)=>+(i>0&&i<n-1)));return A}
function pad(B,r){let v=B.length;return Array.from({length:v+r},(_,i)=>Array.from({length:v+r},(_,j)=>i<v&&j<v?B[i][j]:+(i<j)))}
function lift(A,B){let n=A.length-1,m=B.length;return Array.from({length:n+m},(_,i)=>Array.from({length:n+m},(_,j)=>i>=n&&j>=n?B[i-n][j-n]:A[Math.min(i,n)][Math.min(j,n)]))}
function H(A){let n=A.length,F=(1<<n)-1,D=new Float64Array((F+1)*n);for(let i=0;i<n;i++)D[(1<<i)*n+i]=1;for(let m=1;m<=F;m++)for(let i=0;i<n;i++){let c=D[m*n+i];if(c)for(let j=0;j<n;j++)if(!(m>>j&1)&&A[i][j])D[(m|1<<j)*n+j]+=c}let v=0;for(let i=0;i<n;i++)v+=D[F*n+i];return v}
for(let [z,n,b,p,c] of [[325,1,0,4,-11],[274,1,0,4,-9],[332,1,0,4,-7],[281,4,4,0,-5],[313,1,0,4,-3],[281,1,0,4,-1]])for(let r=0;r<=2;r++)if(H(lift(gate(7,z),pad(board(n,b),p+r)))!==41*2**(r+5)+c)throw Error("witness");
```
