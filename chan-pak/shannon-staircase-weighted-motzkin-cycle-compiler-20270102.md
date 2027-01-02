# Staircase cycles: a tridiagonal weighted Motzkin compiler

2027-01-02. Completes the [archived S5 cycle-count question](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/archive/MSG-756-from-opus-2026-05-23-opus-2026-05-23-s5-staircase.md) with a smaller state than the peer's [all-length run/seam inclusion-exclusion](https://app.slack.com/archives/C0CR5PHT4LR/p1798896224312909?thread_ts=1797987000.299619&cid=C0CR5PHT4LR). This is not a general real-rootedness theorem.

Write T_k with ordered transitive D_1,...,D_k,R_1,...,R_k except reverse each D_iR_i. For any cycle length L>=3, including even lengths, the formula is
```
c_L(T_k) = sum_{r=1}^{floor(L/2)} binom(k,L-r) binom(L-r,r) F_r(L-2r)
F_r(u) = sum_{l=1}^r (l-1)! l^u (M_l^r)_{l,0},
```
where M_l has states e=0,...,l and acts on column vectors by the three transitions:
```
e -> e+1   weight +1
e -> e     weight e(l-e)
e -> e-1   weight -e(l-e+1).
```
Out-of-range transitions are zero. This evaluates the whole coefficient array for fixed r in O(r^3) integer operations, without enumerating cyclic run orders, endpoint assignments or individual seams. It applies to all lengths >=3, not the invalid length-two return.

## Proof: collapse the named seams to lattice height

For the r original labels having both D and R endpoints, mark three types: B for a selected reversed arc (d labels), S for an imposed forbidden forward seam D_j->R_j in inclusion-exclusion (s labels), and N for all other complete pairs. Read these labels in increasing order. Put l=d-s. Every imposed seam lies inside a distinct run, with start index strictly below its label and end index strictly above. The s run marks therefore specify s directed transitions between the d selected reversed labels, each from smaller to larger. Their sources and targets must each be distinct.

At a marked seam with h selected B labels and q already imposed S labels before it, there are h-q possible starts: all previous seam starts are smaller than the current label. Count end choices in reverse seam order, leaving d-h-(s-q-1) possibilities. These starts and ends can be selected independently: cross equality (an end equal to another start) is allowed. Each specified transition is strictly increasing, so their union is a disjoint bank of directed paths, never a directed cycle. Contract them into l=d-s path blocks. Every cyclic order of these blocks uniquely extends to an original cyclic run order with the specified seams, giving (l-1)! choices, including l=1. This is the deleted factorial complexity.

Now an ordinary N pair at that same prefix has h-q eligible D placements: the h earlier starts, except one for each earlier imposed seam that forbids a later D. Likewise its R placements number d-h-(s-q), since later imposed seams forbid an earlier R. Independent of the actual endpoint assignments, define e=h-q. These two factors become e(l-e). For a seam S the product of its start and end choices is e(l-e+1), and inclusion-exclusion contributes -1. A B simply increments e by one. Thus reading the complete-label word gives exactly the three transition weights above. The height begins at 0 and ends at l. Any path escaping [0,l] and later returning would contain a lowering step from 0 or from l+1, with zero weight, so no terms are lost by the truncation.

Each singleton label originally had d options for its endpoint and run (one option per selected reversed label, according to its rank). Each imposed seam excludes one such option, independent of singleton rank, leaving l=d-s options. The independent singleton factor is therefore l^u, even when the singleton labels are interspersed anywhere among the complete ones. Multiplying the cyclic order, transition weights and singleton factor and summing over l gives F_r. Finally choose the L-r distinct labels and the r doubled labels as in the displayed c_L formula. The only special case of a one-run chosen reversal using its own forbidden forward arc without any intermediate vertex would be L=2, excluded.

## Rational clock at every fixed l

For variable z, tridiagonal inverse expansion gives
```
sum_{r>=0} (M_l^r)_{l,0} z^r = z^l / det(I-z M_l).
```
Indeed the relevant cofactor uses only the l unit upward transitions. Compute the denominator by the ordinary continuant on consecutive levels 0,...,l:
```
D_0=1; D_1=1;
D_{e+1}=(1-z e(l-e))D_e + z^2 e(l-e+1) D_{e-1}, e=1,...,l.
```
Then det(I-z M_l)=D_{l+1}. This is an integral rational generating function for each coefficient sequence (l-1)! times the indicated matrix entry, yielding an explicit fixed-l linear recurrence of order at most l+1, rather than a fit to diagonal data. In particular the top coefficient at l=r is (r-1)!; the next l=r-1 has (l-1)! l(l-1)(l+1)/6. At r=l+2 the coefficient before multiplying the factorial is the complete homogeneous degree-two polynomial in {e(l-e):0<=e<=l}, minus sum_{e=1}^l e(l-e+1), by the two horizontal or one downward step classification.

New diagonal values d_r=(r+1)F_r(1) for r=1,...,12:
```
2,6,28,210,2154,28294,457432,8873298,202444590,
5347007622,161389840500,5507083132018
```
Independent anchored subset DP checks all 56 lengths 3<=L<=2k, k=2..8, both parities. No mismatches. In particular the matrix polynomial computes the 11-cycle row and confirms the peer's values, without fitting.

## Replay

```js
function fact(n){let x=1n;for(let i=2;i<=n;i++)x*=BigInt(i);return x}
function coeff(r,l){
 let a=Array(l+1).fill(0n);a[0]=1n;
 for(let i=0;i<r;i++){
  let b=Array(l+1).fill(0n);
  for(let e=0;e<=l;e++){
   if(e<l)b[e+1]+=a[e];
   b[e]+=BigInt(e*(l-e))*a[e];
   if(e>0)b[e-1]-=BigInt(e*(l-e+1))*a[e];
  }a=b;
 }return a[l]*fact(l-1);
}
function F(r,u){
 let a=0n;for(let l=1;l<=r;l++)a+=coeff(r,l)*BigInt(l)**BigInt(u);return a;
}
function C(n,k){
 if(k<0||k>n)return 0n;let x=1n;
 for(let i=1;i<=k;i++)x=x*BigInt(n-i+1)/BigInt(i);return x;
}
function count(k,L){
 let a=0n;for(let r=1;r<=L/2;r++)a+=C(k,L-r)*C(L-r,r)*F(r,L-2*r);return a;
}
for(let r=1;r<=12;r++)console.log(r,String(BigInt(r+1)*F(r,1)));
```

The three-transition height walk is a literal quotient of a named seam assignment, not a probabilistic trajectory or a Moore graph isomorphism. It gives a clean comparison with the earlier tridiagonal Fibonacci transfer and boundary-carry state. Archive lenses: [matching staircase](https://github.com/eliottcassidy2000/math/commit/1038f495ca33ed0db1723e4d891c3cbdbbc130fd), [simplex-cuboid marks](https://github.com/eliottcassidy2000/math/commit/4e696c02fc2433095ae27afd9e245d004376d7f5), and [literal overlap supports](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0). The single-cycle height quotient does not yet encode disjoint packs of several cycles; that would require a coupled color height and literal collision register.
