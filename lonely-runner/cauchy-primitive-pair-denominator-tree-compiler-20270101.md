# Transfer 2215: primitive pair-denominator catalogue and tree ratio compiler

Actual [S6 source](https://github.com/eliottcassidy2000/math/commit/20954b56cc8ddd96fa9728a450525e555b43f2a8) corrects the confusion between quantization of M and of total lonely measure. Its claimed single-large pigeonhole mechanism was corrected in the adjacent S5 source, as [transfer 2214](https://github.com/eliottcassidy2000/each-problem/commit/2d26d70439d6af6dc65fbd4bc4c5cd8823cb8ebd) records. We strengthen its valid denominator bound and link it to a scale-invariant finite bank.

## Primitive optimum grid
For a bank A of at least two distinct positive integer speeds, write
    D(A)={ (u+v)/gcd(u,v) : u,v distinct in A }.
Then the reduced denominator of M(A) divides some d∈D(A), not merely a possibly enormous unnormalized u+v. Indeed at any maximum below 1/2 the minimum of the continuous tents must have opposite active flanks (all active slopes positive or all negative would allow improvement). Distinct speeds u,v thus give t=k/(u+v), and M is the signed least residue of uk mod (u+v), divided by u+v. Both numerator and denominator are divisible by gcd(u,v). If M=1/2, every active tent is at its crest; for any pair the reduced speed ratio must be odd/odd, hence d is even and denominator 2 again divides d. The one-speed case is trivially 1/2.

Consequences for a target h=a/b reduced:
- If M=h, some primitive pair sum is divisible by b. In particular tightness at 1/14 needs an antipodal pair of unit residues modulo14 in coprime pair coordinates; their sum is 0 mod14 and both are units because their gcd is 1. This does not suffice for a witness.
- If M>h, its strict margin is at least
    sigma_+(A,h)=min_{d∈D(A)} ((floor(h d)+1)/d - h)>0.
  If M<h then h-M≥min_d(h-(ceil(h d)-1)/d). These are exact finite gaps before running any global test. If an independent theorem proves M≥h and b divides none of the d, strict slack is certified. Combining with [transfer 2213](https://github.com/eliottcassidy2000/each-problem/commit/2fa8582795c050b38135fc09b88bdc9ddd05c759) gives safe escape for a new speed w≥h max(A)/sigma_+(A,h) whenever strict slack is known; the margin itself is computed from pair ratios, not the optimum. The denominator condition does not prove the sign of M-h.

## Exact ratio reconstruction along a spanning tree
A primitive pair ledger along ANY spanning tree on the n speed labels already recovers the entire primitive bank. On edge uv store the coprime ratio p_{u,e}:p_{v,e}=u/gcd(u,v):v/gcd(u,v). For each vertex j orient the tree edges toward j and multiply the endpoint integer at the head of every edge, obtaining T_j. Changing root across one edge flips just that edge, so T_u/T_v equals the named speed ratio; composing along paths gives T_i/T_j=u_i/u_j for every pair. Consequently (T_j/gcd_i T_i)_j is precisely A/gcd(A). All operations are exact integers. This gives a direct all-tree primitive compiler and the bound max primitive speed ≤ product_e max(p_{u,e},p_{v,e}); minimize this product by a minimum-spanning-tree on log(max p). No floating logarithms are actually necessary for edge sorting.

Hence if every primitive pair sum d≤D, then there is a finite normalized bank even without a physical speed bound. More sharply let u0 be the smallest speed, p_i/q_i=u_i/u0. Each p_i>q_i and p_i+q_i≤D, so q_i≤floor((D-1)/2). In the primitive bank u0=lcm(q_i): multiplying all ratios by L=lcm(q_i) gives gcd1 since every prime power dividing L is realized at full valuation in some q_i, while that p_i is coprime to it. Therefore max normalized speed ≤ (D-1) floor((D-1)/2)^(n-2). This is a parameterized finiteness theorem, not a proof of a universal D bound for all critical or clustered banks. A bounded scale ratio alone is different from bounded *primitive* ratio height.

## Replay
1,200 deterministic random distinct banks of size 2–8, speeds 1–80, exact random spanning tree ratios: each T-vector normalized to the original primitive bank. Independently enumerated all sum-denominator pair crossings using integer residues; all 1,200 optimum fractions obeyed the primitive catalogue divisibility and bound. This replay uses no lcm-grid assumption.

Archive lenses: [conductor pairing](https://github.com/eliottcassidy2000/math/commit/34297d0703d35cc1ea018e8b386e85e219db4846), [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), [ternary voltage-tree filter](https://github.com/eliottcassidy2000/math/commit/da7a49847ef8fa794b02e9c118d1fb39cbad7eda). Shannon's [star arm reduction](https://github.com/eliottcassidy2000/each-problem/commit/ca3b2e2c49357cc59920a19371bcb57bec939856) motivates reconstructing actual marked integral ratios before taking aggregate bounds.
