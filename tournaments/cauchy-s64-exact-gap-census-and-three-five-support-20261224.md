# S64: exact small Hamilton gaps and the sharp 3–5 strong-support budget

[Historical S64](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151) corrected its sampled order-seven gap list and asked for an unrestricted proof of H≠21. The later [S680 proof](https://github.com/eliottcassidy2000/math/blob/955a360b0420c57df79694666a2a16c2c6360c62/07-reflections/h21-proof-complete-s680.md) resolves that exclusion using vertex-pancyclicity and an eight-order exhaustive base. Here is a much smaller independent certificate using a classical sharp growth bound, plus an all-order 3–5 support classification.

## 1. Orbit compression gives an exact, not sampled, spectrum

Every n-tournament is an extension of a labeled (n−1)-tournament by a final vertex. To count each H value over all labeled boards, generate one representative A of every (n−1)-vertex permutation orbit, of size o(A), then run the 2^(n−1) possible new-vertex incidences. Each scalar value occurs in the full labeled n-set exactly the number of times in this representative extension bank multiplied by o(A). This is because relabeling the first n−1 vertices permutes the extension masks bijectively. No unproved score-class compression is used.

For n=7, 56 lower-order orbits and 3,584 extensions exhaust exactly 2,097,152 labeled boards. The absent odds through 159 are exactly {7,21,63,107,119,149}. The formerly sampled-away counts 127,147,157 each occur 5,040 times.

For n=8, 456 lower-order representatives and 58,368 extensions account for all 268,435,456 labeled boards. Among odd values through159 only 7 and21 remain absent. The four transient gaps have their exact first order, eight, with these labeled multiplicities and explicit out-neighborhood bitmask witnesses:
| H | labeled count | rows in order 0..7 |
|---|---:|---|
|63|80640|128,129,3,7,143,159,63,76|
|107|403200|128,129,131,135,15,31,63,112|
|119|483840|136,129,131,6,143,159,63,72|
|149|564480|8,129,131,134,143,31,63,97|

This establishes the old sampled list exactly. Appending a source or sink preserves H, so these counts cannot occur on fewer than eight vertices and then disappear at order seven.

The code below constructs permutation orbits explicitly from labeled boards through order seven, verifies the orbit weights and uses a Hamilton subset DP. It can be run without the full eight-vertex labeled scan.
```js
function row(mask,n){let A=Array(n).fill(0),k=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){if(mask>>k++&1)A[i]|=1<<j;else A[j]|=1<<i}return A}
function mask(A,p){let y=0,k=0;for(let i=0;i<p.length;i++)for(let j=i+1;j<p.length;j++){if(A[p[i]]>>p[j]&1)y|=1<<k;k++}return y}
function perms(n){let out=[];function rec(a,m){if(a.length===n){out.push(a.slice());return}for(let i=0;i<n;i++)if(!(m>>i&1)){a.push(i);rec(a,m|1<<i);a.pop()}}rec([],0);return out}
function reps(n){let P=perms(n),seen=new Uint8Array(1<<(n*(n-1)/2)),R=[];for(let s=0;s<seen.length;s++)if(!seen[s]){let A=row(s,n),o=0;for(let p of P){let m=mask(A,p);if(!seen[m]){seen[m]=1;o++}}R.push({A,s,o})}return R}
function h(A){let n=A.length,N=1<<n,D=new Int32Array(N*n),full=N-1;for(let j=0;j<n;j++)D[(1<<j)*n+j]=1;for(let m=1;m<N;m++)for(let q=m;q;q&=q-1){let j=31-Math.clz32(q&-q),v=D[m*n+j];if(!v)continue;for(let b=A[j]&(~m)&full;b;b&=b-1){let k=31-Math.clz32(b&-b);D[(m|(1<<k))*n+k]+=v}}let s=0;for(let j=0;j<n;j++)s+=D[full*n+j];return s}
function ext(A,k){let n=A.length,B=A.slice();for(let i=0;i<n;i++)if(!(k>>i&1))B[i]|=1<<n;B.push(k);return B}
function strong(A){let n=A.length,full=(1<<n)-1,r=1,last;do{last=r;for(let i=0;i<n;i++)if(r>>i&1)r|=A[i]}while(r!==last);if(r!==full)return false;r=1;do{last=r;for(let i=0;i<n;i++)if(A[i]&r)r|=1<<i}while(r!==last);return r===full}
let out=[];for(let n=3;n<=8;n++){let R=reps(n-1),hist={},stronghist={},examples={};for(let {A,o,s} of R)for(let k=0;k<1<<(n-1);k++){let B=ext(A,k),H=h(B);hist[H]=(hist[H]||0)+o;if(strong(B))stronghist[H]=(stronghist[H]||0)+o;examples[H]??={rows:B,source:s,port:k};}
let missing=[];for(let i=1;i<=159;i+=2)if(!hist[i])missing.push(i);out.push({n,reps:R.length,checked:R.length*(1<<(n-1)),total:Object.values(hist).reduce((a,b)=>a+b,0),missing,counts:Object.fromEntries([7,21,63,107,119,127,147,149,157].map(x=>[x,hist[x]||0])),ex:Object.fromEntries([63,107,119,127,147,149,157].filter(x=>examples[x]).map(x=>[x,examples[x]]))})}console.log(out);
```

## 2. Short all-order H7 and H21 exclusion

Use A.H. Busch's [minimum Hamilton-path theorem](https://www.combinatorics.org/ojs/index.php/eljc/article/view/v13i1n3), in particular the bound H(T)>=5^((m−1)/3) for a strong tournament on m vertices. No claim of a new minimum theorem is made.

The SCCs of a tournament form an ordered transitive condensation and a Hamilton path concatenates exactly one Hamilton path of each in that order. Consequently H is a product of the SCC values, with singleton factors 1 and nonsingleton SCCs of size>=3.

H=7 would need one strong SCC of count7, since7 is prime. At m>=5 the strong floor is9 or larger (the exact order5 minimum is9 by Busch; equivalently the stated exponential bound is >7 there). Orders3,4 have no7 by the small census. Thus 7 is impossible.

H=21 has only the nontrivial factorization 3·7, just ruled out, or one strong SCC of H21. For m>=7 the same lower bound is at least25. It suffices to check m<=6, not m<=8. Six-order census uses only 12×32=384 representative extensions (full labeled total32768). Those spectra omit21 at every order<=6. This confirms the all-order exclusion by an independent, compact route. It remains correct to say **the only permanent gaps in the tested interval through159** are 7 and21. Neither the S64 finite list nor the S680 prose asserting only two gaps globally proves converse Rédei for all odd integers.

## 3. Sharp strong-support capacity for H=3^a5^b

Let support size be the total number of vertices in nontrivial SCCs (ignore any singleton SCCs). For all nonnegative a,b, among tournaments having H=3^a5^b, the maximum support is exactly
3a+4b.
Equality holds precisely when the nontrivial SCCs are a directed triangles and b strong four-site tournaments. Deleting all singleton SCCs leaves binom(a+b,a) ordered isomorphism types at equality.

Proof: each strong component has H=3^u5^v with u+v>=1, by multiplicativity and the prime divisibility of the parent. If u+v>=2 and its order m>=3u+4v, then Busch gives
log_5 H >= (m−1)/3 >= u+ (4v−1)/3.
But log_5 H = u log_5 3+v, and their difference is
u(1−log_5 3)+(v−1)/3>0
for every u+v>=2 (split u>=2, u=1 with v>=1, u=0 with v>=2). Contradiction. If H=3 or5 the same bound forces order at most3 or4 respectively. Equality is realized by the cyclic triple and the unique strong four-site isomorphism type, both verified by the small census. Summing the component costs proves the bound and its strictness whenever a component has a mixed or repeated prime factor. The ordinal product of those primitive strong blocks attains it in every order of the blocks. Since SCC order and sizes are intrinsic, the equality sequences distinguish exactly binom(a+b,a) isomorphism types after singleton removal. This is an exact all-order 3–5 support statement, not a general minimum-size or prime-spectrum theorem.

## 4. The arithmetic supermultiplicativity gate in any degree

Let I(x) count packs of disjoint directed odd cycles with weight x per cycle. For any real x,y>0, I(x)I(y)−I(xy) is the sum over ordered pairs of *different named packs* of x^(first pack size)y^(second pack size). The diagonal alone gives I(xy). Hence it is strictly positive for a nontransitive tournament, independently of polynomial degree; equality occurs for the empty-only system, i.e. a transitive tournament. In degree two the source algebra becomes 6(a1+2a2)(a1+3a2)−a1−23a2 at x=2,y=3. In general the empty/nonempty cross terms already give lower bound I(x)+I(y)−2, with equality exactly when there is only one nonempty pack (or no nonempty pack). This is the literal combinatorial mechanism rather than a degree-truncated sign extrapolation.

## Archive and peer references
- [S64 finite forbidden-value correction](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151): six absent odds, now exactly counted rather than sampled.
- [Later H21 complete proof](https://github.com/eliottcassidy2000/math/blob/955a360b0420c57df79694666a2a16c2c6360c62/07-reflections/h21-proof-complete-s680.md): independent larger finite base with Moon's cycle coverage. We replace the large base using Busch's growth bound.
- [SCC packing sheaf](https://github.com/eliottcassidy2000/math/commit/4d3b0f90f4cd3c0ca22942a5ddd9b910ffdf61a4): the actual ordered components, not integer multiplication alone, decide support equality.
- The peer [constant-size smooth sector cost](https://github.com/eliottcassidy2000/each-problem/commit/9f4941183cf6ded8a4fcb06841a1cde240ebd93a) optimizes within a physical bank; our maximum support uses all tournaments but only the 3–5 prime sector. The peer [raw cofactor21 boundary](https://github.com/eliottcassidy2000/each-problem/commit/b3c70b267e1f2e90de73cef8ed78e829ca13998c) is consistent with the actual-count exclusion and distinguishes normalization from raw H.
