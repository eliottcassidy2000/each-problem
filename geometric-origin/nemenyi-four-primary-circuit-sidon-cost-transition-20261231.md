# Four-primary binary banks: exact circuit types and a Sidon cost transition

2026-12-31. Continues the [pair graph coloring](https://github.com/eliottcassidy2000/each-problem/commit/026278fb0cdc52c781055b9353000399a5c61bd2), [ternary partition-free capacity](https://github.com/eliottcassidy2000/each-problem/commit/6e15fcadee1de5a39cef2bd251959da9f5dfaa2d), and [marked central incidence recovery](https://github.com/eliottcassidy2000/each-problem/commit/d98d766be4610369a7f6acba8c2207ca9a04927d). These are resource statements for a chosen bank of actual geometric words, not the realization of those words.

## Four rational circuit types and the exceptional prime 3

Four nonzero binary columns with all three-column sublists independent can have rational rank 3 only through one of the following primitive dependences, up to permutation and sign:
1. A+B+C=D (three disjoint supports partition the fourth);
2. A+B=C+D (rectangle);
3. A+B+C=2D (each coordinate of D is covered twice among A,B,C);
4. 2A+B=C+D (A=C∩D, B=C△D).

Proof. A rank-three submatrix of three rows has primitive relation coefficients given by cofactors, of absolute value ≤2 (a 3×3 0/1 determinant is bounded by 2 via an augmented 4×4 ±1 Hadamard determinant). All four are nonzero by the assumed three-column independence. Examine all allowable occupancy patterns on the four sites under a primitive coefficient relation. For a one-versus-three relation, singleton coefficient 1 forces three ones on the other side, whereas singleton coefficient 2 allows the other coefficients (1,1,1), giving case 3. If the other coefficients include 2 alongside two ones, those two ones occur only together and their columns coincide; other mixed possibilities make a column zero, and an all-two relation is not primitive. For a two-versus-two relation, weights (1,1) versus (1,1) give case 2; weights (2,1) versus (1,1) give case 4. Equal mixed weights (2,1) on both sides have only paired rows and their union, rank at most 2. The remaining possibilities using (2,2) either force identical columns or a zero column. The executable finite proof below independently checks every possible primitive coefficient tuple.

For p≥5 the rational rank of any four binary columns equals its rank over F_p, because 4×4 0/1 determinants have absolute value ≤3 (augment to a 5×5 ±1 determinant and apply Hadamard). At p=3 a genuinely new rank-three circuit on four rationally independent columns must have all four coefficients nonzero modulo 3, hence signs only. There are precisely two patterns up to column permutation and simultaneous sign (assuming the full list has rank four over Q):
- all signs the same: all four triple-occupancy rows must occur, with zero rows allowed;
- three plus and one minus: all three star-pair rows joining the minus site to one plus site, and the complementary triple of plus sites, must occur.
For two plus and two minus, modular cancellation is real cancellation, so it is not a new type. The all-sign and 3+1 patterns each have determinant magnitude 3. This is the four-site form of the 3-primary exception; the four genuine rational circuits above are separate from these extra modular patterns.

## Full read fixes the prime exception and leaves a Sidon family

Suppose a supplied geometric word reads all named sites, so the bank has a first row of ones. The remaining k−1 bits form a family F of M distinct vertices of the binary cube. For four columns, rational dependence must have coefficient sum zero. Three distinct cube vertices cannot be collinear (a third point on a line between binary vertices cannot also be binary); hence the circuit classification leaves only A+B=C+D on four distinct sites. Rank four over Q is equivalent to rank four over every odd prime: any independent row basis can include the all-one row, and subtracting the first column from the other three gives a 3×3 array with each row either 0/1 or 0/−1. Changing row signs gives determinant magnitude ≤2. Thus any such witness is nonzero modulo all odd primes.

Consequently, for a complete four-primary support profile (one distinct odd prime on each four-site set), the minimum anchored binary bank is exactly the minimum cube dimension k−1 supporting M distinct binary vectors with all sums of distinct unordered pairs different. This is an integer Sidon condition. It is equivalent to all ordered differences of distinct vectors being different: a difference collision using four distinct vectors is a pair-sum collision, and one with only three distinct vertices would create a three-term arithmetic progression of binary vertices, impossible. Prime labels are independent; there is no inference from a single scalar rank.

## Exponential capacity bounds (not asserted sharp)

Let X,Y be a uniformly random ordered pair of different code words in F. Injectivity of X−Y gives entropy log2(M(M−1)). Each coordinate with n0 zeros and n1 ones has probabilities q/2,1−q,q/2 for the outcomes −1,0,1, where q=2n0n1/[M(M−1)]≤M/[2(M−1)]. Its entropy is h₂(q)+q≤3/2+1/[2(M−1)]. Subadditivity yields
log2(M(M−1)) ≤ (k−1)(3/2+1/[2(M−1)]).
Hence the needed bank width k≥(4/3−o(1))log2 M. In contrast to the ternary almost-full binary cube, quaternary primary supports therefore force a genuine asymptotic logarithmic multiplier.

For every r≥1 there is an explicit all-prime bank of width 2r+1 containing 2^r columns. Represent each x∈F_(2^r) by its r bits and use the column (1,x,x³). Any ≤4 distinct columns are independent over F₂: an odd sum cannot vanish in the first coordinate, a pair sum cannot vanish since x differs, and a four-sum would give x+y=u+v=s≠0 and x³+y³=u³+v³. In characteristic 2 their equality is s³+sxy=s³+suv, so the unordered pairs coincide (sum and product). A row basis of this rank-four matrix can include the prefix; as above its determinant has magnitude at most 2, and since odd it is ±1. Analogous pair and triple minors are also unit. This bank thus works for ALL primes, not just the odd support labels. In particular k≤2ceil(log2 M)+1 (subfamilies allowed). The bounds establish a 4/3-to-2 range for the logarithmic multiplier, not the exact asymptotic capacity.

## Small anchored capacities: exhaustive

k=2,3,4,5,6 have capacities 2,3,5,7,12 respectively. The search may fix the zero tail vector by complementing coordinates, which is an affine invertible map preserving pair-sum equalities; then enumerate all subsets in increasing order and prune if remaining sites cannot beat the incumbent. Pair sums are encoded in base 3, exactly. For width 6 the 12 tails are [0,1,6,10,13,15,19,20,23,25,26,28] (five-bit strings). This search is for every odd prime, not the stronger all-prime condition of the explicit field construction.

```js
function rank(A,p=0n){
 let a=A.map(r=>r.map(BigInt));let k=0;const mod=x=>p?(x%p+p)%p:x;
 for(let j=0;j<4&&k<a.length;j++){
  let i=k;while(i<a.length&&mod(a[i][j])===0n)i++;if(i===a.length)continue;
  [a[k],a[i]]=[a[i],a[k]];let d=a[k][j];
  for(i=k+1;i<a.length;i++){let e=a[i][j];for(let h=j;h<4;h++)a[i][h]=mod(d*a[i][h]-e*a[k][h])}
  k++
 }return k
}
let rows=Array.from({length:15},(_,i)=>Array.from({length:4},(_,j)=>(i+1)>>j&1)),shapes=new Set,N=0;
for(let a of [-2,-1,1,2])for(let b of [-2,-1,1,2])for(let c of [-2,-1,1,2])for(let d of [-2,-1,1,2]){
 let v=[a,b,c,d];if(v.every(x=>Math.abs(x)===2))continue;
 let R=rows.filter(r=>r.reduce((s,x,i)=>s+x*v[i],0)===0);
 if(rank(R)===3){let c=v.slice().sort((a,b)=>a-b).join(","),d=v.map(x=>-x).sort((a,b)=>a-b).join(",");shapes.add(c<d?c:d)}N++;
}
console.log(N,[...shapes]); // 240 tuples, four types
for(let n=0;n<=4;n++){
 let v=Array.from({length:4},(_,i)=>i<n?1:-1),R=rows.filter(r=>r.reduce((s,x,i)=>s+x*v[i],0)%3===0);
 console.log(n,R.length,rank(R),rank(R,3n));
}
for(let d=1;d<=5;d++){
 let N=1<<d,sums=Array.from({length:N},(_,i)=>Array.from({length:N},(_,j)=>{let s=0;for(let k=0;k<d;k++)s+=((i>>k&1)+(j>>k&1))*3**k;return s}));
 let best=1,nodes=0,example=[0],used=new Set,arr=[0];
 function go(pos){nodes++;if(arr.length>best){best=arr.length;example=arr.slice()}
  if(arr.length+N-pos<=best)return;
  for(let x=pos;x<N;x++){if(arr.length+N-x<=best)break;let z=arr.map(y=>sums[x][y]);if(z.some(c=>used.has(c)))continue;
  z.forEach(c=>used.add(c));arr.push(x);go(x+1);arr.pop();z.forEach(c=>used.delete(c));}
 }go(1);console.log(d+1,best,nodes,example);
}
```

Completed census: [[2,2,2],[3,3,3],[4,5,22],[5,7,1028],[6,12,280401]] (width,capacity,visited nodes). Archived links: [two-and-three Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95), [order-two versus order-three edge orbits](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418), [mixed-sign fourth-degree Walsh mass](https://github.com/eliottcassidy2000/math/commit/53a2ae41afdbd705d6232117ec14f28be9f3e179) preserve signed four-way data instead of pairwise marginals. The newly forced Sidon cost is a structural coding transition and not a deduction of geometric origin from finite residue ranks.
