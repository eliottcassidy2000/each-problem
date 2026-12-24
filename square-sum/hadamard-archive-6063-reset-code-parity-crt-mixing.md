# The scale-nine reset code is CRT-complete despite zero density

Source [bounded return at every first residue](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/square_sum_nine_gluing_20261209/README.md). Other roots: [ternary Chan–Pak return port](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_ternary_return_and_square_sum_nine_block_20261209.md), [scale-49 nice pairs](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/seeded_eventual_cycle_theorem_20261019/SEEDED_INTERVAL_THEOREM.md), [next Ferrers reflection lift](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/squaresum_ferrers_three_bit_port_lift_20261209/README.md). We use only the already certified physical reset words, not new square joins.

The marked profile F admits the nine even-start reset words
```
(4,4,11),(5,7,10),(6,6,10),(7,10),(8),(9),(10),(11,5),(12).
```
At odd start complement every digit d to 16-d. Each digit acts as n->9n+d, and at each complete word the nice pair is again in F. Distinct first digits ensure a unique parse, and each depth-k digit expansion determines a distinct index, since the digit alphabet 4..12 is a translate of 0..8. The seed is 54.

## Exact signed recurrence

Let a_k count complete endpoints at depth k and b_k be even minus odd. For lengths 1,2,3 the counts of parity-preserving vs reversing words are respectively (3,1),(1,1),(2,1), because 9 is odd and the complement preserves digit parity. Therefore
```
a_k=4 a_(k-1)+2 a_(k-2)+3 a_(k-3),
b_k=2 b_(k-1)+b_(k-3).
```
Both initial values are 1, negative-index values zero. The two parity counts are (a_k±b_k)/2. Generating functions are 1/(1-4z-2z²-3z³) and 1/(1-2z-z³). The relative parity bias decays exponentially at rate beta/lambda where beta is the positive root of X³-2X²-1 and lambda is the inherited positive root of X³-4X²-2X-3. Nonnegative companion matrices are primitive (a self-loop and all states connected), so each dominant root is simple, all others smaller in modulus, and the asymptotic coefficients positive.

## All fixed coprime modulus addresses are present

Fix m>=1 coprime to 9 and label indices modulo 2m, keeping parity. From an even index the three one-digit stays 8,10,12 yield an arithmetic progression of three consecutive points in the normalized residue Z/m; from odd the stays 8,6,4 give its reflection. After k stays the reachable residue set is iteratively a translate of a unit dilation followed by addition of {0,1,2} or {0,-1,-2} in Z/m. For any nonempty proper subset S of Z/m, union with one translate by a generator grows by at least one, until all of Z/m is reached. Applying that fact twice gives |S+{0,1,2}|>=min(m,|S|+2). This does not require m prime. Thus from any starting index, every residue of the same parity is attained by stays after ceil((m-1)/2) digits and at every subsequent depth. One initial reversing digit 9 (even start) or 7 (odd start) followed by stays obtains the opposite parity. In particular every residue modulo 2m appears among certified complete endpoints at every depth k>=1+ceil((m-1)/2). The argument is constructive by tracking the reachable sets and backtracking a stay digit. It does not require enumerating all 9^k strings.

## Equidistribution, not just support

Make a finite directed multigraph whose boundary states are F-even and F-odd. For each of the nine words from either parity use a distinct directed path of its length with separate intermediate vertices; annotate each state by actual current parity, computed from its starting parity and already consumed actual digits. Each edge's n->9n+d induces a bijection from its source parity residue fiber modulo 2m to the target parity fiber (gcd(9,2m)=1). Lift the graph by these fibers. It is strongly connected: each intermediate vertex can reach a boundary; between boundaries all parity residues are reachable by the preceding stay construction and one reversing digit; prefix paths from a boundary to any intermediate vertex are bijective on the residue fiber. It is aperiodic since any given even boundary residue can return to itself in *every* sufficiently large length using only stays. The same holds for the coarse graph.

The original and lifted primitive adjacency operators have the same leading eigenvalue lambda: lift a strictly positive right Perron vector to be constant on each fiber, which works because every outgoing edge lifts bijectively, and uniqueness of the positive eigenvector then identifies its eigenvalue. Similarly lift the left vector using the incoming bijections. With appropriate normalization the stationary weights are identical across each fiber. Perron expansion therefore gives, for each fixed m and some theta_m<lambda,
```
# complete endpoints at residue r mod 2m
 = (a_k+(-1)^r b_k)/(2m) + O_m(theta_m^k)
```
uniformly in r, enlarging theta_m slightly if necessary to absorb polynomial Jordan factors. This is actual conditional equidistribution for the certified profile, with the parity bias already retained. The proof does not furnish a useful uniform spectral gap for growing m.

The total number a_k is only on the scale lambda^k, while the address interval has 9^k sites. Thus the profile has asymptotic density zero within its descendant intervals even as every fixed coprime modulus becomes fully occupied. CRT coverage is categorically weaker than universal square-sum coverage or Chan–Pak occupancy; the missing freedom is in the middle of the forced continuations, not the endpoints. The same point appears in Shannon's [recipe multiplicity law](https://github.com/eliottcassidy2000/each-problem/commit/7f86f5d103c2a9c32cf99bfe9b5ca5b23dfcabc4) versus actual occupied targets.

## Replay

Exact BigInt DP through depth 40 verifies both signed recurrences and all residues past the bound for m=2,5,7,11,16,19. Earliest depth with full support in these six cases is 2,2,3,3,3,4, respectively. These are tests of the code abstraction, not new geometric joins.
```js
const W=[[4,4,11],[5,7,10],[6,6,10],[7,10],[8],[9],[10],[11,5],[12]];
for(let m of [2,5,7,11,16,19]){
 let n=2*m,dp=Array.from({length:41},()=>Array(n).fill(0n));dp[0][54%n]=1n;
 let a=[1n],b=[1n];for(let k=1;k<=40;k++){
 a.push(4n*(a[k-1]||0n)+2n*(a[k-2]||0n)+3n*(a[k-3]||0n));
 b.push(2n*(b[k-1]||0n)+(b[k-3]||0n));}
 for(let k=0;k<40;k++)for(let x=0;x<n;x++)for(let w of W){
 if(k+w.length>40)continue;let y=x;
 for(let d of w)y=(9*y+(x%2?16-d:d))%n;dp[k+w.length][y]+=dp[k][x];}
 for(let k=0;k<=40;k++){
 let s=dp[k].reduce((u,v)=>u+v,0n),t=dp[k].reduce((u,v,i)=>u+(i%2?-v:v),0n);
 if(s!==a[k]||t!==b[k])throw Error("counts");
 if(k>=1+Math.ceil((m-1)/2)&&dp[k].some(x=>x===0n))throw Error("support");}
 console.log(m,dp.findIndex(row=>row.every(x=>x>0n)));
}
```
