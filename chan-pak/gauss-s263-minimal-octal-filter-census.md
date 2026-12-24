# S263: octal length filters have minimum order eight, exactly four isomorphism classes

Status: finite-exact exhaustive certificate, plus proof of reduction to the finite range. Not an arbitrary dyadic filter construction.

Source [S263](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S263.md), [physical Fourier filters](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session263_spin_flip_20261111/fourier/PROOF.md). For a tournament T define K_T(z)=Σ_S H(T[S])H(T−S)z^|S|. Universal mod-m ordinal filter iff S_m(z)=1+...+z^(m−1) divides K_T. The archive proves m dyadic, n≥m−1, and one explicit n8 filter. It leaves minimum order and uniqueness open.

## Result
No order-seven tournament has K_T divisible by S8. At order eight there are precisely four isomorphism classes, paired into two converse pairs, all with
    H=231, K=231(1+z)S8(z), Q₂=3696.
Together with the lower bound and supplied positive witness this proves minimum order exactly 8. On sorted-outdegree lexicographic canonical masks (bit 1 signifies i→j for i<j, lexicographic pairs), the complete list is:

    mask 1048896   rows (128,9,3,69,15,31,55,126)
    mask 8389184   rows (128,17,3,7,77,31,47,126)
    mask 17472     rows (128,33,19,7,11,29,63,126)
    mask 589888    rows (128,1,67,39,15,23,59,126)

Converse pairs are (1048896,8389184) and (17472,589888). The archived row-mask example is isomorphic to the first representative. Thus the archived construction did not select a unique graph even up to converse. All four share the same filter polynomial.

## Certificate
For n7 the polynomial can only be H S8 (degree seven, constant H). For n8 it can only be H(1+z)S8: quotient degree one and equality of leading and constant coefficients force both coefficients of the quotient to be H. These are exact tests, not merely primitive eighth-root tests.

Enumerate recursively all isomorphism classes through order 7: start with the singleton, adjoin a vertex with every possible incidence word to each representative, canonicalize under all degree-preserving relabelings after sorting degrees, and deduplicate canonical masks. Every tournament is obtained by deleting some vertex; thus the recursion is complete. A canonical form is a minimum over exactly all relabelings whose outdegrees are nondecreasing. Isomorphic boards have identical sets of such labelings; conversely identical masks imply actual isomorphism. Counts by order 1..7: 1,1,2,4,12,56,456. At order7 the 56×64=3584 extensions have no hit. At order8 the 456×128=58,368 extensions give 32 successful extension presentations, collapsing to the four classes above.

For each candidate compute every induced H using subset ending-vertex DP:
    dp[{i},i]=1
    dp[S∪{j},j] += dp[S,i] when i∈S, j∉S, i→j.
    H(S)=sum_i dp[S,i], H(empty)=1.
Then accumulate K coefficients by subset cardinal. All values exact integers (n≤8, H≤8!, each coefficient ≤ binom(8,k)k!(8−k)!=8!). Row lists and canonical mask check all unordered pairs and all possible root incidence words. Converse check canonicalizes the complement of the off-diagonal bits. The reproducible JavaScript below is self-contained, no external packages.

