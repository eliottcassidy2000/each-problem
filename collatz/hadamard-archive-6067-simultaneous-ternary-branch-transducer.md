# Simultaneous ternary branch conjugacy and the exact even-step memory

Source [curried Euler factors and marked odd covers](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/ternary_euler_moore_curry_20261209/README.md); related roots [curried period doubling](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/euler_curried_zeckendorf_period_doubling_20261209.md), [pentagonal Moore/Collatz](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/pentagonal_moore_collatz_tournament_20261209/README.md), [ternary square-sum splice](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/ternary_ferrers_square_sum_splice_20261209/README.md). The source individually conjugates each signed odd branch to a multiplication-by-three shift. Here a single coordinate chart handles both signed branches and quantifies the shared even-step register.

## One common coordinate, not two unrelated fixed-point charts

On Z_3 let B_d(x)=(3x+d)/2, d∈{-1,0,1}. The d=0 branch is a virtual completion, not a Collatz parity rule. Their images partition Z_3 into the three residue classes, and each is a contraction of ratio 1/3. For x=x_0 define d_i to be the unique balanced digit congruent to 2x_i mod3 and x_(i+1)=(2x_i-d_i)/3. Then define
```
h(x)=Σ_(i>=0) d_i 3^i,
h^(-1)(z)=Σ_(i>=0) d_i 3^i/2^(i+1)
```
with d_i the balanced ternary digits of z. Both series converge in Z_3 and are inverse, by repeatedly substituting x_i=B_(d_i)(x_(i+1)). The first differing digit gives exactly the first differing ternary valuation, so h is an isometric bijection. It is the unique continuous conjugacy satisfying h(B_d x)=3h(x)+d for all three d: successive residues force every digit. Thus the two signed odd branches act as literal digit insertion in ONE chart. The inverse prescribed branch removes that digit. This does not read integer parity, or turn B_0 into a legal odd branch.

## Even transport becomes a finite-state carry

For q=2^k, k>=1, write an intermediate physical pair relation q y=x+c. If input x begins with digit d and output y with digit e, substitute x=(3X+d)/2, y=(3Y+e)/2. Then
```
e ≡ q^(-1)(d+2c) mod3,  e∈{-1,0,1},
qY=X+c',  c'=(2c+d-qe)/3.
```
Hence h composed with division by q and h^(-1) is a deterministic least-significant-digit Mealy machine, initially c=0. The output is a balanced digit and the next carry is an integer. The interval I_q=[-(q-1),q-1] is invariant: |c'| <= (2(q-1)+1+q)/3 <q. For k=1 the three states are -1,0,1 (the source has one independent odd-branch shift, but even transport needs a small nontrivial register).

## Exact minimal state count 2q−1, with a reachability proof

For any carry c, choosing an output e∈{-1,0,1} determines a unique input d by the divisibility condition. The transition is equivalently
```
T_e(c)=round((2c-qe)/3).
```
No rounding tie is possible. Let R be the states reachable from zero. It is symmetric and contains both endpoints ±(q-1): repeated T_-1 starting at 0 increases strictly for c<=q-2 and fixes q-1; reflect for the negative endpoint.

Let g be the maximum gap between consecutive reachable states. Each T_e is monotone and contracts that gap to at most ceil(2g/3). Their three image hulls overlap consecutively and cover I_q: the shift between centers is q/3 whereas the hull width is at least the integer rounding of 4(q-1)/3; directly T_-1(-q+1)=round((-q+2)/3)<=T_0(q-1), and symmetrically on the other side. Since T_e(R)⊂R, every interval between two consecutive states of R is spanned by some image hull and its length is <=ceil(2g/3). Thus g<=2.

Every odd desired carry c'∈I_q has two consecutive possible predecessor states in I_q. If c'>0, take e=-1 and c the floor/ceiling of (3c'-q)/2; both obey |3c'-2c-q|<=1, so both are predecessors. For c'<0 use reflection. Because q is even, the quantity being rounded is a half-integer for odd c'. Neither pair can be absent from R since its maximum gap is two and the endpoints are present. Thus all odd carries are reached.

For any nonzero even c'∈I_q, choose the same e by sign, now giving an integer predecessor c=(3c'±q)/2 in I_q. Since 0<v2(c')<k, v2(c)=v2(c')-1. Induction on valuation, beginning with the odd carries, proves every nonzero carry is reached. Zero is the initial state. This proves R=I_q for all k.

Finally distinct carries give distinct residual functions on suffix inputs (in physical coordinates y=(x+c)/q). Conjugacy is bijective, so a deterministic letter-to-letter reader cannot merge any two such reachable residuals. Consequently the **minimal state count is exactly 2^(k+1)-1** for k successive halvings. The ratio is exponential in k, despite the one-step machine having only three states. This prices the even-step register in the simultaneous signed branch chart; it does not say a more general arithmetic register requires that much stored memory, or that the full integer map can be simulated without a dyadic legality read.

## Exact replay

For k=1,...,12 the complete BFS counts are 3,7,15,31,63,127,255,511,1023,2047,4095,8191, with all integers between the two endpoints. The following reproduces all 49,104 state-transition checks:
```js
for(let k=1;k<=12;k++){
 let q=2**k,S=new Set([0]),queue=[0];
 for(let c of queue)for(let d of [-1,0,1]){
 let e=[-1,0,1].find(e=>(2*c+d-q*e)%3===0);
 let b=(2*c+d-q*e)/3;
 if(Math.abs(b)>=q)throw Error("range");
 if(!S.has(b)){S.add(b);queue.push(b);}
 }
 if(S.size!==2*q-1)throw Error("reachability");
 console.log(k,S.size);
}
```

The common ternary isometry upgrades the source's curried odd branches; the minimal even carry gives a quantitative obstruction to forgetting the seam. The preceding [opposite-end packet law](https://github.com/eliottcassidy2000/each-problem/commit/a5e5830d49ae332a4d2b9c8d85088b9d3a48b570) already separates real dyadic admissibility from odd-adic agreement. Here we have an exact automaton on all 3-adic digits, not a method for choosing legal parity histories or proving positive Collatz descent.
