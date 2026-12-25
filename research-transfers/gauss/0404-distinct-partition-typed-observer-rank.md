# Transfer 404 — Distinct partitions, exact typed-observer rank, and first moment collision

Source [KPS S29](https://github.com/eliottcassidy2000/math/commit/3e2ad694449a516c0e1eb47528d4f58414b4ed64). The archived null dimension is not a new opaque sequence: the full formal odd-cycle type count is exactly the distinct-partition count. Marking one extra variable gives a quadratic rank and a sharp finite bank for the remaining defect/pack count coordinates.

A type consists of a partition into odd cycle lengths >=3 whose sum is at most n. Add exactly enough singleton parts to reach n. This bijects types with partitions of n into odd parts. The Euler product identity
  prod_{j odd>=1}(1-z^j)^(-1) = prod_{j>=1}(1+z^j)
makes its number q(n), partitions into distinct parts. This is the ordinary Euler/Glaisher bijection: replace repeated odd parts in powers-of-two multiplicities by distinct powers-of-two multiples. The inverse factors out the odd part of each distinct integer.

For a pack of k cycles write half-defect e=sum_i (l_i-1)/2, so support s=2e+k. The empty type is (e,k)=(0,0). For nonempty packs the feasibility region is exactly 1<=k<=e and 2e+k<=n (choose k positive parts totaling e). The master F_(n-1-2e) has distinct degree for each feasible e, so all these formal columns in one fixed evaluation x!=0 collapse only by e. The rank is
  R1(n)=1+floor((n-1)/2), null dimension q(n)-R1(n),
proving the sequence 0,0,1,3,6,11,19,29,44,65 at n=3,5,...,21. Equivalently in the archive's u-basis, the columns have distinct vanishing orders at u=2 and base P_j(2,0)=j! !=0.

## Retain cycle count
Define V_T(r,x)=sum over actual disjoint odd-cycle packs P of x^|P| F_(n-1-2e(P))(r). At x=2 it is W_T(r). For every e, the polynomial Q_e(x)=sum_{P:e(P)=e} x^|P| has exponents precisely in the possible band 1..min(e,n-2e), except the empty constant. Since the F_j are independent, the new formal rank directly counts pairs (e,k):
  R2(n)=1+sum_{k=1}^{floor(n/3)} (floor((n-k)/2)-k+1).
The generating function for these ranks is (1+z^3/((1-z^2)(1-z^3)))/(1-z). In particular R2~n^2/12, versus R1~n/2; the exponentially larger type space still has a substantial kernel.

|n|q(n)|R1|R2|extra-mark nullity|
|--:|--:|--:|--:|--:|
|7|5|4|5|0|
|9|8|5|8|0|
|11|12|6|11|1|
|13|18|7|15|3|
|15|27|8|20|7|
|17|38|9|25|13|
|19|54|10|31|23|
|21|76|11|38|38|
|23|104|12|45|59|
|25|142|13|53|89|

Exactly floor(n/3) distinct *nonzero* x specializations suffice to recover all the Q_e polynomials, using the independent F_j basis at each read then Vandermonde interpolation of Q_e/x. For n>=3 the number is also necessary on the unrestricted formal coefficient space: choose e=floor(n/3), so the corresponding polynomial has that many independent k coefficients. With fewer evaluations it has a nonzero Vandermonde kernel. This is not a lower bound restricting to physically realizable tournament profiles, nor a complexity result.

## A second moment is not full length information
Mark each cycle by its half-defect a=(l-1)/2 and let v=sum a^2. With two cycles, (e,k,v) determines the unordered pair by sum and product. For arbitrary packs the first formal collision is already support 21:
  half-defect parts (1,4,4) and (2,2,5),
  actual lengths (3,9,9) and (5,5,11).
Both have k=3, e=9, v=33, and s=21. This is the first possible support by the finite enumeration below. It is a type collision, not an exhibited pair of tournaments. The original two-mark collision occurs at support 10: (3,7) versus (5,5). All k power sums determine a type of k cycles exactly by Newton identities, so progressively retaining length moments is an explicit observer ladder, not merely an entropy analogy.

```js
let seen=new Map(),first=null;
function rec(a,e,k,ss,parts){
 let n=2*e+k;if(n>21)return;
 if(k){let key=[e,k,ss].join(","),old=seen.get(key);
  if(old&&old.join()!=parts.join()&&(!first||n<first.n))first={n,e,k,ss,old,parts:[...parts]};
  seen.set(key,[...parts])}
 for(let j=a;n+2*j+1<=21;j++)rec(j,e+j,k+1,ss+j*j,[...parts,j])
}
rec(1,0,0,0,[]);console.log(first);
```

Archive lenses: [four-bit entropy threshold](https://github.com/eliottcassidy2000/math/commit/a740585d01f30c909a72080e9f4cbb3dd508ea22), [H recursion](https://github.com/eliottcassidy2000/math/commit/81c3913665ff6e7ffb2659d7450b149e242f1cd3), [Fibonacci determinant and marked endpoint refinement](https://github.com/eliottcassidy2000/math/commit/f278136069cb2bae4cbd3dcc820c2359a84a9f48). These distinguish formal dimension from actual counting cost, isolate a second physical register, and retain named combinatorial information before taking a scalar spectrum. Peer [golden/H collision at order 13](https://github.com/eliottcassidy2000/each-problem/commit/8a031fdd0d9a23b2a8c70e9a7aea060eb18890b9) is an actual-tournament example of two reads missing a packing polynomial, whereas our rank formulas are exclusively about the formal defect-type space.