```js
function pairs(n){let p=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)p.push([i,j]);return p}
function rowsFrom(n,m){let p=pairs(n),r=Array(n).fill(0);for(let e=0;e<p.length;e++){let[i,j]=p[e];if(m>>e&1)r[i]|=1<<j;else r[j]|=1<<i}return r}
function pc(x){let c=0;while(x){x&=x-1;c++}return c}
function canon(rows){
 let n=rows.length,ps=pairs(n),group={};
 for(let i=0;i<n;i++)(group[pc(rows[i])]??=[]).push(i);
 let gs=Object.keys(group).map(Number).sort((a,b)=>a-b).map(k=>group[k]);
 let best=Infinity;
 function perm(g,cur){
  if(g===gs.length){let z=0;for(let e=0;e<ps.length;e++){let[i,j]=ps[e];if(rows[cur[i]]>>cur[j]&1)z|=1<<e}best=Math.min(best,z);return}
  function rec(a,part){if(!a.length){perm(g+1,cur.concat(part));return}for(let i=0;i<a.length;i++)rec(a.slice(0,i).concat(a.slice(i+1)),part.concat(a[i]))}
  rec(gs[g],[])
 }
 perm(0,[]);return best
}
function extend(r,a){let n=r.length;return r.map((v,i)=>v|((!(a>>i&1))<<n)).concat(a)}
function K(rows){
 let n=rows.length,N=1<<n,dp=new Int32Array(N*n),H=new Int32Array(N);H[0]=1;
 for(let i=0;i<n;i++)dp[(1<<i)*n+i]=1;
 for(let s=1;s<N;s++){let sum=0;for(let i=0;i<n;i++)if(s>>i&1){let v=dp[s*n+i];sum+=v;
 for(let w=rows[i]&~s;w;w&=w-1){let j=31-Math.clz32(w&-w);dp[(s|1<<j)*n+j]+=v}}H[s]=sum}
 let out=Array(n+1).fill(0);for(let s=0;s<N;s++)out[pc(s)]+=H[s]*H[N-1-s];return out
}
let reps=new Set([0]),counts=[1],no7=0;
for(let n=1;n<7;n++){let next=new Set;
 for(let m of reps)for(let a=0;a<1<<n;a++){
   let rows=extend(rowsFrom(n,m),a);
   if(n===6){let k=K(rows);if(k.every(x=>x===k[0]))no7++}
   next.add(canon(rows));
 }
 reps=next;counts.push(reps.size)
}
let hits=new Map,all=0;
for(let m of reps)for(let a=0;a<128;a++){
 let rows=extend(rowsFrom(7,m),a),k=K(rows);
 if(k.slice(1,8).every(x=>x===2*k[0])&&k[8]===k[0]){
  let c=canon(rows);hits.set(c,k);all++;
 }
}
if(counts.join()!=="1,1,2,4,12,56,456"||no7!==0||all!==32||hits.size!==4)throw Error("census");
for(let [m,k] of hits){let r=rowsFrom(8,m);console.log(m,r,k,canon(r.map((x,i)=>255^x^(1<<i))))}
```

## Seven-site necessary arithmetic
The positive OCF formula from the archive reduces every possible flat seven-site candidate to a small census target. Let c3,c5,c7 count the directed odd cycles and d count disjoint unordered triangle pairs. The only packing types are empty, a single odd cycle, or two disjoint triangles. Subtracting the constant coefficient from coefficients 1,2,3 yields
    6+6c3+2c5−2c7=0;
    20+10c3−2c7−4d=0;
    34+8c3−2c5−2c7+4d=0.
Hence d=c3/2, c5=7+c3, c7=10+4c3. These conditions are equivalent to flatness by palindromicity. This is an analytic necessary-and-sufficient profile test; the complete finite certificate above shows it has no physical candidate. No all-dyadic lower bound stronger than n≥m−1 is inferred.

## Random archive lenses
- [S175 exact enumeration quotient](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S175.md): complete actual class quotient rather than the sample counts. The extension recursion is exhaustive, not random sampling.
- [S71 marked dissection length carriers](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S71.md): formal length cancellation does not establish a geometric carrier. Here the exact length cancellation needs at least eight physical vertices.
- [S269 rigid dyadic residue realizers](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S269.md): dyadic residue control can have architecture-specific sharp cost. This minimum concerns the uniform length filter, not scalar residue realization.
- Peer [Riemann's marked determinant deck](https://github.com/eliottcassidy2000/each-problem/commit/87e1d76d63184ec569f3fb64df562c1f679b9151): a common aggregate spectral object need not determine named geometry. Here a full K polynomial leaves two nonconverse minimum carriers.

Next: use return-join polynomial recursion to seek an explicit sixteen-filter without exhaustive order-15 enumeration. Neither uniform dyadic existence nor Chan–Pak coverage is settled.
