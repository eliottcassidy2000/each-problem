# Seven-site perfection reversal cannot preserve the vertex-deleted Hamilton deck

Direct follow-up to e2a35156cef9d1cd823630400b7846fb579c3626. Use the complete minimal-antihole shape classification in [f23756e42a1935cf0a35dd77f68c7a35aa9ddfe2](https://github.com/eliottcassidy2000/each-problem/commit/f23756e42a1935cf0a35dd77f68c7a35aa9ddfe2) to avoid scanning all 2^21 labelled boards. Since perfection changes, one direction of the reversal begins at an imperfect board. Every such board is isomorphic to a completion of the forced seven-antihole orientation (+2,+3 on Z/7; 128 completions), or one of the sixteen completions of the orientable nine-antihole shape 012,345,016,234,015,236,045,123,456 (two sign choices and three free arcs). The 144 presentations suffice, with possible repeats; these counts are not class counts. On seven vertices perfection of the odd-cycle conflict graph is equivalent to bipartiteness of the directed-triangle disjointness graph by the same source. A two-color search thus gives an exact perfection test.

Reverse every directed triangle, check whether the new graph is perfect. Simultaneously compute H on every subset by exact path DP, reusing the same table for all seven deletion counts. Results on the fixed presentations:

| type | boards | legal flips | change to perfect | also same H | all seven named deck counts tie | same H and even unmarked deck ties |
|---|---:|---:|---:|---:|---:|---:|
|7-antihole|128|1568|1029|119|0|0|
|9-antihole|16|200|116|24|0|0|

Stronger: every single reversal changing perfection changes at least one of the three Hamilton counts obtained by deleting a vertex of the flipped triangle. Indeed the replay checks all 1145 relevant flips; none have all three tied. All presentations preserving parent H change at least three named deletion counts for a 7-antihole origin, at least two for a 9-antihole origin. Both minima attained. Even the sorted deletion-count multiset cannot tie when parent H ties. The sharp two-count example uses lexicographic unordered-pair bit convention 1486669→1486606 reversing 012. Parent H=153, deck [33,43,37,37,43,33,45]→[43,43,31,37,43,33,45]. All seven named scores agree because a cyclic triangle reversal preserves scores.

Exact reproducible JS (14 comparisons per board at most; no random search):
```js
const E=[],ix=Array.from({length:7},()=>Array(7).fill(0));
for(let i=0;i<7;i++)for(let j=i+1;j<7;j++){ix[i][j]=ix[j][i]=1<<E.length;E.push([i,j])}
const full=(1<<21)-1,T=[];for(let i=0;i<7;i++)for(let j=i+1;j<7;j++)for(let k=j+1;k<7;k++)T.push([i,j,k]);
const tbits=T.map(([i,j,k])=>[ix[i][j]|ix[j][k],ix[i][k],(1<<i)|(1<<j)|(1<<k)]);
function cycle(M,i){let [one,zero]=tbits[i];return ((M&one)===one&&!(M&zero))||((M&zero)===zero&&!(M&one))}
function perfect(M){let A=tbits.map((x,i)=>cycle(M,i)?x[2]:0).filter(Boolean),col=Array(A.length).fill(0);for(let i=0;i<A.length;i++)if(!col[i]){col[i]=1;let q=[i];for(let k=0;k<q.length;k++){let j=q[k];for(let h=0;h<A.length;h++)if(!(A[h]&A[j])){if(!col[h]){col[h]=-col[j];q.push(h)}else if(col[h]===col[j])return false}}}return true}
function hcounts(M){let out=Array(7).fill(0);for(let [i,j] of E){if(M&ix[i][j])out[i]|=1<<j;else out[j]|=1<<i}let dp=new Uint32Array(128*7);for(let i=0;i<7;i++)dp[(1<<i)*7+i]=1;for(let S=1;S<128;S++)for(let i=0;i<7;i++)if(dp[S*7+i]){let rem=out[i]&~S;while(rem){let b=rem&-rem;rem-=b;let j=31-Math.clz32(b);dp[(S|b)*7+j]+=dp[S*7+i]}}let H=S=>dp.slice(S*7,S*7+7).reduce((a,b)=>a+b,0);return [H(127),...Array.from({length:7},(_,i)=>H(127^(1<<i)))]}
let banks=[new Set(),new Set()];function extend(one,zero,bank){let free=full&~(one|zero);for(let f=free;;f=(f-1)&free){bank.add(one|f);if(!f)break}}
let one=0,zero=0;for(let i=0;i<7;i++)for(let d of [2,3]){let j=(i+d)%7,b=ix[i][j];if(i<j)one|=b;else zero|=b}extend(one,zero,banks[0]);
let shape=["012","345","016","234","015","236","045","123","456"].map(s=>T.findIndex(t=>t.join("")===s));function rec(s,one,zero){if(s===shape.length){extend(one,zero,banks[1]);return}let t=tbits[shape[s]];for(let [x,y] of [[t[0],t[1]],[t[1],t[0]]])if(!(one&y)&&!(zero&x))rec(s+1,one|x,zero|y)}rec(0,0,0);
let results=[];for(let [idx,bank] of banks.entries()){let flips=0,perf=0,tie=0,deck=0,unmarked=0,triMiss=0,triMissEven=0,best=8,hist={},tieHist={};let ex;
 for(let M of bank){if(perfect(M))throw Error("shape");let h=hcounts(M);
  for(let i=0;i<T.length;i++)if(cycle(M,i)){
   flips++;let N=M^(tbits[i][0]|tbits[i][1]);if(!perfect(N))continue;perf++;let j=hcounts(N),dist=h.slice(1).filter((x,l)=>x!==j[l+1]).length;hist[dist]=(hist[dist]||0)+1;
   let triDiff=T[i].filter(v=>h[v+1]!==j[v+1]).length;
   if(!dist)deck++;if(!triDiff)triMissEven++;
   if(h[0]===j[0]){tie++;if(!triDiff)triMiss++;if(h.slice(1).sort((a,b)=>a-b).join()===j.slice(1).sort((a,b)=>a-b).join())unmarked++;
    tieHist[dist]=(tieHist[dist]||0)+1;if(dist<best){best=dist;ex={M,N,tri:T[i],h,j,dist}}}
  }
 }results.push({idx,boards:bank.size,flips,perf,tie,deck,unmarked,triMiss,triMissEven,best,hist,tieHist,ex})}
console.log(JSON.stringify(results));
```

The result does not prove that the full deletion deck always determines perfection under arbitrary changes, larger orders, or unrelated tournament pairs. It is a sharp seven-site single-reversal statement using physical triangle-deletion cards rather than global count alone.
