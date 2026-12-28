# Uniform pair-reversal multiplicity and a canonical near-one-factorization

Companion to [pair-exchange theorem](https://github.com/eliottcassidy2000/each-problem/commit/24c6a9eed30d724e7c196fcc417a4408ec8435f7). In any finite vertex-transitive self-converse tournament, write K for the set of reversing involutions, K_u for those fixing u, and K_{uv} for those exchanging the two distinct sites u,v. Put κ=|K_u|, independent of u.

**The uniform multiplicity theorem.** For every u≠v, |K_{uv}|=κ. In fact each chosen s∈K_u gives a canonical bijection K_v→K_{uv}.

Proof: For t∈K_v, put r=ts, an ordinary automorphism of odd order. Let q be the unique square root of r in the cyclic group ⟨r⟩. Then h=qs is a reversing involution, hsh=t and h(u)=v, so h∈K_{uv}. Conversely, for h∈K_{uv}, t=hsh∈K_v; r=ts=(hs)^2. The element hs has odd order and therefore generates the same cyclic group as r, and is its unique square root. Thus the inverse construction recovers h.

This works also for u=v if K_{uu}=K_u and fixed points replace exchanges. The canonical bijection depends on the chosen s; the cardinality does not.

**Design consequence.** Every reversing involution supplies a matching covering all vertices except its unique fixed site. There are nκ matchings, each with (n−1)/2 edges. Each unordered pair occurs exactly κ times, and each missing vertex occurs κ times. Thus this is a canonical resolvable decomposition of κK_n into near-perfect matchings, with multiplicities allowed on matchings (in fact involution uniquely specified by its matching). For κ=1 it is a near-one-factorization of K_n. Add a single common new vertex ∞, matched to the missing site of each original matching; this yields a literal κ-fold one-factorization of K_(n+1), and an ordinary one-factorization when κ=1.

Equivalently for κ=1, define midpoint μ(u,v) as the unique fixed vertex of the reversing involution exchanging u,v, with μ(u,u)=u. This is a commutative idempotent Latin operation: for any w,u there is exactly one v with μ(u,v)=w, namely s_w(u). Its row inverse is supplied by a named involution. It is equivariant under every ordinary automorphism and every reversing bijection, by conjugation. This is an actual pairing register, not a claim that μ is associative or an abelian addition law.

The odd-group counting mechanism is elementary and does not invoke Feit–Thompson. It distinguishes the archived nine-clock partner register from its unmarked shore count, and connects named pair involutions with an exact regular near-factorization; it does not resolve Chan–Pak.
