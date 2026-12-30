# S66–S66b: all-order odd-cycle count and disjoint-pair frontier through 16

Sources [S66](https://github.com/eliottcassidy2000/math/commit/1aaf0ab0a55a14fabcb46559d5a3176287a4e2d2), [S66b](https://github.com/eliottcassidy2000/math/commit/44c6e64cc7229ec5942862ac768bd5957e70c43a). The two archives disagree on alpha1=10, reporting alpha2=2 and alpha2=0 respectively. The latter contradicts their own H census. Count actual directed simple odd cycles, not just 3-cycle and 5-cycle supports. Write a=alpha1, b=alpha2, unordered vertex-disjoint pairs of actual directed cycles.

**All orders:** for a=0,...,16 the minimum b is
0,0,0,2,0,0,0,0,0,0,2,0,0,0,1,0,0.
Every minimum is attained. In particular a=10 forces b>=2, but b need not equal 2, contrary to an unrestricted reading of S66. Exactly three possible nontrivial strong founders achieve (10,2), of sizes 6 (one) and 7 (two). Every tournament with (10,2) consists of exactly one of those founders and singleton SCCs, so the all-size unlabeled cardinality is (n−5)_+ + 2(n−6)_+. For a=14 the minimum b is 1, attained by two strong 6-site founders, yielding 2(n−5)_+ boards. For a=3 exactly three cyclic SCCs each with a=1, or one with a=1 and one with a=2; minimum b=2 occurs only in latter, giving (n−5)(n−6) boards for n>=7.

## Completeness of finite founder cutoff
Induced extension cannot remove a cycle. Use exact unlabeled augmentation with cap a<=16, canonicalize via score-group permutations, count every odd cycle by a subset DP anchored at its least vertex. Any strong tournament order>=10 contains an induced strong ten-site tournament, via directed cycle extension (see [S65 proof](https://github.com/eliottcassidy2000/each-problem/commit/5e32f4b90224157ad5fdde64ae9cf496c6798332)). None of the 738 classes with a<=16 at order 10 is strong. Thus all nontrivial SCCs under this cap have order <=9, irrespective of total tournament size. The exact strong census:

|order|all capped classes|strong pair (a,b): multiplicity|
|--:|--:|--|
|2|1|none|
|3|2|(1,0):1|
|4|4|(2,0):1|
|5|12|(4,0):2; (5,0):1; (6,0):1; (7,0):2|
|6|53|(6,1):1; (7,0):2; (8,0):1; (9,0):2; (9,1):2; (10,2):1; (11,0):2; (11,1):2; (12,0):2; (12,1):3; (12,2):1; (13,1):2; (14,1):2; (14,2):3; (14,4):1; (16,0):2; (16,1):2; (16,2):1|
|7|115|(9,3):1; (10,2):2; (11,1):1; (12,0):1; (13,0):2; (13,2):2; (14,3):3; (15,0):1; (16,0):3; (16,2):2|
|8|199|(12,8):1; (14,6):2; (15,5):2; (16,4):1|
|9|367|(16,16):1|
|10|738|none|

For SCC sums, a adds and b becomes sum b_j + sum_{i<j} a_i a_j. Every nontrivial SCC has a>=1. The table therefore gives the full two-coordinate semiring through a=16. For at least two nontrivial SCCs the cross term alone is >=a−1, and the recurrence min_b[a]=min over last strong component (min_b[a−c]+strong_min_b[c]+c(a−c)) including single component gives the displayed list. Equality cases a=10,14 must be one strong component. All exact counts are bounded integer replay, not random sampling. No Chan–Pak global coverage is inferred. In particular the repunit coincidence at 7,21 does not imply that every larger odd value is realized; the source's arbitrary coefficient construction (T−13,3,1) violates even the minimum subsets of a triple pack for T=13, and realizability is a separate burden.

## Replay
Each row mask A[i] records outgoing arcs. This complete script (wrap in a function or replace final return by console.log) reproduces table and witnesses:
```js

function pop(x){let c=0;while(x){x&=x-1;c++}return c}
function canon(A,n){let g={};for(let i=0;i<n;i++)(g[pop(A[i])]??=[]).push(i);let order=Object.keys(g).sort((a,b)=>a-b).flatMap(k=>g[k]),best=Infinity;function rec(i){if(i==n){let t=0;for(let j=0;j<n;j++)for(let k=j+1;k<n;k++)t=t*2+((A[order[j]]>>order[k])&1);best=Math.min(best,t);return}for(let j=i;j<n&&pop(A[order[i]])==pop(A[order[j]]);j++){[order[i],order[j]]=[order[j],order[i]];rec(i+1);[order[i],order[j]]=[order[j],order[i]]}}rec(0);return best}
function count(A,n,cap=16){let N=1<<n,C=new Int32Array(N),s=0;for(let i=0;i<n;i++){let dp=new Int32Array(N*n);dp[(1<<i)*n+i]=1;for(let m=1<<i;m<N;m+=1<<i){if(!(m>>i&1))continue;for(let j=i;j<n;j++){let d=dp[m*n+j];if(!d)continue;if(j!=i&&(A[j]>>i&1)&&pop(m)>=3&&(pop(m)&1)){C[m]+=d;s+=d;if(s>cap)return null}let out=A[j]&~m&~((1<<i)-1);while(out){let bit=out&-out,k=31-Math.clz32(bit);dp[(m|bit)*n+k]+=d;out-=bit}}}}let b=0;for(let m=1;m<N;m++)if(C[m])for(let k=m+1;k<N;k++)if(!(m&k))b+=C[m]*C[k];return [s,b]}
function strong(A,n){for(let i=0;i<n;i++){let m=1<<i;while(true){let t=m;for(let j=0;j<n;j++)if(m>>j&1)t|=A[j];if(t==m)break;m=t}if(m!=(1<<n)-1)return false}return true}
let curr=[[0]], records=[];for(let n=2;n<=10;n++){let map=new Map(),st={};for(let A of curr)for(let b=0;b<(1<<(n-1));b++){let B=A.map((a,i)=>a|((b>>i&1)<<(n-1)));B.push(((1<<(n-1))-1)^b);let c=count(B,n);if(!c)continue;let k=canon(B,n);if(!map.has(k)){map.set(k,B);if(strong(B,n)){let key=c.join(",");(st[key]??=[]).push(B)}}}curr=[...map.values()];records.push({n,total:curr.length,strong:Object.fromEntries(Object.entries(st).map(([k,v])=>[k,v.length])),examples:Object.fromEntries(Object.entries(st).map(([k,v])=>[k,v[0]]))});if(n>=7&&!Object.keys(st).length)break}return records;

```

This extends the [ordered SCC insertion census](https://github.com/eliottcassidy2000/each-problem/commit/19cfdbb257ff04527b7550e28aff17448ec20de8), [S65 low-H proof](https://github.com/eliottcassidy2000/each-problem/commit/5e32f4b90224157ad5fdde64ae9cf496c6798332), and the [peer normalized two-order contrast](https://github.com/eliottcassidy2000/each-problem/commit/4017d95ba02b8ed878cb269a2e98dc4ffc9b9d39) by locating precisely when multiple components can supply the same cycle number but not the minimum pair overlap.
