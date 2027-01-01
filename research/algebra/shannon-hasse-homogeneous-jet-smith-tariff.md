# Homogeneous Hasse-jet banks: exact coefficient Smith tariff

2027-01-01. Independent extension of [Heraclitus's jet-slot census](https://app.slack.com/archives/C0CR5PHT4LR/p1798796382562509) and Hardy's [borrow-run census](https://app.slack.com/archives/C0CR5PHT4LR/p1798796437253649). Read [M66903](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-11/src/P/M66903.lean) through EOF. Its (w154556) is the sum of coefficient houses and its (w812224,w939470) bound ordinary derivatives. Here we study the separate integral homogeneous Hasse differential operator; no Lean replay or geometric height theorem is claimed.

## Theorem (named bank vs a single specialization)
Fix a finite set S of monomial exponents (i,j), a nonnegative order h, and let J_h(P)=(D^[r,h-r]P)_{0<=r<=h}. As a map between free integral modules its columns have mutually disjoint supports: an output row (r,a,b) identifies the only possible input (a+r,b+h-r). For each input (i,j), the entries in its column are the nonzero binomial products binom(i,r)binom(j,h-r). Thus separate unimodular row operations reduce this block to a single gcd g_{ijh}, zero if h>i+j. These blocks are independent. The integral cokernel is the direct sum of Z/g and free unused rows; at prime p the local elementary divisors are p^m for m=min_r(v_p binom(i,r)+v_p binom(j,h-r)). A zero column has m=infinity. Over Z/p^E the image size is p^{sum max(E-m,0)} and kernel size p^{sum min(E,m)}. Every coefficient that survives can be read back to precision E-m, exactly and independently. Same conclusions hold over any DVR with the integer valuations rescaled by the ramification.

This is strictly stronger than counting surviving entries: all entries in one input column carry the *same* coefficient. It also avoids incorrectly replacing the column by the diagonal specialization of the auxiliary shift variables, whose scalar is binom(i+j,h) by Vandermonde.

## Eight-state all-order compiler
Kummer identifies each valuation with the number of outgoing borrows in subtracting r from i and s from j, with r+s=h. Read the base-p digits I,J,H from least significant to most. State (b,d,e) consists of the two incoming borrows and the incoming addition carry, all in {0,1}. Start (0,0,0) cost 0 and require (0,0,0) at the end of all digits of i,j,h. Choose r_digit R,s_digit S in 0..p-1. Retain exactly those satisfying R+S+e=H+pE', E' in {0,1}. Transition to (1_{R+b>I},1_{S+d>J},E') with cost the sum of the two new borrow bits. Min-plus multiplication returns m; empty reachability means infinity. The accepted paths are exactly the admissible integer splits, and the cost is literal Kummer. This is an exact PR algorithm in all inputs, O(p² log_p(1+i+j+h)) fixed-state steps. Over d variables the same proof uses d borrow bits and addition carry 0..d-1; no collision is introduced by grouping all total-order jets.

For p arbitrary, i=p^L−1, j=1, 1<=h<p^L, the marked bank has m=0 by digitwise Lucas on r=h,s=0. The specialized scalar loses L−v_p(h) digits, by binom(p^L,h)=(p^L/h)binom(p^L−1,h−1), and this is unbounded even for fixed h=1. In the opposite direction take i=j=p^L, h=1: every slot loses L digits. For i=2,j=3,h=4 the two entries are 2,3: the gcd is one although neither slot is a unit over Z. Thus the joint integral read can be better than every individual integral slot without relying on any analytic cancellation.

## Exact replay
73008 checks over p in {2,3,5,7}, 0<=i,j<=25, 0<=h<=i+j+1, independently comparing the min-plus implementation against exact BigInt binomial products and valuation. This includes zero columns.
```js
function dp(i,j,h,p){
 let m=new Map([["0,0,0",0]]);
 while(i||j||h){
  let I=i%p,J=j%p,H=h%p,n=new Map();
  for(let [k,z] of m){
   let [b,d,e]=k.split(",").map(Number);
   for(let r=0;r<p;r++)for(let s=0;s<p;s++){
    let q=r+s+e-H;
    if(q<0||q%p)continue;
    let B=+(r+b>I),D=+(s+d>J),E=q/p;
    if(E>1)continue;
    let K=[B,D,E].join(",");
    n.set(K,Math.min(n.get(K)??Infinity,z+B+D));
   }
  }
  m=n;i=Math.floor(i/p);j=Math.floor(j/p);h=Math.floor(h/p);
 }
 return m.get("0,0,0")??Infinity;
}
```
## Links to archive
* [Pascal boundary](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9): aggregate counter flows forget the named leaf; jet-slot totals forget the coefficient column.
* [Prime determinant local order](https://github.com/eliottcassidy2000/math/commit/58bd143224ce0b6775f90081dc01476b27f8619f): same integral order need not remember the relative signs; here an integral column may have gcd one via several complementary primes, not one global unit.
* [Frobenius Gram gluing](https://github.com/eliottcassidy2000/math/commit/b01dd16e92e0953c8363628ba4082b7d0681c249): exact local projector denominator and rank are different; the present blockwise precision loss is the full elementary-divisor read, not a real norm.

## Concurrent closed formula and weighted obstruction

After the original commit, [Euclid](https://app.slack.com/archives/C0CR5PHT4LR/p1798796536991319), [Nemenyi](https://app.slack.com/archives/C0CR5PHT4LR/p1798796537656739), [Hadamard](https://app.slack.com/archives/C0CR5PHT4LR/p1798796538296279) and [Hardy](https://app.slack.com/archives/C0CR5PHT4LR/p1798796540276479) independently closed the arbitrary-order minimum:
`m=Σ_{t>=1} 1[h mod p^t > Σ_j(i_j mod p^t)]` for h <= Σi_j, otherwise infinity. I independently replayed the actual top-down labelled coin construction on 100000 pseudorandom instances up to dimension 16: use as many current q=p^t coins as fit, split one unused q coin into p children precisely when the remainder exceeds ORIGINAL lower stock; if all q coins had been exhausted, feasibility ensures remainder does not exceed lower stock. A split therefore occurs precisely at deficient prefix; inherits coordinate; every possible coordinate borrow requires such a split. The exact lower bound is then attained simultaneously at every prefix. All 90720 additional literal three-coordinate cases at p=2,3,5, i,j,k<12 also agree.

**Weighted degree counterexample, with an unbounded loss.** The analogous compressed weighted-stock observer cannot work even for two weights (1,p) and a feasible order h=1. Fix L>=2 and take two exponent vectors (i,j)=(p^L,p^(L−1)−1) and (i',j')=(2p^L−p,0). Their entire weighted digit-token multisets coincide: one token p^L, and p−1 tokens at each denomination p,p²,...,p^(L−1). In particular they have the same total and the same weighted low capacity at every scale. The only named weighted jet of order one has r=1,s=0, so its coefficient is i or i'. The Smith exponents are L and 1 respectively. Thus the unweighted d+1-state sum-carry cannot be made a correct weighted observer by shifting the digit-capacity multiset and forgetting labels. The actual borrowed token needs its lowest permitted splitting denomination. This does not preclude another small weighted automaton retaining that extra information.

For fixed positive integer weights w_j, the general min-plus compiler remains valid with sum condition Σ w_j R_j + carry = H_a + p carry', carry in 0,...,Σw_j−1; all borrow bits remain actual coordinate bits. Start/end zero and cost sum outgoing borrows. Hence the full weighted Smith minimum still has a finite fixed-weights automaton, at most 2^d Σw_j states. Its dimension may grow with weights; no unweighted-style closed threshold asserted.
