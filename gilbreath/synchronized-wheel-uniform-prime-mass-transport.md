# Full prime-class mass gives a directed transport charge on a Gilbreath wheel

The [unmatched-class charge](https://github.com/eliottcassidy2000/each-problem/blob/2cccf206ab8c09472951f4c71f99ff01242fff43/gilbreath/synchronized-wheel-unmatched-prime-mass-repair-density.md) counts how many repairs a synchronized wheel needs. Using the *whole* class histogram instead gives a much larger bound on their quotient cost. **On a sufficiently long prime-class-equidistributed block synchronized modulo 15,015, the mean normalized quotient is at least 1033/64 − o(1) per gap**, or 1033/32 − o(1) per pair. This needs the same short-interval distribution hypothesis as the unmatched-class charge; it is not an unconditional numerical location cutoff.

## Exact finite formula

Write each actual gap as 2(1+Ht), with integer t≥0, on the hypothetical odd three-loss plateau. Take any odd fixed W with gcd(H,W)=1 (squarefreeness is not needed for the combinatorial argument), and rescale each prime residue x to v=x·(−2H)^(-1) mod W. The move with quotient t is now
```
v_next = v + a − t mod W,  a = −H^(-1) mod W.
```
For a finite block, collect a supply at each v+a (using each gap's start once) and a demand at v_next (each gap's end once). Let s_j and b_j be their integer multiplicities, and P_j=sum_(i=0..j)(s_i−b_i). Realize each gap as t backward unit steps from its supply to its demand on the directed W-cycle. If F_j counts crossings j→j−1 of these backward steps, conservation says
```
F_j−F_(j+1) = s_j−b_j,       F_(j+1) = F_0−P_j.
```
All F_j≥0. Summing yields the exact finite lower bound
```
sum(t) ≥ W max_j(P_j) − sum_j P_j.
```
No hypothesis about how the actual gap quotients alternate, or which unit classes occur many times, is needed. When only the two multiplicity lists are prescribed and matching is free, the bound is attained: set F_0=max P, cut at an edge with zero crossing count and decompose the resulting nonnegative path flow into supply-to-demand paths in order. This is a transport calculation on a single finite wheel, not construction of prime gaps.

## What equidistributed prime labels cost

With G gaps in a block whose actual prime labels are equidistributed over the M=φ(W) unit classes, each of the unshifted start and end histograms is G/M+o(G) on every unit class (they differ from the all-label histogram only by one endpoint). Consequently sum(t)/G≥ K_W(a)−o(1), with
```
g_j = 1_(j-a is a unit)−1_(j is a unit),
p_j = sum_(i=0..j) g_i,
K_W(a) = (W max_j p_j − sum_j p_j)/M.
```
For a synchronized wheel H≡−2 mod W, a=(W+1)/2. Symmetry pairs each unit r with W−r. Exactly M/2+1 units wrap under addition of a, since the lower endpoint (W−1)/2 of the wrapping interval is a unit. The total prefix imbalance is therefore W−M/2. At 15,015 the maximal prefix imbalance is 7, giving K=1/2+6·15015/5760=1033/64. For comparison, at the synchronized wheels 3, 15, 105, 1,155 and 15,015 the respective costs per gap are 1/2, 19/8, 39/8, 81/8 and 1033/64.

The constant is sharp for free wheel walks with asymptotically uniform occupation: one copy of every unit as source and as demand gives a minimum-cost matching, hence a permutation on the unit states. Repeat its disjoint cycles equally often and join them with a bounded number of legal wheel jumps. This sharpness is only in the finite wheel model, not among actual consecutive primes.

For exact replay:
```js
function cost(P) {
 const W=P.reduce((a,p)=>a*p,1), M=P.reduce((a,p)=>a*(p-1),1);
 const a=(W+1)/2, unit=x=>P.every(p=>x%p!==0);
 let prefix=0, peak=0, total=0;
 for(let j=0;j<W;j++){
  prefix+=Number(unit((j-a+W)%W))-Number(unit(j));
  peak=Math.max(peak,prefix); total+=prefix;
 }
 if(prefix!==0||total!==W-M/2)throw [prefix,total];
 return [W,M,peak,W*peak-total];
}
const [W,M,peak,num]=cost([3,5,7,11,13]);
if(W!==15015||M!==5760||peak!==7||64*num!==1033*M)throw [W,M,peak,num];
```
For actual consecutive primes, use the same fixed-modulus short-interval hypothesis as in the [unmatched-mass note](https://github.com/eliottcassidy2000/each-problem/blob/2cccf206ab8c09472951f4c71f99ff01242fff43/gilbreath/synchronized-wheel-unmatched-prime-mass-repair-density.md), and do not replace it by mere full visitation of every class. The formula is a stronger asymptotic price, and exact class histograms give an unconditional local charge on any supplied block. It does not rule out this failure route where the requisite prime-class counts are not known.
