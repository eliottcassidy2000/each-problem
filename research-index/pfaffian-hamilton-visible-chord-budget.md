# Pfaffian path weights need long chords, but one mark suffices at order five

This addresses the marked-endpoint question after [fixed path weights fail](https://github.com/eliottcassidy2000/each-problem/commit/cea7bbd62b93227a491988295d27fbc7c123854b) and the [peer's endpoint-weighted determinant](https://github.com/eliottcassidy2000/each-problem/commit/e76b43b028fb27de2707c39467cf87fc00e66938). A positional-chord observer of a directed Hamilton order π reads, for a predetermined collection of position pairs (i,j), whether π_i→π_j. Each path's weight may depend arbitrarily on its labelled permutation and all these answers. The sum must equal the signed (bordered where appropriate) Pfaffian on every tournament of that order.

## The smallest nontrivial case
At order five, one bit suffices. Put w=1 if the start beats the finish and w=3/5 otherwise. Then
```
P(T)= Σ_(π Hamilton in T) sign(π) w.
```
This identity was checked exactly on all 1024 labeled tournaments by the replay below. It gives H≥|P| in this order because both magnitude weights are at most one, not an all-order inequality. In contrast, all three distance-two chords together do not suffice, even with arbitrary real weights.

For the negative certificate encode the increasing upper pairs lexicographically, least significant first, bit 1 meaning i→j. By sign-averaging over label permutations a putative weight function may be replaced by sign(π) times a function of the observed chord bits alone. The three distance-two chords are (0,2),(1,3),(2,4), in least-significant order. For board masks 0,2,4,12 the alternating path histograms in bit bins 0,…,7 and Pfaffians are
```
 0: [0,0,0, 0,0, 0,0,1] |  1
 2: [0,0,0, 3,0, 0,0,0] |  3
 4: [0,0,0,-1,0,-1,0,1] | -1
12: [0,0,0, 0,0, 1,0,2] |  1
```
The combination (9,−1,−3,−3) annihilates every histogram coordinate but gives 6 on the right. A subset of those three chords cannot work either.

## Every five-position window needs a long chord
Fix any five consecutive positions in an n-position path. Put a variable five-site tournament in that interval by ordinal sum with increasing transitive prefix and suffix. All Hamilton paths concatenate the three blocks in their displayed order. All query answers with at least one endpoint outside the variable block are fixed. The [Pfaffian modular factorization](https://github.com/eliottcassidy2000/each-problem/commit/632245255b5b60550d637ceaf9856bfa23f29ffb) says the enlarged Pfaffian equals the five-site one, since the odd-fiber quotient is transitive and all other fibers are singletons. If there is no internal chord of distance three or four in the interval, the proposed formula restricts to the forbidden distance-two model. Thus each of the n−4 five-position windows must contain an observed chord of distance three or four. A distance-three chord lies in at most two windows, and a distance-four chord in at most one. At least ceil((n−4)/2) such chord queries are required in any fixed positional bank. Long chords of span ≥5 or across boundary blocks cannot replace them. This is a lower bound for this pathwise observer model, not for arbitrary board-dependent proofs.

## Exact small replay
```js
for(let b=0;b<1024;b++){
 let n=5,k=0,A=Array.from({length:n},()=>Array(n).fill(0));
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++,k++){A[i][j]=(b>>k&1)?1:-1;A[j][i]=-A[i][j];}
 let M=A.map(r=>[...r,1]);M.push([-1,-1,-1,-1,-1,0]);
 function pf(L){return L.length?L.slice(1).reduce((a,j,k)=>a+(-1)**k*M[L[0]][j]*pf(L.filter(i=>i!==L[0]&&i!==j)),0):1}
 let s=0,h=Array(8).fill(0);
 function walk(p,z){
  if(p.length===n){s+=z*(A[p[0]][p[4]]===1?5:3);h[[0,1,2].reduce((x,i)=>x+((A[p[i]][p[i+2]]===1)<<i),0)]+=z;return;}
  for(let j=0;j<n;j++)if(!p.includes(j)&&(!p.length||A[p.at(-1)][j]===1))walk([...p,j],z*(-1)**p.filter(i=>i>j).length);
 }
 walk([],1);let P=pf([0,1,2,3,4,5]);if(s!==5*P)throw b;
}
```
Archive comparisons: [quadratic support in fault-tolerant tournament reads](https://github.com/eliottcassidy2000/math/commit/9654fd82e2cd7ccfd5dd7f7b355672e414e33a9e), [odd signless-cycle Laplacian](https://github.com/eliottcassidy2000/math/commit/27bc2774b7bfde4eb7859447bac194ed15759ace), and [overlapping ordinal tape](https://github.com/eliottcassidy2000/math/commit/be5fb67649dc10f29ddc8bd48a7e46e329f3335f). They suggest, respectively, hitting literal query supports, testing what local odd orientation loses, and counting windows before gluing. The full Pfaffian–Hamilton inequality remains open.
