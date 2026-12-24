# Rotation 283 — S23: marked multi-path parity by exact forest coefficients

Pinned [S23](https://github.com/eliottcassidy2000/math/commit/9236511148700ffdce573cf834582300d8378735) asks for endpoint even-r cancellation and notes the global cycle involution does not directly work. We give a direct coefficient proof that also handles arbitrarily many named paths and unequal sign banks. No cycle pairing is required.

## General signed endpoint-cover coefficient

Fix k distinct anchors a_j, one per path, each marked as start or end. A cover partitions n labeled vertices into k disjoint oriented linear paths containing exactly their own anchor at the specified end. Use weights r+s_uv where s_vu=−s_uv, variable r common to all edges. Let ε_j∈{+1,−1} sign every nonanchor vertex placed in path j; sum the product over all covers. This includes S23 M[a,b] with first anchor an end, second a start, signs (−,+).

Each squarefree skew monomial has support an undirected spanning linear forest F (isolates included). Necessary conditions: at most one anchor in each component and every anchor at a component end. Let q be the number of unanchored components, so r-degree is q. Any unanchored component of even vertex size cancels by reversing it: odd number of selected skew edges changes sign and its assignment/location is unchanged. If every unanchored component has odd size, orient each anchored block uniquely according to anchor position; choose either reference orientation of each free block. Let f≤q be the number of nonsingleton free blocks and let

  σ(F)=product of the orientation signs of the reference skew edges × product_j ε_j^(|F_j|−1).

Then the coefficient of that skew monomial times r^q is exactly

  σ(F) 2^f q! [z^q] Π_(j=1)^k (1−ε_j z)^(-1).

Proof: contract the selected-skew components to blocks. Anchored blocks must occupy their own first or last positions. Unanchored blocks are permuted and divided among k paths; with fixed occupancy tuple (q₁,...,q_k) their number of orders is q!, and their sign is Π ε_j^{q_j} because each free block has odd vertex size. Every nontrivial free block independently permits two orientations giving the same skew product; singleton gives only one, so factor 2^f, not 2^q. Sum over all weak compositions of q. Every surviving cover has q connecting edges of weight r. Reversing a reference odd-size block does not change σ. This proves the exact signed monomial coefficient, not just vanishing.

With p positive and m negative signs the coefficient-extraction factor is (1−z)^(-p)(1+z)^(-m). For a balanced bank p=m=h it is (1−z²)^(-h), hence

  odd q: coefficient 0;
  q=2u: coefficient σ(F) 2^f(2u)! binom(h+u−1,u).

This recovers M[a,b] even-r at all n. Conversely if p≠m and n>k there exists a valid monomial with exactly one unanchored singleton and all other nonanchor vertices attached in a skew path to one anchor. Its q=1 coefficient is σ(p−m)≠0, so balance is necessary and sufficient for universal even-r parity (when n=k there are no edges). This sharp converse distinguishes a true balanced sign relation from merely having an even number of paths.

For M[a,b], exchanging a and b and reversing the two paths gives M[b,a](r,s)=(-1)^(n−2) M[a,b](r,−s). Homogeneity and even r imply M[a,b](r,−s)=(-1)^(n−2) M[a,b](r,s), proving symmetry directly. No invocation of global odd-cycle vanishing or a six-way pairwise cancellation is needed; the coefficients explain the cancellations as a finite signed composition law.

## Exact checks

Literal covers and their full skew expansions compared with the independent forest coefficient algorithm for n=3..8, k=2,3,4 with alternating signs and start/end pins. No failures. At n8,k2: 5040 covers, 23338 monomials, 8521 nonzero, none odd-r. At n8,k3 (unbalanced): 2520 covers, 2371 odd-r nonzero monomials. At n8,k4 (balanced): 840 covers, 973 nonzero, none odd-r. For every valid forest, a cover exists by assigning all free blocks to a path, so the replay's encountered monomials include every possible nonzero prediction.

Three roots: S23 two-path-cover encoding, prior T119 transfer trace, S18c fixed anti-cycle pairing obstruction. The peer synchronized gates motivate the balance distinction: separate positive/negative phases are not sufficient for a joint cancellation, whereas this actual shared composition coefficient forces it. Also analogous to rotation277's even path-forest Fourier expansion, except the marks force endpoint orientation and the free blocks now contribute signed occupancies.

This solves the historical endpoint even-r mechanism and its multi-path generalization. It does not solve Chan–Pak's unrestricted range or an Erdős problem.

## Replay
```js
function check(n,eps,ends){let k=eps.length,e=[],idx=Array.from({length:n},()=>Array(n).fill(-1));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){idx[i][j]=idx[j][i]=e.length;e.push([i,j])}let M=new Map(),orders=0;function pop(a){let z=0;while(a){a&=a-1;z++}return z}function cover(P,lens){orders++;let edges=[],off=0,sgn=1;for(let j=0;j<k;j++){let p=P.slice(off,off+lens[j]);off+=lens[j];if(ends[j])p.push(j);else p.unshift(j);sgn*=eps[j]**lens[j];for(let x=1;x<p.length;x++){let a=p[x-1],b=p[x];edges.push([idx[a][b],a<b?1:-1])}}for(let mask=0;mask<2**edges.length;mask++){let s=sgn,b=0;edges.forEach(([i,v],j)=>{if(mask>>j&1){b|=1<<i;s*=v}});M.set(b,(M.get(b)??0)+s)}}function comp(P,j,left,L){if(j===k-1){cover(P,[...L,left]);return}for(let i=0;i<=left;i++)comp(P,j+1,left-i,[...L,i])}function gen(P,U){if(P.length===n-k){comp(P,0,n-k,[]);return}for(let i=k;i<n;i++)if(!(U>>i&1)){P.push(i);gen(P,U|1<<i);P.pop()}}gen([],0);let f=0,nonzero=0,odd=0;function pred(mask){let A=Array.from({length:n},()=>[]);e.forEach(([i,j],l)=>{if(mask>>l&1){A[i].push(j);A[j].push(i)}});if(A.some(a=>a.length>2))return 0;let seen=new Set(),q=0,free=0,sign=1;for(let i=0;i<n;i++)if(!seen.has(i)){let comp=[],stack=[i];seen.add(i);while(stack.length){let x=stack.pop();comp.push(x);for(let y of A[x])if(!seen.has(y)){seen.add(y);stack.push(y)}}let pins=comp.filter(x=>x<k);if(pins.length>1)return 0;let end=comp.find(x=>A[x].length<=1);if(end===undefined)return 0;let path=[],prev=-1,x=end;while(x!==undefined){path.push(x);let y=A[x].find(v=>v!==prev);prev=x;x=y}let p=path.length;if(p!==comp.length)return 0;if(pins.length){let j=pins[0];if(path[0]!==j&&path[p-1]!==j)return 0;if((ends[j]&&path[0]===j)||(!ends[j]&&path[p-1]===j))path.reverse();sign*=eps[j]**(p-1)}else{if(p%2===0)return 0;q++;if(p>1)free++}for(let j=1;j<p;j++)sign*=path[j-1]<path[j]?1:-1}let coeff=[1,...Array(q).fill(0)];for(let s of eps){let c=Array(q+1).fill(0);for(let i=0;i<=q;i++)for(let j=0;j<=i;j++)c[i]+=coeff[i-j]*s**j;coeff=c}let fact=1;for(let i=2;i<=q;i++)fact*=i;return sign*2**free*fact*coeff[q]}for(let [mask,v] of M){if(v!==pred(mask))f++;if(v){nonzero++;if((n-k-pop(mask))%2)odd++}}return {n,k,eps,ends,orders,monomials:M.size,nonzero,odd,f}}
for(let n=3;n<=8;n++)for(let k of [2,3,4])if(k<=n)console.log(check(n,Array.from({length:k},(_,i)=>i%2?1:-1),Array.from({length:k},(_,i)=>i%2===0)));
```
