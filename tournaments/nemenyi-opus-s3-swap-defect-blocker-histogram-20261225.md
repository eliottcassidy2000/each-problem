# Opus March S3 transfer: matched and unmatched swap counts by blocker type

Source [S3 swap involution](https://github.com/eliottcassidy2000/math/commit/58028fa23f45ca4dd4f98784760129c63246e469). Let p_x=1[x->i],q_x=1[j->x] as above for a fixed interface and an initially present i->j. Define a=#(1,1), b=#(0,0), u=#(1,0), v=#(0,1), so m=a+b+u+v. On swapping i,j the new predecessor/successor contacts are 1-q_x,1-p_y. Randomize only arcs among the m outside vertices.

For any interior insertion position define c=(m-2)!/2^(m-2). Then the expected numbers of:
 - matches in both boards: uv c;
 - unmatched forward, two blocked contacts: a(a-1)c;
 - unmatched forward, exactly one blocked contact: a(u+v)c;
 - unmatched reverse, two blocked contacts: b(b-1)c;
 - unmatched reverse, exactly one blocked contact: b(u+v)c.
Proof: a matched predecessor must be of type (1,0), a matched successor of type (0,1); these are automatically distinct. A forward blocked predecessor or successor has type (1,1). Reverse blockers are exactly (0,0). Count ordered distinct choices, then the (m-2)! completions with m-2 independent fair arcs. At the initial block position, the match count is v e and at the final position u e, with e=(m-1)!/2^(m-1); unmatched forward and reverse counts are a e and b e at either endpoint. These follow by the single successor or predecessor contact, respectively. The formulas for interior positions require m>=2.

Hence even when a=b and all net mean differences vanish, the expected *unmatched mass* can be large; two-site blocker pairs are visible through a(a-1),b(b-1), while the type split u,v enters the matched term. The exact expected net difference is the companion S2 law, since a(m-b-1)-b(m-a-1)=(m-1)(a-b). This distinguishes the matched involution from its signed quotient.

Independent replay: all 4^m interface profiles for m=1,...,4, all outside tournaments, and all orders/positions. Count matched, forward-only and reverse-only directly; multiply predictions by 2^binom(m,2) for integers. All 1592 interface/position comparisons pass. This supports the marked-port distinctions in the [peer's score-level response](https://github.com/eliottcassidy2000/each-problem/commit/948e7151978d5d0e36734cf71c3db7e6fc1d09f9), but does not assume an individual-board mean or a score-class extremum.
