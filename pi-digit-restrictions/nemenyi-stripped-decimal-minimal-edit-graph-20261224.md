# Stripped decimal fibers: exact shortest nonzero edit graph

Second pass index 5428, [frozen source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_stripped_decimal_period_fibers/README.md). In one shift cycle of size n, the image consists of d_i=b_(i+1)−b_i for binary cyclic b. Zero has two lifts; every other admissible d has one. Define adjacency by Hamming distance two between *image words*, not source words. Minimum nonzero distance is two for n≥2 by zero total sum, and toggling a single bit attains it. This is different from the earlier erasure/period count.

**Exact neighborhood.** For a nonzero d let l_1,...,l_(2k) be the run lengths of its unique binary lift. Its degree is Σ l_i(l_i+1)/2. The all-zero image degree is n(n−1). For the normalized graph on the full image of size 2^n−1, mean degree is
```
n(2^(n+1)−n−3)/(2^n−1).
```
The distance from d to zero in this graph is exactly k (half the support size). For n=1 the image consists solely of zero, with degree zero.

Proof: if two images differ on exactly two edges, their binary lifts differ by a function taking values in {-1,0,1} with exactly two jumps. Its magnitude across the two jumps is either 1 or 2. In the first case the lift has flipped one contiguous constant segment of a binary run (the rest is unchanged), potentially choosing the other lift at zero. Every segment is counted by the l_i(l_i+1)/2 formula. The only duplicate among these outputs occurs if both entire runs may be flipped to zero, i.e. k=1. In the second case the two values of the lift difference must be −1 and +1, so the lift is complemented and the input has exactly two transitions. That supplies exactly the one additional output when k=1, canceling the duplicate. No other outputs are possible. At zero the two changed positions can be selected arbitrarily, with opposite signs, giving 2 binom(n,2). For total degree over nonzero d, count constant segments of each length j≤n−1 in binary words: at each start there are 2^(n−j+1) words constant on that segment, of which two are constant globally. Sum over n starts and j to get n(2^(n+1)−2n−2); then add the zero degree. Any neighbor changes support size by at most two, so graph distance to zero ≥k. Flipping one entire run merges the two external neighboring runs, reducing transitions by two (for k=1 it reaches zero). Induction attains k.

For a general decimal shift h over period T, the shift decomposes into g=gcd(h,T) cycles of length n=T/g. The image graph is the Cartesian product of the g one-cycle graphs, since a two-edge difference with zero total on each cycle must lie in one cycle. Degrees and distance to zero add. Thus the uniform-image mean degree is g times the displayed expression, but uniform source bits are not uniform image words.

Exact replay: all 2,035 nonzero/zero images over n=2..10 checked against all other image words.
```javascript
for(let n=2;n<=10;n++){
 let V=new Map();for(let m=0;m<2**n;m++){let b=Array.from({length:n},(_,i)=>m>>i&1),d=b.map((x,i)=>b[(i+1)%n]-x);V.set(d.join(','),d)}
 for(let d of V.values()){
  let deg=[...V.values()].filter(e=>d.filter((x,i)=>x!==e[i]).length===2).length;
  let J=d.map((x,i)=>x?i:-1).filter(i=>i>=0);
  let pred=J.length?J.reduce((s,x,j)=>{let l=(J[(j+1)%J.length]-x+n)%n;return s+l*(l+1)/2},0):n*(n-1);
  if(deg!==pred)throw Error([n,d,deg,pred]);
 }
}
```
The [cubic Kummer reconstruction](https://github.com/eliottcassidy2000/each-problem/commit/aea41024f09361874e22d8221d2197787a04a56b) similarly preserves the actual site relation; our minimal edits recover run lengths through an exact combinatorial degree, not individual shift order. Three archive lenses: [marked Burnside signed edge solver](https://github.com/eliottcassidy2000/math/commit/2ebacc737eea77198f72f6e94a7c0f35917c49d3), [cycle digit signed correction](https://github.com/eliottcassidy2000/math/commit/5993964f0820e7072f449c5a8ab862bb2970f85d), [Fibonacci boxes and K4 matching Pythagoras](https://github.com/eliottcassidy2000/math/commit/c348170fd7158ae032f137b281c82f9bdb1277ac). No pi supply or group reconstruction from an unmarked histogram follows.