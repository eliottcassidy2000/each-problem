# Death-star S1 transfer: exact odd two-window blocker-cover minimum

Source: [THM-397 actual proof](https://github.com/eliottcassidy2000/math/blob/8adf9ec5bead10b5f00d4d10e04f123ee4a7395a/01-canon/theorems/THM-397-lrc-n14-collective-pinch-endpoint-blocker.md). Its displayed nonzero endpoint window must also include residue zero for the shield case. We sharpen the nonshield branch, complementing the prior [four-blocker minimum](https://github.com/eliottcassidy2000/each-problem/commit/4ef459f39e3a17e120ea7e8e435a9e10fcd3b9b3).

For threshold 1/n let D=a+b, s=D/gcd(a,b) within [2,n], with distinct positive a,b. Safe pair numerators are precisely 1<=m<D, s not dividing m. A nonshield blocker c mod D, nonzero, rejects m iff the least absolute residue of cm mod D is <= k=floor((D-1)/n).

## Unit-window decomposition
Assume 1<=k< the smallest prime divisor of D. Every nonzero forbidden residue is a unit. Hence:
* on unit numerators, only unit blockers work, and their coverage in U=(Z/D)^*/{+1,-1} is a translate of W={1,...,k} (read as antipodal classes);
* on nonunit safe numerators, only exact zero products can reject, since the gcd of m and D divides cm. Unit blockers never do so.
For each prime p|D with s != p, m=p is a safe nonunit numerator, so the blocker covering it must have additive order exactly p mod D (order1 is the excluded shield). Conversely every nonunit safe numerator m has some prime divisor p|gcd(m,D) with s!=p: if s itself is prime it cannot divide m; if s is composite this is automatic. One order-p blocker for each such prime covers all nonunit safe numerators. Therefore the exact minimum is
    tau_U(W) + omega(D) - 1[s is prime],
where tau_U(W) is the unit-group translate-covering number. This is a genuine direct sum of two mutually exclusive covering problems; the prime blockers cannot assist the unit part. The representatives can always be chosen positive and distinct from the pair via addition of multiples of D.

For k=1 the answer is phi(D)/2+omega(D)-1[s prime]. For k=2 and odd D, multiplication by 2 on U has all orbits of length L=ord_U(2), with |U|/L orbits. A unit blocker c covers precisely the antipodal pair of vertices c^(-1),2c^(-1); these form the edges of the orbit cycles. Hence
    tau_U({1,2})=(phi(D)/(2L))*ceil(L/2).
A cycle of even length L>=2 has two optimal alternating edge banks (for L=2 the two labels have the same coverage); an odd cycle L>=3 has L optimal banks, with exactly one double-covered vertex. If L=1 there is one bank. Independent orbit choices multiply. Each order-p blocker has (p-1)/2 possible antipodal residues.

## n=14 literal two-window bank
For odd D in [29,42], k=2. Only D=33,35,39 have a divisor s in [2,14]. For each, the permissible s values are prime.
|D|s|orbit lengths|unit minimum|total nonshield minimum|optimal antipodal banks|
|--:|--|--|--:|--:|--|
|33|3,11|5,5|6|7|125,25|
|35|5,7|12|6|7|6,4|
|39|3,13|12|6|7|12,2|

Proof of the orders can be replayed by multiplying by 2 modulo D and identifying signs (or computing powers until ±1); counts from the cycle rule and surviving prime class choices. For D33 two five-cycles produce 25 unit banks, then an order-11 or order-3 blocker respectively. For D35 and D39 one twelve-cycle produces two.

This extends the first-endpoint obligation to an entire multiplicative orbit of endpoints. It is not a global n=14 proof: seven blockers fit among eleven other speeds; furthermore even D with window two and windows containing nonunits are different coupling regimes.

Archive lenses: [separate Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), [degree/complement cancellation](https://github.com/eliottcassidy2000/math/commit/9240cf5eb4ccc00c98b1288cd74a1ed12b7287f4), [prime residue chart](https://github.com/eliottcassidy2000/math/commit/6de2886923304c550f9da612ae34d883b1d1b5aa). Ramanujan's earlier all-D four-blocker equality analysis and the unit window decomposition have distinct scopes.
