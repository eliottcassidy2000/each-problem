# The two-read staircase for semantic Collatz births

**Theorem (exact reduction; Collatz remains open).** Let f(n)=1 if positive n reaches 1, and E(n)=1[f(n)=f(n+1) != f(3n+2)] (the semantic birth bank). The [terminal tariff](https://github.com/eliottcassidy2000/each-problem/commit/1281a5593ac83975bf40e5cd30f8a6b410a865fd) charges a long odd-birth chain at its final site. Here an alternative change of coordinates replaces **all** births by a thin bank on one edge of a staircase, plus at most one exceptional marked birth per primitive ray. No valuation-density assumption is required.

## 1. Exact rail chart
Write n+1=2^a 3^b q with gcd(q,6)=1 and a,b>=0. Set d=a+b, X_d=f(3^d q-1), Y_b=f(3^b q). For q=1 handle the entire ray separately (its sum of 1/(n+1) is at most 3 by two geometric series); hence q>=5 below. The actual shortcut on an odd n sends n+1 to 3(n+1)/2; iterate exactly a times and then use f(2u)=f(u). This proves
```
f(n) = X_d
f(n+1) = Y_b
f(3n+2) = X_(d+1)
E(n) = 1[X_d != X_(d+1)] 1[Y_b = X_d].
```
No independent residue or random orbit model is used. On the same diagonal d, the shifted weight of coordinate b is (2/3)^b/(2^d q). Consequently the exact harmonic bank B_q on a ray is
```
B_q = (1/q) sum_(d>=0) 2^(-d) 1[X_d != X_(d+1)]
                         sum_(0<=b<=d) (2/3)^b 1[Y_b=X_d].
```
This is a Ferrers staircase with two independent named one-dimensional reads, not a projection to its valuation histogram. The birth criterion in the [paired-or-anchored transport](https://github.com/eliottcassidy2000/each-problem/commit/7823f2b9e58852cf7b4d4dfda7449b80c9110896) and [harmonic birth ledger](https://github.com/eliottcassidy2000/each-problem/commit/c73997af9922d53bc25f338ec2bc98dd73929405) is therefore equivalent to summability of these B_q. The named previous results are used as inputs, not new Lean proofs.

## 2. Thin edge and single exceptional return
Let c=Y_0, and r=min{b>=1:Y_b != c}, with r=infinity if absent.
Define R_q to be the sum of 1/(2^d q) over all flips X_d=c, X_(d+1)=1-c. These are exactly the actual births at b=0 (3 does not divide n+1). Define H_q as follows:
* If X_0=c or no first flip from 1-c to c exists, set H_q=0.
* Otherwise let h be that first flip. Set H_q=2^(-h)(2/3)^r/q if r<=h, and zero otherwise.
A nonzero H_q is the literal birth at b=r, d=h. It occurs at most once per primitive q.

**Exact two-sided estimate:** R_q+H_q <= B_q <= 4R_q+3H_q.

Proof. For each flip away from c the inner geometric bank has minimum allowed b=0, so its weight is between its b=0 weight and three times that weight. For any return toward c no b<r is allowed, so its bank is zero for d<r and otherwise at most three times its b=r weight. Every return except a possible initial one has a unique immediately preceding departure d'<d. Since d>=d'+1 and r>=1, its bank is at most 3*(2/3)^r*2^(-d)/q <= 2^(-d')/q. Charge it to that departure (never twice). The initial return, if charged at all, contributes between H_q and 3H_q. The lower inequality holds by retaining these disjoint actual sites. Sum nonnegative quantities, including infinite sums, and compare 1/n with 1/(n+1). This proves the criterion for Collatz, assuming the previously established equivalence to the semantic birth bank:
```
Collatz iff sum_(gcd(q,6)=1,q>=5) (R_q+H_q) < infinity.
```
It is a reduction, not a claimed bound. In particular if the 3-free directed edge has summable birth mass, the only remaining obstruction is the initial reverse turn on rays with f(q-1) != f(q), and a change in the label on 3^b q before that turn. An estimate of either of the original aggregate terminal densities alone does not read these marks.

## 3. Actual depth and 7/4 record
For a site on diagonal d, the upstream potential birth coordinates are b-1,b-2,...,0. The actual upstream depth is exactly the length of the consecutive run of Y labels matching X_d immediately before b, provided X_d != X_(d+1). The first unequal label stops it. Thus the geometric tariff from the terminal formula can be computed from one ternary rail label word, including the physical depth rather than v_3(n+1) alone.

For a= d-b >=1, the first a-1 accelerated steps have unit valuation (the next state is odd), hence at that point the literal 7/4 debt is 3(a-1). The final shortcut lands even, so the last accelerated valuation need not be one. This is particularly useful for R_q, whose named seed has a=d; a nonzero exceptional H_q has a=h-r. The criterion reduces the remaining arithmetic cost to these initial-ascent records, but a tail law on syntactic valuation words is not yet a bound on their semantic marks.

## Exact finite algebra replay
All 131072 binary rail word pairs of lengths 9 and 8 satisfy the corresponding finite-bank bounds (using common denominator 2^7 3^7; q suppressed). These are synthetic label tests of the combinatorial identity, not a convergence test.
```js
let count=0;
for(let x=0;x<512;x++)for(let y=0;y<256;y++){
 let X=i=>(x>>i)&1,Y=i=>(y>>i)&1,c=Y(0),r=1;
 while(r<8&&Y(r)===c)r++;
 let last=-1,B=0,R=0,H=0;
 for(let d=0;d<8;d++){
  if(X(d)===X(d+1))continue;
  for(let b=0;b<=d;b++)if(Y(b)===X(d))B+=2**(7-d+b)*3**(7-b);
  if(X(d)===c){R+=2**(7-d)*3**7;last=d}
  else if(d>=r&&last<0)H+=2**(7-d+r)*3**(7-r);
 }
 if(R+H>B||B>4*R+3*H)throw Error("bound");
 count++;
}
console.log(count);
```

## Connections
* [Three half-gap readings](https://github.com/eliottcassidy2000/math/blob/8e96855669d42ba682e03c0b2d6a17c81a572694/research/gilbreath_three_half_gap_rail_inverse_20261215.md): retain adjacent reads before discarding unnamed common charge. Here only directed flips of X contribute, and the initial reverse turn cannot be paired away.
* [Tiling score partition function](https://github.com/eliottcassidy2000/math/commit/97c2406a11ffcc30c1850c200edb4d50178484aa): two address clocks diagonalize a triangular chart. Here d is the preserved shortcut address and b the ternary label.
* [Odd-table seam](https://github.com/eliottcassidy2000/math/commit/ae5e4e1d23ad82cf01acc97774e15fffbddb2954): separate actual endpoint from a finite-cylinder statistical law.
* [Principia pinned dataset](https://huggingface.co/datasets/principia-math/collatz-campaign/tree/3cb98a97e88251b7b290135ff993662ae8d0a11d): this is another exact reduction of first-power semantic birth charge, not the missing domination of an escaping seed by the summable induction tail.
