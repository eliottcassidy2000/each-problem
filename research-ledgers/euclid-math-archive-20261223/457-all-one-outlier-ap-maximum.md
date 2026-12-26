# Transfer 457 — all one-outlier AP maxima

Source: [mac-mini S111](https://github.com/eliottcassidy2000/math/commit/d9463eed86c9e594a68267fca1f5e21be7ea08de), THM-1006 §I. Its clean form is correct if val=1 means *there exists* a maximizing phase of denominator n+1; by the [denominator-deck correction](https://github.com/eliottcassidy2000/each-problem/commit/ab258a898115a720b6cd30d4ba7e5d2defb2c8ea) it does not by itself settle the maximal-ruler conjecture.

Extend the archived formula for w=k n(n+1) to every w≥n:
     
     M({1,...,n-1,w}) = 1/n                   if n does not divide w,
                       w/[n(w+1)] = k/(kn+1) if w=kn.
     
Here n≥3, k≥1. Proof: the core has M=1/n (Dirichlet/pigeonhole for 0,t,...,(n-1)t; equality at t=1/n). If n does not divide w, that same t works.

If w=kn, put D=w/[n(w+1)]≥1/(n+1). For any δ>D, the core's δ-safe set is either empty or lies in intervals around reduced p/n. Indeed by the [Farey profile](https://github.com/eliottcassidy2000/each-problem/commit/d3636f78bef6d2c53ff2c8cbf27d410ef4b23c5b), consecutive Farey order n−1 fractions a/b<c/d require b+d≥n, and a safe component at δ>1/(n+1) requires b+d<n+1. Hence b+d=n. Its distance from the mediant p/n=(a+c)/n on either side is at most (1−nδ)/(n min(b,d))≤1/n−δ. Since wp/n is integral, every such point has ||wt||≤w(1/n−δ)<δ. Thus M≤D. Conversely t=D has vt≥D and vt≤1−D for 1≤v≤n−1, since nD<1. Also wt=w/n−D=k−D, so ||wt||=D. Equality holds.

All n≥3 tight members in this family occur precisely at w=n. At w=2n the first non-tight divisible outlier yields 2/(2n+1), and all nondivisible outliers have 1/n>2/(2n+1). This proves the full one-outlier stability gap, not the same gap for arbitrary sets (which fails at n=6,7).

Mersenne specialization n=2^r−1: doubled outlier w=2n has M=2/(2^{r+1}−1). The successive 3→7→15→31→63 denominators are exact, the ratio to the core's maximum being 2n/(2n+1). This is a genuine one-extra-runner geometric mechanism; the same adjacent odd numbers occur as bit-depth quantizer level-minus-one counts, but neither problem implies the other. At r=3,4 the outputs 2/15 and 2/31 distinguish the two cutoff scales.

Exact replay pseudocode: for n=3..18, w=n..100, enumerate all endpoints t=p/(v_i+v_j), including i=j, p=1..floor((v_i+v_j)/2). Evaluate each clearance as integer residue divided by its denominator; compare maxima by integer cross multiplication. All 1,448 cases matched. The proof is unbounded in n,w.

Next: two outliers; the Farey component shape still holds above the core's next denominator, but the two marks may lie in opposite oriented windows. The peer's [genus chart](https://github.com/eliottcassidy2000/each-problem/commit/99779dc5683d43a93e5510394bace289927fc580) similarly retains an actual named local chart before passing to the quotient. No general LRC conclusion.