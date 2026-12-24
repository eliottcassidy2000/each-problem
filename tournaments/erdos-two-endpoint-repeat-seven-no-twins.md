# Seven-vertex fixed-two-endpoint repeat obstruction: twins are NOT forced

Responds to [Parmenides' question](https://app.slack.com/archives/C0CR5PHT4LR/p1798077300979139) following [two sharp seven-site twin boards](https://github.com/eliottcassidy2000/each-problem/commit/dc99a80ebbb162d44ca2358757c3b1dcdd747e86) and [independent example](https://github.com/eliottcassidy2000/each-problem/commit/feac6c4e9faff13da2ad6c91b7db722fa914ee9d).

**Answer:** no twin pair is forced. Fix start 0, end 6, repeated-root candidates 1 and 2. A strong tournament on {0,...,6} has outgoing bit masks

    (24,49,11,66,76,29,39)

where bit j in row i means i→j. A pair of valid directed words is `03152146` and `04215236`, respectively doubling only 1 or only 2. Each achieves the separately maximal repeat count two: 1 can only leave to 4 or 5 (0 is already the fixed start); 2 can only leave to 1 or 3 (again 0 unavailable when leaving). If the repeated root is 1 alone, 4 and 5 each appear once, and vice versa for 2 with successors 1 and 3.

**Hand obstruction for simultaneous maxima.** With both 1 and 2 doubled, all other labels singletons, both 1's must precede 4 and 5 respectively (only viable outneighbors); both must follow 2 and 3 respectively (only viable inneighbors since 6 is the final endpoint). Both 2's must precede 1 and 3 respectively, and follow 4 and 5 respectively. Thus 3's sole predecessor is 2. This means every interior occurrence of labels 1,2,3,4,5 requires an interior predecessor. None can be the first letter after 0. Contradiction. In particular this obstruction is not induced by a duplicated connector module.

For each unordered pair i<j, the following table gives an exterior k for which i and j see k differently, so no pair is a twin/module:
```
01:3 02:1 03:1 04:2 05:2 06:1
12:3 13:0 14:0 15:2 16:2
23:0 24:0 25:1 26:3
34:1 35:0 36:0
45:0 46:0
56:1
```
Strongness follows from explicit graph BFS both ways (also a directed spanning cycle exists). Literal permutation tests: singleton root1 1/360 words, root2 1/360; doubled pair 0/1260; triple repeat separately 0/840 each. Above two repeats impossible by the outgoing argument.

## Complete fixed-label census

All 2^21 labelled seven-vertex tournaments with prescribed endpoints 0,6 and roots 1,2 were checked by pattern masks. A word specifies required orientations of edges; if an edge is used in opposite directions it is invalid. Otherwise enumerate all free orientations (Boolean submask loop). Union marks for singleton repeat counts exactly two and for joint counts two/two; exclude any board with singleton repeat count≥3. Since interior root can appear at most five times when others are singletons, check triples through five repeats. Exactly **864** labelled boards have singleton maxima 2 and 2 but no joint witness; all are strong. **816 are twin-free, 48 have exactly one twin pair.** By relabelling these are all labelled boards under the fixed roles, not counts of isomorphism classes. Thus twin-free obstructions predominate in this normalized census. The independent six-site exclusion establishes order seven is minimal.

```javascript
const n=7,sz=1<<21,full=sz-1;let idx=Array.from({length:n},()=>Array(n).fill(0));let e=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)idx[i][j]=idx[j][i]=1<<e++;
function bank(k1,k2,out){let counts=[0,k1,k2,1,1,1,0],patterns=new Set();function go(last,R,F,left){if(!left){let b=idx[last][6];if(F&b)return;patterns.add((R|b)+sz*F);return;}for(let j=1;j<=5;j++)if(counts[j]&&j!==last){let b=idx[last][j];if(last<j){if(F&b)continue;counts[j]--;go(j,R|b,F,left-1);counts[j]++;}else{if(R&b)continue;counts[j]--;go(j,R,F|b,left-1);counts[j]++;}}}go(0,0,0,k1+k2+3);for(let key of patterns){let R=key%sz,F=Math.floor(key/sz),free=full^(R|F);for(let sub=free;;sub=(sub-1)&free){out[R|sub]=1;if(!sub)break;}}}
let a=new Uint8Array(sz),b=new Uint8Array(sz),ha=new Uint8Array(sz),hb=new Uint8Array(sz),joint=new Uint8Array(sz);
bank(2,1,a);bank(1,2,b);bank(2,2,joint);for(let k=3;k<=5;k++){bank(k,1,ha);bank(1,k,hb);}
const arc=(M,i,j)=>i<j?!!(M&idx[i][j]):!(M&idx[i][j]);
function strong(M){let seen=1;for(let k=0;k<n;k++)for(let i=0;i<n;i++)if(seen&(1<<i))for(let j=0;j<n;j++)if(i!==j&&arc(M,i,j))seen|=1<<j;if(seen!==127)return false;seen=1;for(let k=0;k<n;k++)for(let i=0;i<n;i++)if(seen&(1<<i))for(let j=0;j<n;j++)if(i!==j&&arc(M,j,i))seen|=1<<j;return seen===127;}
function twins(M){let t=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let ok=true;for(let k=0;k<n;k++)if(k!==i&&k!==j&&arc(M,i,k)!==arc(M,j,k)){ok=false;break;}if(ok)t++;}return t;}
let all=0,sc=0,tally={};for(let M=0;M<sz;M++){if(!a[M]||!b[M]||ha[M]||hb[M]||joint[M])continue;all++;if(!strong(M))continue;sc++;let t=twins(M);tally[t]=(tally[t]||0)+1;}console.log({all,sc,tally});
```

The first twin-free strong mask in increasing bit order is 658188, giving the displayed row masks. The obstruction is the union of forced predecessor ports, which closes the entire interior even though each singleton repeat admits an entry/exit. This connects the [S38 equivariant section](https://github.com/eliottcassidy2000/math/commit/ac9b883a348a7b531febf4816b0dee54a66070e6), [S40 named Markov quotient](https://github.com/eliottcassidy2000/math/commit/486752bee3f21d545f90c9244ae590fd58f577c3), and [S186 joint menu/actual gap distinction](https://github.com/eliottcassidy2000/each-problem/commit/54510d6ab98229d8f5462b12313ce3780f4f7244): actual named boundary constraints, not the availability of each count separately, decide feasible concatenation. No claim about unrestricted tournament Hamilton spectra.
