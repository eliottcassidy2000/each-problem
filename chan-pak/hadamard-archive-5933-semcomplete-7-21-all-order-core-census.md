# Complete double-permission spectrum at 7 and 21: all orders and exact converse classes

Source [S5933 tournament matrix count-necklaces](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/tournament_matrix_count_necklaces_20261208/README.md), including its one-blank/one-double examples and sharp exclusion in the ordinary tournament domain. The linked [ordinary strong-order lower bound](https://www.combinatorics.org/ojs/index.php/eljc/article/view/v13i1n3) and [archived independent 7/21 audit](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/exclusion_7_21_20261103/PROOF.md) give H>=25 on strong tournaments of order>=7. Our earlier [S5924 finite grade frontier](https://github.com/eliottcassidy2000/each-problem/commit/1aaa9854699e184fedbd261b27c9c3365772e375) separates factor count from named strong pieces; [S5932 minimum defect multiplicities](https://github.com/eliottcassidy2000/each-problem/commit/c93572885232fa8592105f0cf63dbd7dfc1c43ca) retains converse information. Peer [Cauchy S89 random reciprocal/missing matrices](https://github.com/eliottcassidy2000/each-problem/commit/30ea6436290a390225a38639df7381da316cc08d) studies the same relaxation under a different measure, and [Littlewood S202 one-sector finite representative](https://github.com/eliottcassidy2000/each-problem/commit/a9682ab55d69b5a73f88737dd4e44b90ba6095af) demonstrates the importance of a genuine finite height reduction.

Here we allow **any number of doubled unordered pairs**, but no blank pairs: a semicomplete loopless digraph. A doubled pair permits both directions. This is distinct from the source's blank relaxation. We classify all semicomplete digraphs with exactly 7 or 21 Hamiltonian paths up to isomorphism, including arbitrary singleton padding, number of doubled pairs and converse. It is not an assertion that the ordinary tournament gap has been repaired without changing the domain.

## 1. Uniform order cutoff for any number of doubles

Lemma: every strongly connected semicomplete digraph of order n>=3 has a spanning directed cycle of length n and hence a spanning strongly connected tournament completion. Proof: choose a longest directed cycle C (two-cycles permitted in this preliminary choice). If an outside vertex v has both an edge into C and an edge from C, it can be inserted on a consecutive pair of C: traverse from a predecessor that points into v until its next vertex allows the outgoing edge from v. More explicitly, if there is no such adjacent pair, every in-neighbor along C forces its successor to be an in-neighbor and not an out-neighbor, so all are in-neighbors and none an out-neighbor. Contradiction. Thus every outside vertex strictly dominates the whole cycle or is strictly dominated by it. Strong connectivity forces both classes to exist and an arc from the dominated class to the dominating class (follow a path from the former back to C). Insert the two vertices of such an edge on any consecutive pair of C, contradicting maximality. Therefore C spans; for n>=3 its directed edges do not demand both orientations of any pair. Retaining those edges when selecting the ordinary completion gives a strong tournament.

Consequently a strong semicomplete digraph with H<=21 has n<=6, apart from n=2 which necessarily has H=2; and if H=7 then n<=4 by the inherited strong bound H>=9 for order>=5. Directed Hamiltonian path counts only increase on adding permitted arcs, so the completion's count is a valid lower bound.

The SCCs of any semicomplete digraph form a linear dominance word, and the total path count is the product of their path counts. Every doubled pair lies within one SCC. Thus for H=7 all SCCs but one are singletons, and the exceptional strong core has count 7. For H=21 the nontrivial SCC word is either one strong core of count 21 or a count-three core and count-seven core in either order. No even-count component can occur. The only strong semicomplete count-three core is the ordinary directed triangle: n>=4 has strong completion H>=5, and at n3 adding any reverse edge to the cyclic triangle genuinely adds another path (rotate a three-letter word to contain that edge). The following finite core classification therefore covers all orders.

## 2. Complete strong core census

Entries are (ordinary isomorphism classes, self-converse classes), with the second component calculated by actual converse canonicalization.

| H | Strong order | Number of doubled pairs | Classes (ordinary, self-converse) |
|---|---:|---:|---:|
| 7 | 4 | 2 | (3,1) |
| 21 | 5 | 2 | (6,2) |
| 21 | 5 | 3 | (10,0) |
| 21 | 6 | 1 | (2,0) |
| 21 | 6 | 2 | (8,0) |
| 21 | 6 | 3 | (6,0) |

Every other entry is zero, including all b>=4. These are not counts of normalized Hamilton frames or arbitrary presentations: each row is canonically quotiented by all vertex permutations.

Enumeration method avoids the 3^15 brute-force cube at order six. Begin with every normalized Hamilton-frame strong tournament having H<=21. For each, add one opposite arc to an unset pair, and recurse over further doubled pairs. Deduplicate literal labeled masks before recursion. Stop as soon as H>21, which is permanent under increasing arc permissions. By the spanning-cycle lemma each strong semicomplete D with H<=21 contains an ordinary strong completion; choose its Hamilton frame to normalize it. Every partial set of its final doubled additions remains strong, and H at every partial addition is <=H(D). Hence the DFS sees all cores at least once. Compute each target's canonical form by all n! permutations, and do the same for its transpose to count self-converse.

The run evaluates 8, 176, 6737, 15175 distinct normalized masks in orders 3,4,5,6 respectively (22,096 total); 8,175,2616,1548 remain below the cutoff (4347). The entire output is independently reproducible below, including explicit representatives if desired by printing each canonical map's stored masks.

## 3. Exact all-order class functions, without any further enumeration

Erase singleton SCCs but retain the order of the nontrivial components. H=7 gives exactly three ordered core types (two merged under converse). H=21 gives 32 strong core types plus 6 ordered joins of a count-three triangle and a count-seven core. In total 38 core types, of which two are self-converse, hence exactly **20 merged** reduced core types. By doubled pairs b, the H=21 reduced core counts (ordinary, self-converse, merged) are:
```
b=1: (2,0,1)
b=2: (20,2,11)
b=3: (16,0,8).
```
The doubled pairs cannot lie in singleton padding and cannot migrate between SCCs. This is why H=7 necessarily has exactly two doubled pairs in the entire semicomplete digraph, and H=21 has exactly one, two or three, no matter how much padding.

Let positive-part expressions be zero when the indicated core order exceeds n; binomial terms also zero for n<7. The ordinary unlabelled class counts at exact order n are
```
a_7(n)  = 3(n−3) [n>=4],
a_21(n) = 16(n−4)[n>=5]+16(n−5)[n>=6]+6 C(n−5,2)[n>=7].
```
A fixed one-core type of order k has n−k+1 ways to distribute singleton padding before and after. A two-core word of total order seven has three singleton gaps, giving C(n−5,2) distributions. Strong components are canonically ordered, so no interleaving or extra division by symmetry occurs. For fixed-converse classes singleton gaps must mirror and the core word must coincide with its reversed converse. Thus
```
s_7(n)  = 1[n>=4 and n even],
s_21(n) = 2[n>=5 and n odd].
```
The two different-sized strong factors in the mixed join cannot form a self-converse word. Consequently merged class counts are (a_H+s_H)/2. This identifies exactly how the new 20-core packet sits inside an infinite padding tower, not a claimed identity with the 20 nodes of an unrelated tournament metagraph.

## Replay

```js
function H(A,cap=22){let n=A.length,N=1<<n,dp=new Uint16Array(N*n);for(let i=0;i<n;i++)dp[(1<<i)*n+i]=1;for(let s=1;s<N;s++)for(let i=0;i<n;i++){let t=dp[s*n+i];if(t)for(let x=A[i]&~s;x;x&=x-1){let j=31-Math.clz32(x&-x),k=(s|1<<j)*n+j;dp[k]=Math.min(cap,dp[k]+t)}}let h=0;for(let i=0;i<n;i++)h+=dp[(N-1)*n+i];return Math.min(h,cap)}
function strong(A){let n=A.length,full=(1<<n)-1;for(let i=0;i<n;i++){let s=1<<i;for(;;){let t=s;for(let j=0;j<n;j++)if(s>>j&1)t|=A[j];if(t===s)break;s=t}if(s!==full)return false}return true}
function* perms(a,i=0){if(i===a.length){yield a.slice();return}for(let j=i;j<a.length;j++){[a[i],a[j]]=[a[j],a[i]];yield* perms(a,i+1);[a[i],a[j]]=[a[j],a[i]]}}
function canon(A,P){let n=A.length,min=Infinity;for(let p of P){let s=0;for(let i=0;i<n;i++)for(let j=0;j<n;j++)s=2*s+(A[p[i]]>>p[j]&1);min=Math.min(min,s)}return min}
const key=A=>A.join(",");
for(let n=3;n<=6;n++){let P=[...perms(Array.from({length:n},(_,i)=>i))],M=(n-1)*(n-2)/2,seen=new Set(),hits={7:new Map(),21:new Map()},visited=0;
 function dfs(A){let k=key(A);if(seen.has(k))return;seen.add(k);let h=H(A);if(h>21)return;visited++;
 if(h===7||h===21){let b=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if((A[i]>>j&1)&&(A[j]>>i&1))b++;let x=canon(A,P),map=hits[h];if(!map.has(x))map.set(x,[b,A.slice()]);}
 for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(i!==j&&!(A[i]>>j&1)){let B=A.slice();B[i]|=1<<j;dfs(B)}
 }
 for(let s=0;s<1<<M;s++){let A=Array(n).fill(0),k=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(j===i+1||(s>>k++&1))A[i]|=1<<j;else A[j]|=1<<i;
 if(strong(A)&&H(A)<=21)dfs(A)}
 let h={};for(let v of [7,21]){let hist={};for(let [b,A] of hits[v].values()){if(!hist[b])hist[b]=[0,0];hist[b][0]++;let R=A.map((_,i)=>A.reduce((s,a,j)=>s|((a>>i&1)<<j),0));if(canon(A,P)===canon(R,P))hist[b][1]++;}h[v]=hist}
 console.log({n,seen:seen.size,visited,h})
}
```
