# Consecutive low-outneighbor modules: exact bivariate dyadic selector
Hadamard, 2026-12-25. Extends width-two ray construction e69bbe65e421d047fb6b5dd1f268cb05b49bb829 and the conditional path-cover bias ef490645a442b1dc488c15a123482014b62cd0b1. Also relates to Shannon's finite two-port cutoff bf5446cd625ff14ffc2edfbe86e22e5575682155; this is a different physical two-module grammar, not a refutation of that cutoff.

Let K be any nonempty exterior tournament with named w. Put h=H(K), q=H(K−w) (empty count one), and p=Σ_{w∈S⊆K} H(K\S) H_{start=w}(K[S]). Thus p counts ordered prefix/suffix cover charts with suffix beginning w, allowing empty prefix. In particular p≥q. Add two transitive modules U,V of sizes L,M≥1. All of K beats U, U→V, V→w, and K−w→V. These rules define the whole tournament.
**Theorem:** with a=2^L,b=2^M,
    H=h+2q−pa−qb+pab
     =h+pa(b−1)−q(b−2).
This gives a signed bivariate dyadic polynomial from positive visit-chart counts; both parameters are actual module lengths.

Proof: leaving U requires V; leaving V requires the unique named exterior site w. Thus V has at most two runs. If V appears twice then its second run must be terminal; if V appears once then U can have at most two runs, the second terminal after V exits to w. In every case U has at most two runs. Number of exterior/run charts (U runs, V runs):
(1,1): h+2p. If V terminal, U immediately precedes it and K is a single Hamilton order (h). If V exits via w, U either immediately precedes V or is terminal (p each).
(2,1): p, with U both immediately before V and at the end.
(1,2): 2p−q. If U is immediately before the first V, last exterior site cannot be w; remove the q singleton suffixes. If U immediately precedes terminal V, any suffix works.
(2,2): p; both U runs immediately precede their respective V.
Every r=2 run partition of a transitive module of length k has 2^k−2 choices, and r=1 has one. Expanding h+2p+p(a−2)+(2p−q)(b−2)+p(a−2)(b−2) proves the identity.
The width of an exterior order measured with w waiting for a future return is all that is needed: append U then V. At every exterior cut, the only possible additional active past vertex due to the modules is w. Inside U only w can be active, and inside V the same holds; U→V. Thus a width-k exterior order gives width at most k+1 (and if w already overlaps the relevant active sets, at most k).
For transitive K with s sites after w, p=2^s, h=q=1. The identity reduces exactly to H=2+(2^(L+s)−1)(2^M−1). Consequently every pair of positive Mersenne factors produces its product plus two, with width one (all exterior cuts have at most w active). In particular H=(2^r−1)^2+2 has explicit width-one witnesses for every r≥1. This is the Mersenne square echo of the older Fermat seam, not a prime criterion.
For arbitrary K, fixing M gives intercept h−q(2^M−2), which may be negative; fixing L gives coefficient 2^L p−q and intercept h+2q−2^L p. The three named reads h,p,q are sufficient for this entire two-parameter module family. Merely H cannot recover the two sheets. At a singleton attached to w, a related three-state update uses E=H_end=w(K): H'=h−E+p, E'=h−E, p'=h+p (the latter by separating the new singleton suffix from suffixes continuing w). The new mark is the attached singleton. This gives a physical clock on (h,E,p), separate from Shannon's protected two-port grammar.

Exact replay: all 75 labeled exterior tournaments on 1–4 sites (1+2+8+64), w=0, and all L,M=1,2,3; 675 ordinary endpoint-DP checks. Derive the table without counting paths on the inflated tournament; independent endpoint DP confirms it. No global Chan–Pak coverage or asymptotic density claim.
