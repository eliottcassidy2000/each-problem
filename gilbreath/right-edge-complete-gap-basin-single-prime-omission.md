# An exact right-edge basin test and a single-prime omission census

Let r_0,…,r_(j−1) be the right edge of the absolute-difference triangle of a j-entry anchored full gap prefix. Assume the prefix started at 2 and 3, its remaining gaps are even, and the prior apex r_(j−1) is 1. All earlier r_i are even. If a new even gap x is appended, the new apex is obtained by applying in sequence x↦|x−r_i| for i=0,…,j−1. This is the exact right-side recursion, with no parity approximation.

**Complete basin test.** Start a backward capacity B=2 and scan r_(j−2),…,r_0. The new apex is 1 for *every* even x between 0 and 2+sum_(i<j−1)r_i if and only if each encountered r_i satisfies r_i≤B, updating B←B+r_i. No x above that endpoint gives apex 1. Indeed, undoing the terminal r_(j−1)=1 on the even lattice leaves {0,2}. Undoing a fold |x−a| transforms the full even interval [0,B] into the full even interval [0,a+B] exactly when a≤B. If not, 0 is missing. Once a point y in the bounded basin is missing, y+a is missing after the next preimage and is within its new maximum. The maximum always shifts by a, attained by the plus branch. This proves both directions. Example of a genuine *synthetic* failure of completeness despite previous apex 1: gaps (1,4,6) give edge (6,2,1), and the accepted even interval is [2,10], not [0,10].

**Actual-prime data.** Number primes p_0=2,p_1=3,… . For j=0,…,19999, first keep the genuine prefix through p_j. Compare the usual next prime p_(j+1) with skipping just that prime and appending p_(j+2) as the new endpoint. The 20,000 ordinary apices are 1. The skips give exactly five apices 3, at j=0,1,2,3,7 (omitted prime 3,5,7,11,23 respectively); the other 19,995 also give 1. In a separate exact basin scan the criterion succeeds for all j=1,…,4095. The five failures occur with all remaining labels genuinely prime, unlike a synthetic wheel continuation, but the range and the position of the omitted prime are both restricted. Testing the same deletion at later depths or proving an infinite basin estimate still requires an argument. The candidate sufficient inequality on genuine inputs is that the next gap is no larger than the basin capacity; neither that inequality nor the reverse capacity test is proved for all prime prefixes.

## Main census replay
```js
function scan(){

const U=250000,N=20000,a=new Uint8Array(U+1),p=[];for(let i=2;i<=U;i++)if(!a[i]){p.push(i);if(i*i<=U)for(let j=i*i;j<=U;j+=i)a[j]=1}
const r=new Int32Array(N+1), hist=new Map(),first=[],late=[],largest=[];let changed=0,basebad=0,eqwheel=0;for(let j=0;j<N;j++){const g=p[j+1]-p[j], h=p[j+2]-p[j+1];let x=g,y=g+h;for(let k=0;k<j;k++){const old=r[k];r[k]=x;x=Math.abs(x-old);y=Math.abs(y-old)}r[j]=x;if(x!==1)basebad++;hist.set(y,(hist.get(y)??0)+1);if(y!==1){changed++;if(first.length<7)first.push([j,p[j],p[j+1],p[j+2],x,y]);if(j>=N-50)late.push([j,p[j],p[j+1],p[j+2],x,y]);if(!largest.length||y>largest.at(-1).at(-1))largest.push([j,p[j],p[j+1],p[j+2],x,y]);if(h%16===0)eqwheel++}}
return {changed,basebad,eqwheel,first,late,largest,hist:[...hist.entries()].sort((a,b)=>a[0]-b[0])};
}
console.log(scan());
```
For the basin scan, set N=4096, and before updating r at j>0 initialize B=2 and test the decreasing indices j−2 through 0, adding each accepted r_i to B.

## Atlas and archive tests

The [Pascal-wheel atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/gilbreath-pascal-wheel-symmetric-monodromy.md) separates boundary address from residue counts. This test retains the ordered integer edge and can detect a hole even when parity agrees.
- [Depth-eight quotient reset](https://github.com/eliottcassidy2000/math/blob/1871b88265ef402e547d0521a8906b88869f07b0/01-canon/theorems/THM-3209-depth-eight-complete-quotient-reset-and-negative-singleton-tangent.md): a named complete response alphabet switches off the whole tested response, much stronger than matching one test value. Here completeness is an exact backward interval condition.
- [Finite unit-distance polygon ladder](https://github.com/eliottcassidy2000/math/blob/ef1273692569589709360016eaa399de71634447/01-canon/theorems/THM-4663-polygon-ladder-of-the-finite-unit-distance-graphs-closed-walks-are-kloosterman-moments-pentagons-level-15-hexagons-level-6.md): a theta count needs a marked endpoint fiber beyond spectral walk moments. The analogous addition here is a full basin check beyond the observed apex.
- [Staircase tiling checksum](https://github.com/eliottcassidy2000/math/blob/97bc105f89d5fa7734dac88aa6884c08d8c84927/01-canon/theorems/THM-353-staircase-tiling-transport-checksum.md): moving through a cube requires its legal coordinate pairs. Here reverse folds must preserve the full legal even interval, not just its endpoints.
