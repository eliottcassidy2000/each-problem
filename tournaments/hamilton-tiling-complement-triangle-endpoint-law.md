# Hamilton tiling complement: an endpoint-only triangle law

Archive transfer 1251, [Opus March 23 S204](https://github.com/eliottcassidy2000/math/commit/ad6f04e0c9cd8b2c7d8d5844c79b4ae22b975c6e). This is the literal physical complement of all non-spine arcs of a named Hamilton path, not ordinary converse or one-arc reversal.

**Theorem.** Let T be a tournament on n>=3, P=(v_0,...,v_{n-1}) a Hamilton path, and T' reverse precisely the arcs not on P. Write d(v) for outdegree in T, s=2d-(n-1)1, and c_3 for the number of directed triangles. Then

    s(T') = -s(T)+2(e_start-e_end)
    c_3(T)-c_3(T') = 1 - d(start)+d(end).

Consequently an isomorphic self-flip requires d(start)-d(end)=1. Every regular tournament's physical complement has exactly one fewer cyclic triangle, with outdegrees unchanged except at the two endpoints where they change by +1 and -1. Thus no regular tournament can have a physical self-flip, and no regular-to-regular edge is possible. These are all-order necessary restrictions on the actual matching in S204, not assertions about the local arc-flip graph.

Proof: reversing all arcs negates s; restoring a path's arcs changes s by twice its directed incidence divergence, which telescopes to e_start-e_end. Also c_3=binom(n,3)-sum_v binom(d(v),2)=(n(n^2-1)/24)-||s||^2/8. Taking the squared norm difference gives the displayed formula. This also proves the endpoint-only cancellation even when nearly all interior triangles change individually.

**Exact physical histogram.** For a uniformly chosen tiling (independent fair signs a_ij on j-i>=2, adjacent signs +1), the difference D=c_3(T)-c_3(T') equals

    -a_0,n-1 - (sum_{j=2}^{n-2} a_0,j + sum_{i=1}^{n-3} a_i,n-1)/2.

Put r=n-3. Then D has the distribution B-r+E, where B~Bin(2r,1/2), E is an independent fair sign. In particular E[D]=0, Var(D)=(n-1)/2, and

    Pr(D=k) = [binom(2r,r+k-1)+binom(2r,r+k+1)]/2^(2r+1).
    Pr(D=0) = binom(2r,r-1)/2^(2r),

with out-of-range binomials zero. This is asymptotic to 1/sqrt(pi r). Each of the 2^(binom(n-1,2)) tilings occurs once. Hence the fraction of physical pairs with equal triangle count is exactly this central probability, an upper bound, not a claim of sufficiency for self-flips.

For a named tournament class C the number of tilings giving any prescribed difference k is

    1/|Aut(T)| sum_{u,v: d(u)-d(v)=1-k} H_{uv}(T),

where H_uv counts Hamilton paths starting at u and ending at v. The automorphism group acts freely on ordered Hamilton paths; this proves the quotient formula without assuming independence of endpoints. Summing over k recovers S204's tiling mass H/|Aut|. A class of odd tiling mass (in fact every tournament class, since Redei gives odd H and the automorphism group acts freely) has at least one non-self-flip tiling: the number used by self-flip pairs is even. The physical class-edge weight is bounded by the appropriate endpoint-sum at both ends, not simply by total tiling masses.

Replay: direct triangle expansion (1+a_ij a_jk-a_ij a_ik-a_jk a_ik)/4 confirms every individual D for all 33,866 tilings at orders 3 through 7, and 10,000 deterministic samples at order 8. At n=3,4,5,6,7 the zero counts are 0,2,16,240,7168 respectively. At n=4 two of eight tilings have equal triangle count, exactly the archive's single self-pair; at n=5 sixteen have equal triangle count but only eight are used by the four self-pairs. Thus the new endpoint gate is strictly weaker than isomorphism already at n=5. The proof is independent of those checks.

Connections: the [whole-tournament score correction](https://github.com/eliottcassidy2000/each-problem/commit/7f00585e5ad1b450e2794b29b8bbc0720fab0832) also changes triangle structure through a named square norm; [physical complement matching mass](https://github.com/eliottcassidy2000/each-problem/commit/d5bd079f762533e248cc7794915daa187bb8aabd) separates physical and quotient edges; [three-step boundary walks](https://github.com/eliottcassidy2000/math/blob/e19c12415f1d902392224c9125b2396f275cf5f5/04-computation/lean/TournamentH7/TournamentH7/LRCPairWalk.lean) suggest retaining the spine's divergence before eliminating the interior. The exact endpoint gate does not classify the remaining isomorphism witnesses.
