# Exact adaptive cubic query complexity of compact G₂ vector orbits: 8, 10, 11

For ordered vectors in the real imaginary octonions, give the receiver the whole Gram matrix for free. Its only other oracle is a **single original-label** $\phi(v_i,v_j,v_k)=\langle v_i\times v_j,v_k\rangle$ per query. The choice may depend on previous answers. The deterministic worst-case minimum numbers of queries to identify the simultaneous compact G₂ orbit are respectively **8, 10, 11 at span ranks 5, 6, 7**, for any list length at least that rank. This is not an oracle for arbitrary linear combinations, arbitrary group matrices or mixed traces. Rank four has a different quartic obstruction.

We use [Gauss's 14-query Cayley construction and symplectic sign test](https://github.com/eliottcassidy2000/each-problem/commit/c3e4158db5756da666cd32644e60b166700cbf52), [Baez's basic triple torsor](https://math.ucr.edu/home/baez/octonions/node14.html) and the [Fano multiplication convention](https://github.com/eliottcassidy2000/each-problem/commit/9b05b2d4f76530a54831d505e37003dae2a57a48). Compare the [different Wilson orientation oracles](https://github.com/eliottcassidy2000/math/commit/75c846a89b13cedebf361b4efb5cdc7548cff840). The new steps are pivoting **after each row subtraction** and pricing misses separately from the signs of hits.

## Upper bound

Retain $r$ original basis labels $v_i$ by Gram. All dependencies are known. Orthonormalize the first two as $x,y$ with $x$ parallel to $v_1$, and set $w=x\times y$. Use $r-2$ queries on $(1,2,i)$ to recover all $w$ coordinates. Some $v_k$ has nonzero component outside the associative space $A=\langle x,y,w\rangle$. Normalize that component to $z$. Its dot products with every label are known. The Cayley frame ends in $e_5=x\times z,e_6=y\times z,e_7=w\times z$.

After subtracting the first four coordinate outer products from Gram, only $r-3$ possibly nonzero residual vectors remain in three dimensions. Pick a basis of those *residuals* by this known residual Gram. Only on their original labels $i$ query $(1,k,i)$, at most $\min(3,r-3)$ times. Indeed $v_k=a+dz$ for known $a\in A$, $d>0$, and $v_1\times a\in A$. So this reads the $e_5$ coordinates on the pivot labels. Extend to every other label by the **residual** linear dependencies. Subtract this row's outer product.

The residuals now live in two dimensions. Repivot by the new Gram. At most $\min(2,r-3)$ queries $(2,k,i)$ recover the $e_6$ row: the $x$ part of $v_2$ is already paid for and its $y$ coefficient is nonzero. Extend by the new dependencies. The last Gram has rank at most one, leaving at most a common sign along $e_7$.

If the row is nonzero, one more named query suffices. Compare all predicted triples of the two candidate coordinate arrays without querying. Were they identical, writing $W$ for the first candidate span, the reflection would force $\phi(e_7,\cdot,\cdot)$ to vanish on $W\cap e_7^\perp$ (use one vector with nonzero last coordinate). This space has dimension $r-1\ge4$, impossible in the symplectic six-space $e_7^\perp$, where crossing with $e_7$ squares to minus the identity. Read a differing basis triple. Total:
$$
 (r-2)+\min(3,r-3)+\min(2,r-3)+1.
$$

## Matching lower bounds: zeros cost something even when every sign is free

Use signed, permuted distinct imaginary octonion basis units, keeping $r$ labels and padding with zeros if needed. The Gram is fixed. For a choice of distinct nonzero three-bit indices $p_i$, a triple is a hit iff its indices XOR to zero. Let $S$ be the set of possible distinct hit supports. A hit answers $\pm1$, a miss zero.

* At fixed support and permutation, flipping vector signs adds the mod-two incidence row of each queried hit as a linear test on the sign bits. The full incidence ranks are $2,3,4$ respectively. Fewer hits always leave a choice of signs changing an unqueried cubic, hence a distinct orbit on exactly the same transcript.
* For any two different supports their **common** hit rows are independent over the binary field (checked below). Thus while at least two supports remain, any assigned signs on the distinct hits so far are possible for each surviving support. Even a new hit leaving just one support can be answered consistently by choosing a compatible signing. A compulsory hit while multiple supports survive gives no support information. Consequently no answer-sign strategy can avoid the worst-case miss budget of the support-only game.

For a family $S$ of possible supports and a budget $t$ of misses, a singleton wins. With no budget a nonsingleton loses: a splitting query always risks a miss. Otherwise try each triple splitting $S$ into hits $Y$ and misses $N$. Both $(Y,t)$ and $(N,t-1)$ must win for some split. The exact Boolean recursion below rules out budgets $5,6,6$. The adversary therefore forces at least $6,7,7$ misses on a transcript; that **same** transcript needs at least $2,3,4$ hits by the independent sign test. These sum to the upper bounds.

## Standalone finite verification (JavaScript)

The three runs have 15, 30, 30 supports. The code checks every pair of supports, every incidence rank and the failed budgets. All masks fit in 30 bits. XOR of row subsets directly computes the binary span; the recursion skips nonsplitting queries and strictly reduces support count.

~~~js
const check = (r,t)=>{
const triples=[];for(let i=0;i<r;i++)for(let j=i+1;j<r;j++)for(let k=j+1;k<r;k++)triples.push([i,j,k]);let planes=new Set(),p=[];
function perm(m){if(p.length===r){planes.add(triples.map(([i,j,k])=>+(0===(p[i]^p[j]^p[k]))).join(''));return}
for(let i=1;i<8;i++)if(!(m>>i&1)){p.push(i);perm(m|1<<i);p.pop()}}perm(0);
let A=[...planes],M=triples.map((_,j)=>A.reduce((m,s,i)=>m|(+s[j]<<i),0));let memo=new Map(),cnt=x=>x?1+cnt(x&(x-1)):0;
let rk=a=>{let V=new Set([0]);for(let j=0;j<triples.length;j++)if(a[j]==1){let q=triples[j].reduce((m,i)=>m|1<<i,0);for(let v of [...V])V.add(v^q)}return Math.log2(V.size)};
for(let a of A)for(let b of A)if(a!==b){let c=[...a].map((v,i)=>v*b[i]);if(rk(c)!==c.reduce((x,y)=>x+y,0))throw Error('dependent');} 
function solve(x,n){if(!(x&(x-1)))return true;if(n<=0)return false;let id=x*16+n;if(memo.has(id))return memo.get(id);let ok=false;for(let m of M){let y=x&m;if(y&&y!==x&&solve(x^y,n-1)&&solve(y,n)){ok=true;break}}memo.set(id,ok);return ok}
let ok=solve((1<<A.length)-1,t);return [r,A.length,Math.min(...A.map(rk)),t,ok,memo.size]};
for (const [r,t] of [[5,5],[6,6],[7,6]]) console.log(check(r,t));
// [rank, supports, minimum incidence rank, miss budget, can win, memo entries]
// [5,15,2,5,false,386]
// [6,30,3,6,false,20680]
// [7,30,4,6,false,248522]
~~~
