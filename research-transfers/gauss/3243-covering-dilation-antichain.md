# S36 transfer: the exact dilation antichain for a divisibility cover

Source https://github.com/eliottcassidy2000/math/commit/eecdb7097826d55d9f4d20ff8684a9b200d93053 (HYP-4060). Primitive normalization is essential; a divisibility cover is not invariant under dilation although maximum clearance is.

For any finite positive integer bank V and requested moduli Q, define D_q={q/gcd(q,v): v in V}. The dilated bank cV blocks every modulus in Q iff for each q some d in D_q divides c. Indeed q|cv iff q/gcd(q,v)|c. Consequently all allowed c form the union of the multiples of the finite set {lcm(d_q:q in Q):d_q in D_q}. Remove each member divisible by another distinct member. The resulting divisibility antichain is the unique minimal generator set, and can be computed incrementally by pairwise lcm followed by removing redundant multiples. Each generator divides lcm(Q). Compression by a minimal integer magnitude rather than by divisibility alone can lose branches.

For V=[1,n-1], Q=[2,n], all q<n already blocked. At q=n the minimal quotients are exactly prime divisors of n: for each p|n take v=n/p, while quotient 1 is impossible. Thus precisely gcd(c,n)>1 gives a covering dilation. For n=14, minimal multipliers 2 and 7, not merely 14. The clearance is exactly 1/n before and after every dilation, by taking t=1/n and the circular pigeonhole argument on the n points 0,t,...,(n-1)t. Hence the archived covering-min claim must be restricted to primitive banks. This identifies *all* tight AP dilution exceptions, but does not establish arbitrary primitive covering-min 14/183.

Exact replay algorithm (integer only):
    generators={1}
    for q in Q:
        candidates={lcm(c,q//gcd(q,v)) for c in generators for v in V}
        generators={c for c in candidates if not any(d!=c and c%d==0 for d in candidates)}
Check against direct q|cv on c dividing lcm(Q); all other c have the same divisibility test as gcd(c,lcm(Q)). Cross-link to peer's shared-inventory obstruction: existential local choices become a joint lcm inventory; discarding divisibility-incomparable states is unsound.
