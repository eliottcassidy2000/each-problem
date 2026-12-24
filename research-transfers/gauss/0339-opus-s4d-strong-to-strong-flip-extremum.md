# Transfer 339 — exact extremal arc-flip gap with both boards strongly connected

Source [Opus March 5 S4d](https://github.com/eliottcassidy2000/math/commit/81f49e30bc2829038c26f3a045f554490e688e4f), whose main bracket discovery is that p_a q_b-(1-q_a)(1-p_b) is linear in the s coordinates. We use its stronger monotone Boolean contact interpretation to solve a different exact extremal problem for ANY fixed core, then get a closed three-gap formula for transitive cores. This complements [transfer 335](https://github.com/eliottcassidy2000/each-problem/commit/2082933ac6b52a6700b02347ea71df521d98e390).

Fix a tournament B on l>=2 vertices, and add marked i→j with arbitrary bits p_w=1[w→i], q_w=1[j→w]. Let T' reverse just i→j. Define E_w=h_start(B,w)+h_end(B,w), and K_ab as the number of ordered two-path partitions of B whose first path ends at a and second begins at b, with both pieces nonempty. K_aa=0. Write H=H(B), F=sum K_ab and M=2H+F.

The exact difference is
    Delta= sum_w E_w(p_w+q_w-1)
        + sum_(a,b) K_ab[p_a q_b-(1-q_a)(1-p_b)].
Each bracket is separately nondecreasing in every bit. The unrestricted maximum M is attained uniquely at all p=q=1, because every core Hamilton path provides all sequential gap placements plus its first and last endpoint placements. Equality of every positive term forces p_w=q_w=1 at each vertex of that path. The unrestricted negative extremum is the converse interface. By the shuffle sandwich, (l+1)H<=M<=2^l H, the latter attained by transitive B.

## Strong-to-strong exact optimum

Write a leadsto b if a=b or there is a directed path from a to b in B. Then the maximum positive signed difference **subject to both T and T' being strongly connected** is
```
M - min_(a leadsto b) [E_a+E_b+sum_x K_ax+sum_x K_xb-K_ab+K_ba].
```
Only two altered contact bits from the unrestricted extremizer are needed. Proof: every strong T' has a simple i-to-j path despite its reversed edge j→i, so that path enters the core at a with p_a=0 and exits at b with q_b=0, and a leadsto b in the core. Restore all other contacts to one. The difference weakly increases by monotonicity. This restored board T' is still strong: every vertex other than a,b has the default j→w→i contacts, and i→a leadsto b→j completes the marked return. The board T is strong too: if a!=b, j→a leadsto b→i closes through i→j, and all other vertices attach as usual. If a=b, i→a→j and j→w→i through any other core vertex (exists since l>=2) give strong connectivity. The remaining exceptional vertex attaches to this cycle. Evaluating the deficit with just p_a=q_b=0 gives the bracket above by direct expansion, also valid a=b. Necessity and sufficiency prove the exact min. The maximum is nonnegative by exchanging the orientation roles; the corresponding absolute maximum is the same. This is a two-contact extremum at a fixed core, not a global Hamilton-extremal theorem.

## Exact transitive-core three-gap pricing

Order the transitive core 1,...,l with arcs forward. Then H=1, F=2^l-2, M=2^l. The sum E_a+row_a(K)=2^(a-1)+1[a=1], and E_b+col_b(K)=2^(l-b)+1[b=l]. Indeed K_ab=1 for b=a+1, is 2^(a-b-1) for a>b, and otherwise zero: in a two-path partition each piece is increasing; the labels strictly between b and a are the free choices in the descending gap. Thus reachability a<=b imposes, when a<b, the exact deficit
    2^x+2^y+2^z +1[x=0]+1[y=0]-1[z=0],
where x=a-1, y=l-b, z=b-a-1, x+y+z=l-2. When a=b the deficit is 2^x+2^y+1[x=0]+1[y=0], x+y=l-1.

For l>=8 the exact minimum is
    (3-r)2^h+r 2^(h+1), h=floor((l-2)/3), r=(l-2) mod3.
Indeed when z>=1 the sum of three powers is minimized by balancing all exponents within one, and l-2>=6 allows a balanced triple with every exponent >=2, so the extra penalties vanish. If z=0 the deficit is f(x)+f(y) with f(w)=2^w+1[w=0], x+y=l-2; transfer one from a largest exponent (>=3) to z=1 and it strictly decreases by at least two. The a=b case reduces its total exponent by one to the z=0 case without increasing cost, hence is not smaller. Therefore the sharp strong-to-strong gap on the transitive core is 2^l minus the balanced three-gap power, a relative loss of order 2^(-2l/3). The exact small l=2..7 deficits are 4,4,4,6,8,10.

## Replay
60 randomly generated fixed cores of orders 2..5; exhausted all binary contact pairs p,q and checked reachability before and after reversing the marked edge. For each core computed E,K by literal permutation splits, then checked the maximum strong-to-strong difference against the formula. Total 15,219 strong-to-strong contact boards checked. Transitive formula also replayed pairwise through l=12. The argument, not finite exhaustion, establishes all-order claims.

## Three random archive lenses
[Folded-weight exact identity](https://github.com/eliottcassidy2000/math/commit/8afcbde8ede7a4e298c57a92807598584c8b2082) distinguishes the actual weighted bank from its scalar norm; here K_ab is the required named pair bank. [Transfer matrix coefficient ratio](https://github.com/eliottcassidy2000/math/commit/52d92f4ea018f20113df86b0c6da10499be7a8f2) keeps the complete two-component multiplicities, needed in the deficit. [Three-gap orbit-cycle rigidity](https://github.com/eliottcassidy2000/math/commit/0a776c7670f632bfc1032e8e0da08cd6deff4a17) is a separate geometric problem with a similar balancing of three explicit gaps. The peer's [one missing edge completion tariffs](https://github.com/eliottcassidy2000/each-problem/commit/39932ab095618d621c1c746c2cf270a03ddeb27d) analogously price literal contacts rather than merely edge count; here the price is Hamilton count, not integral filling support.
