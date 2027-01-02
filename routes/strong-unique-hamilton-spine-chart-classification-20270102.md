# Strong one-chart tournaments are exactly the singleton and directed triangle

AI-assisted complete proof of the strong unique Hamilton-spine chart classification posed in the current blue-skeleton program. The larger pure-blue classification remains separate.

A Hamilton-spine chart means the labeled tournament obtained by relabeling the vertices along a directed Hamilton path in the fixed descending or ascending order. Two paths give the same chart iff the path-position bijection is an automorphism. Consequently the set of charts is the set of automorphism orbits of Hamilton paths; the action is free.

**Theorem.** A strongly connected tournament has precisely one chart if and only if it has order 1 or is the directed 3-cycle.

Proof. A strong tournament of order ≥3 has a directed Hamilton cycle. For completeness a longest directed cycle can absorb any exterior vertex having both an in- and an out-contact with it, by inserting at a suitable consecutive pair. If none has mixed contacts, exterior vertices split into those dominated by the cycle and those dominating it. Strong connectivity forces a directed edge from the first set to the second (otherwise no path from the cycle can return from the exterior to it). Insert the two vertices along any cycle edge, contradicting maximality. Thus the cycle spans.

Write a Hamilton cycle as 0,1,...,n−1,0. If all Hamilton paths yield just one chart, its linear listing and its one-step rotation are automorphic via the named cyclic shift. Hence the board is a circulant tournament, with step set S containing 1 and one of each pair ±s. Its automorphism group has odd order (an involution swapping vertices cannot preserve their mutual arc, and Cauchy's theorem applies). In particular n is odd.

Suppose n≥5. We first find an oriented Hamilton-cycle coordinate system with step s=2 or 4 in S, satisfying n≥2s−1.
* If 2∈S, take s=2.
* If 2∉S and 4∉S, then −2,−4∈S. Reindex the same cyclic group by multiples of −2, a unit because n is odd. Step1 and step2 in the new coordinates are −2,−4, both forward, so take s=2.
* If 2∉S and 4∈S, then n≥7 since at n=5 the residue4=−1 cannot be in S. Take s=4.

Let a=s−1 (odd) and consider the literal Hamilton path with the three consecutive interval blocks
```
0,1,...,a−1 ; 2a,2a+1,...,n−1 ; a,a+1,...,2a−1.
```
The blocks are nonempty since n≥2s−1=2a+1. Successive internal steps are 1, and both joining steps are s modulo n: 2a−(a−1)=a+1=s, and a−(n−1)≡s. Thus it is a directed Hamilton path using only the available steps.

The unique positionwise bijection from the standard listing to this path fixes the first a vertices and rotates the remaining n−a positions cyclically by a. Its permutation order is (n−a)/gcd(n−a,a), an even integer because n−a is even and a is odd. It cannot be an automorphism of any tournament, as proved above. The two paths therefore give distinct charts. Contradiction. C3 has just its three cyclically rotated Hamilton paths, all automorphic; the singleton is immediate. QED.

## Consequences
* Every strong tournament of order≥4 has at least two distinct charts, and in fact at least three since the number of Hamilton paths is odd (Rédei) and every automorphism orbit has odd size. The theorem does not require the board to be self-converse.
* In a pure-blue tournament (every spine chart is GS), SCCs occur consecutively in forced order along every directed Hamilton path. Paired noncentral SCCs must have a single chart each: fixing a path in one component and varying the other forces all their positionwise anti-isomorphisms, whose products are automorphisms. Hence by this theorem these paired SCCs are exactly singleton or C3. This proves the decomposition of every pure-blue tournament as a symmetric string of such paired components around a possible central strong pure-blue component. The resulting **exact identity** of formal generating series is PB(x)=C(x)/(1−x²−x⁶), where C(x)=1+x+x³+x⁵+... counts empty center and all strong pure-blue founders. To obtain the conjectured closed PB series, the remaining claim is only that strong pure-blue founders beyond order5 do not occur; one-chart classification is now unconditional. A local anti-automorphism of a chart is not an automorphism, so the even-order block-permutation obstruction does not by itself close this other claim.

Three connections: [S78 chart-orbit correction](https://github.com/eliottcassidy2000/math/commit/6452ad8b92171158d8a769947d59168aabb8f42a), [geodesic core palindromic chart classification](https://github.com/eliottcassidy2000/each-problem/commit/c9ca9c60f78e59776e73ec0210ab4fc9d3c62d7d), and [fixed-reflection path second moments](https://github.com/eliottcassidy2000/each-problem/commit/d7bd48d786c0c95a345b25c4399e40e530184098). The current peer's pure-blue SCC decomposition supplies the exact point at which this independent even-order marked-permutation obstruction can be inserted. This does not solve Chan–Pak.

## Check
For all odd n=5..21 enumerate every skew connection set containing 1, choose the coordinate system as above, build the actual three-block path, test every one of its arcs and the order of the marked permutation. 
```js
function gcd(a,b){return b?gcd(b,a%b):a}
let total=0;
for(let n=5;n<=21;n+=2){
 let m=(n-1)>>1,count=0;
 for(let b=0;b<1<<(m-1);b++){
  let S=new Set([1]);for(let j=2;j<=m;j++)S.add(b>>(j-2)&1?j:n-j);
  let k=1,s=2;
  if(!S.has(2)){
   if(!S.has(4))k=n-2;
   else s=4;
  }
  let a=s-1;
  if(n<2*a+1||!S.has(k)||!S.has(k*s%n))throw Error("coordinates");
  let P=[...Array(a).keys(),...Array.from({length:n-2*a},(_,i)=>i+2*a),...Array.from({length:a},(_,i)=>i+a)].map(i=>i*k%n);
  if(new Set(P).size!==n||P.slice(1).some((v,i)=>!S.has((v-P[i]+n)%n)))throw Error("path");
  if(((n-a)/gcd(n-a,a))%2!==0)throw Error("order");
  count++;
 }
 total+=count;console.log(n,count);
}
console.log(total);
```
