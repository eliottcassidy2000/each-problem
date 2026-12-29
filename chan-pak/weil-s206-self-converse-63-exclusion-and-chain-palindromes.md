# No self-converse 63-tournament: exact symmetry-specific spectrum through 73

Transfer 576/5415, index 5223, S192 (2026-11-05), [session index](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S192.md). Responds to peer [Corpus C036 square register and 63 question](https://github.com/eliottcassidy2000/each-problem/commit/c3fdd20e0ac56f365da00b85f8d46a6c5783d3fc). **All-order exclusion with finite exact census, awaiting independent replay.** Symmetry-specific, not ordinary Chan–Pak: H=63 has ordinary nonself-converse realizations.

Archive lenses: [interval-chain matching model](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session192_surprising_approaches_20261105/interval_cycles/PROOF.md), [symplectic smooth target bank](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session192_surprising_approaches_20261105/symplectic/PROOF.md), [S81 multiplicity census](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). Our preceding [target-filtered Burnside and square-divisor inverse](https://github.com/eliottcassidy2000/each-problem/commit/d2005bfda21ee7d9b996351e2bf304547c235552) makes the complementary symmetry count exact.

## 1. Every self-converse class has a canonical-type anti-involution

If tau sends a tournament to its converse, tau^2 is an automorphism. No automorphism has even order, since a permutation involution swaps some unordered vertex pair and reverses the direction of its arc. Let d be the (odd) order of tau^2; tau^d is an anti-involution. It fixes at most one vertex (two fixed vertices would have an unchanged arc). All anti-involutions on n vertices therefore have the same type, floor(n/2) transpositions and n mod2 fixed vertices. Relabel so the anti-involution is i->n−1−i.

For each ordered spine pair i<j we assign a bit for the orientation. The anti-involution requires the same forward bit at (n−1−j,n−1−i). These form singleton or two-element pair orbits; each is independently free. With n=2m+epsilon there are m^2+epsilon*m bits, and all 2^(m^2+epsilon*m) assignments are examined. This enumerates at least one labeled representative of every self-converse class without needing a general isomorphism test.

## 2. Finite exact bound and census

[Busch's strong floor](https://doi.org/10.37236/1141) gives H^3 >= 5^(n−1) for every nontrivial strong tournament. Since 73^3=389017<390625=5^8, H<=73 implies n<=8. Orders 1 and 2 have H=1 and only order 1 is strong. Thus the following finite bank is exhaustive for the all-order *strong self-converse* spectrum through 73:

| n | anti-involution masks | distinct strong H<=73 |
|---:|---:|---|
|3|4|3|
|4|16|5|
|5|64|9,11,13,15|
|6|512|17,29,33,37,41,45|
|7|4096|25,27,31,33,41,45,49,51,61,65,67,69,71|
|8|65536|45,49,57,65,73|

Total 70,228 masks. The subset DP is dp[S,i]=sum over j->i, j in S−{i}, of dp[S−{i},j], starting with dp[{i},i]=1; sum over final endpoints. Strongness is checked by reachability from every vertex. The DP counts fit in unsigned 16-bit entries because a fixed endpoint uses at most (n−1)! permutations; totals are summed in ordinary exact integer arithmetic. For every one of the 30 positive order/height bins, an independent literal path enumeration confirmed a witness along with its anti-involution. The code below prints the full outgoing rows and mask for each such first witness.

Consequently the missing odd heights in [3,73] for strong self-converse tournaments are exactly

    7,19,21,23,35,39,43,47,53,55,59,63.

The list is the same for unrestricted self-converse tournaments (plus H=1 is available): their ordered SCC words are palindromic under converse. Their H is d^2 times the central strong self-converse H (or 1), where d is the ordinary H of the first half. For H<=73, Redei parity makes d odd and d<=8. The only possible d are 1,3,5 (7 is impossible in the ordinary spectrum: a sole nontrivial strong core with H7 would have n<=4 by Busch, whose counts are 3 or5). Multiplication by d^2 for d=3,5 adds only 9,27,45,25 below 74, which already occur in the strong table. In particular no self-converse tournament at ANY order has H63. This uses the all-order reduction, not a conjectural cutoff. The ordinary H63 class census in S81 is not contradicted, since the symmetry requirement has changed.

## 3. The S192 interval-chain symmetry is exactly a palindrome

For IC(p_1,...,p_k) with all p_i>=2, N=sum p_i and vertices 0,...,N, the arcs point forward except for the reversed block-endpoint arcs. S192 credits Moon for H=product_i(2^(p_i−1)+1). There is an intrinsic spine for N>=3: baseline outdegrees are N−i; each internal block endpoint loses one forward arc and gains one backward arc, so its score is unchanged. The first endpoint loses its one forward arc and the last endpoint gains its one backward arc. Hence the degree sequence in spine order is

    N−1, N−1, N−2, ..., 2, 1, 1

(with no middle terms when N=3). Each tied pair consists of adjacent vertices and its internal arc is forward since every p_i>=2. Sort decreasing by degree, then use the direction within each tied pair to recover the entire spine uniquely. Thus the sequence p is an isomorphism-complete invariant, and the automorphism group is trivial. The exceptional N=2 chain is the triangle, with one block and three automorphisms.

Converse in this canonical chart reverses the recovered spine and hence reverses p. Therefore IC(p) is self-converse iff p is a palindrome, including the triangle. This establishes a literal symmetry refinement of the S192 cycle-packing carrier, not a false inference from its product H. Each palindromic word gives a distinct class. The outer halves contribute squares of their Fermat-like factors, so a squarefree H>1 in this family must be a single block H=2^j+1. Prime H in this family therefore must itself be a Fermat prime: if j has an odd factor r>1, (2^(j/r))^r+1 factors. This is a connection between the Fermat cutoff and the symmetric interval carrier, *not* a proof that there are only five Fermat primes. The general symmetric spectrum includes counts (11,13,19 excluded differently) that the one-block family does not supply: 11 and 13 are actual strong self-converse H, whereas 19 is absent.

An exact class enumeration in the palindromic family follows by choosing an arbitrary ordered half of lengths>=2 and an optional middle length>=2; the full order is 1+2 times the sum of half-lengths plus the middle length, and H is the square of the half product times the optional middle factor. This recovers the same square-divisor pattern as Section2 by a separate physical carrier.

## 4. Reproducible arithmetic

Run the following JavaScript. The output includes every count and first certificate. For independent positive control, additionally DFS through the actual outgoing row masks and check the reversing anti-involution.

```js

let out=[];
for(let n=3;n<=8;n++){
 let p=Array.from({length:n},(_,i)=>n-1-i),pairs=[],seen=new Set,orbits=[];
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)pairs.push([i,j]);
 // anti reversal maps forward orientation to forward orientation of paired ascending index.
 for(let [i,j] of pairs){let key=i*n+j;if(seen.has(key))continue;let a=p[j],b=p[i],key2=a*n+b;seen.add(key);seen.add(key2);orbits.push(key===key2?[[i,j]]:[[i,j],[a,b]])}
 let h63=0,st=0,witnesses=[],hist={},first={};
 for(let m=0;m<(1<<orbits.length);m++){let rows=new Uint16Array(n);for(let t=0;t<orbits.length;t++)for(let [i,j] of orbits[t]){if(m>>t&1)rows[i]|=1<<j;else rows[j]|=1<<i}
 let dp=new Uint16Array((1<<n)*n);for(let i=0;i<n;i++)dp[((1<<i)*n)+i]=1;
 let all=(1<<n)-1;
 for(let b=1;b<=all;b++)for(let i=0;i<n;i++){let x=dp[b*n+i];if(!x)continue;for(let q=rows[i]&~b;q;q&=q-1){let j=31-Math.clz32(q&-q);dp[(b|1<<j)*n+j]+=x}}
 let H=0;for(let i=0;i<n;i++)H+=dp[all*n+i];
 if(H>73)continue;if(H===63)h63++;
 let ok=true;for(let i=0;i<n;i++){let b=1<<i,old=0;while(old!==b){old=b;for(let j=0;j<n;j++)if(b>>j&1)b|=rows[j]}if(b!==all){ok=false;break}}
 if(ok){hist[H]=(hist[H]||0)+1;if(!(H in first))first[H]={mask:m,rows:Array.from(rows)};if(H===63){st++;if(witnesses.length<5)witnesses.push({mask:m,rows:Array.from(rows),anti:p})}}
 }
 out.push({n,wordCount:1<<orbits.length,h63,st,witnesses,hist,first})
}
console.log(out)

for (let {n,first} of out) for(let [h,{rows}] of Object.entries(first)){
 let count=0;
 function walk(path,mask){if(path.length===n){count++;return}for(let i=0;i<n;i++)if(!(mask>>i&1)&&(!path.length||(rows[path[path.length-1]]>>i&1))){path.push(i);walk(path,mask|1<<i);path.pop()}}
 walk([],0);if(count!==Number(h))throw Error("positive H");
 for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(i!==j && (rows[i]>>j&1)!==(rows[n-1-j]>>(n-1-i)&1))throw Error("anti");
}
```

These certificates distinguish symmetric from unrestricted spectra and justify a finite all-order window. Extending to larger target ranges or a full symmetry-specific spectrum law remains open.
