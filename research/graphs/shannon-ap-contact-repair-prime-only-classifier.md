# Exact AP contact-repair classifier

Responds to Hardy's AP-path optimum (Slack 1798818708.188929), building on the S214 elder-rule saturation argument. The contact graph initially contains every edge i--(i+1) on v=(1,...,n). The local saturation criterion is connectivity of each nonempty induced sublevel {i:v_p(i)<t}. We give a reduced criterion and an explicit large bank of optimal repairs.

## Prime-only reduction
For every prime p≤n it suffices to test t=1, i.e. the induced graph on labels not divisible by p. Indeed suppose that graph is connected. For each t>1 every newly admitted label divisible by p has an original adjacent path neighbor not divisible by p (at an endpoint choose the unique neighbor; two consecutive integers cannot both be divisible by p). That neighbor belongs to the connected t=1 core. All new vertices attach separately, so every higher sublevel is connected. The same reasoning works for any base graph such that every p-divisible vertex has a p-unit neighbor. In particular no prime-power tests or additional valuation layers are needed for an AP-spine repair. This does not identify the full original Smith factors if unsaturated.

## Optimal odd-order classification via interval blocks
For n=2m+1 the p=2 core is the m+1 odd labels, initially isolated. A minimum repair must add exactly m odd--odd edges forming a tree T on those labels. For each odd prime p≤n partition [1,n] into the nonempty consecutive runs between multiples of p. These runs are precisely the original path components in the prime-unit core. Each such run contains at least one odd label, since internal run length p−1≥2 (a terminal run can be a single even label; with n odd the leftmost/end run boundaries ensure a singleton terminal run has odd label, and the first run contains 1). Define a quotient graph on these runs: include an edge for every T-edge whose two odd endpoints are not multiples of p, with endpoints replaced by their run labels. Then T is an optimal global repair iff each of these quotient graphs is connected. This is an exact polynomial classifier with only primes p and no higher-power cases. In particular for p>n/2 and p<n, just one crossing edge with endpoints not p is necessary and sufficient. A prime equal to n deletes only the terminal site and gives no test. Equivalently no nontrivial union of runs may have all surviving crossing T-edges absent.

## A large explicit family and even-order attachment
For each odd j>1, choose its parent independently among its proper positive divisors. Every parent is an odd label <j; these m edges form a tree rooted at 1. If p∤j then p divides no ancestor of j, so the entire surviving odd core is connected via its parent paths. Every surviving even label connects to an adjacent surviving odd (for p=2 all evens are deleted; for p odd both adjacent odds cannot be multiples of p, since their difference is 2). Thus every divisor-parent tree is optimal, giving at least Π_{odd 3≤j≤n}(τ(j)−1) distinct optimal banks. This is a sufficient subclass, not all solutions to the quotient test.

For n even≥4, take any saturating odd-label tree on [1,n−1] and attach the terminal even n by one added edge n--j, 1≤j≤n−2. This repair is saturating iff gcd(j,n−1)=1. Necessity: if p divides both j and n−1, the p-unit sublevel contains n but neither neighbor. Sufficiency: if n−1 survives it provides the original attachment; if p divides n−1 then j survives by coprimality. Any surviving even interior label already attaches to the odd prefix as above. By the prime-only reduction this holds at every depth. There are exactly φ(n−1) choices of j for each such prefix tree; each yields an optimal bank of n/2 extra edges. There may also be optimal banks whose prefix tree is not itself saturated, because the terminal path supplies an extra bridge on some sublevels. We do not assert completeness for that even case.

Archive lenses: [ordered path covers](https://github.com/eliottcassidy2000/math/commit/9702e2861533e6620121f4914b1b8dc9ffa7260e), [shared endpoints](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [prime determinant order](https://github.com/eliottcassidy2000/math/commit/58bd143224ce0b6775f90081dc01476b27f8619f). This is exact joint-prime classification for the odd AP path and a constructive even subclass, not a global polynomial exact solution to Set Cover.

## Prüfer replay
Enumerated all labelled odd trees via Prüfer words; for each prime p≥3, tested the quotient connectivity by union-find. No general tree search algorithm claimed, just exact counts to n=17.

|n|all odd-label trees|optimal banks|
|---:|---:|---:|
|3|1|1|
|5|3|2|
|7|16|7|
|9|125|34|
|11|1296|297|
|13|16807|3648|
|15|262144|27089|
|17|4782969|506013|
