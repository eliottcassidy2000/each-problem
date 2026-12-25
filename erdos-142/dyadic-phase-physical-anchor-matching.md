# A simultaneous physical matching bound for short exterior anchor banks

Let (A\subset[1,N]) and (B\subset[h,h+w]) be three-term-AP-free sets of integers, where (N,h\ge1) and (0\le w<h). Put
```
D = r_3(N+h+w+1) - |A|,
L = floor(sum_{y in A} log_2((y+h)/(y+h-w))).
```
There exists a single set (C\subset A), of size at most (L), such that **for every** (S\subset B) the graph on (A\setminus C) whose edges are literal pairs (x,y) with (y=2x+t, t\in S), is bipartite and contains a matching of size at least ((|S|-D-L)_+). These are disjoint physical blockers; a shift label can repeat. If the logarithmic sum is below one the bound requires no predeletion. The result depends on an additive deficit, not only relative near-maximality.

## Proof

Shift the height register to (v(x)=x+h). Every edge has (v(y)=2v(x)+e) with (0\le e\le w). Fix a phase (u\in[0,1)). The dyadic boundaries are (2^{k+u}), for integer (k). Delete (y) when a boundary lies in ([v(y)-w,v(y)]). Endpoints of phase intervals have measure zero and can be avoided. The probability that (y) is deleted is exactly the logarithmic summand: (v(y)/(v(y)-w)<2), so the projected interval modulo one has that length. Some nonendpoint phase has at most (L) deletions. Color each remaining vertex by (\lfloor\log_2 v(x)-u\rfloor\bmod2). A boundary between (2v(x)) and (v(y)) would have deleted (y). Thus along each remaining edge the level increments exactly one, simultaneously for every shift.

If (K) is a vertex cover for the subbank (S), then ((A\setminus(C\cup K))\cup(-S)) is AP-free. With one inserted site the only possible mixed AP is ((-t,x,2x+t)). With two inserted sites, the would-be last site is at most (h+w-2h<0), so cannot be an old site. The containing interval ([-h-w,N]) has (N+h+w+1) sites. Consequently (|K|\ge |S|-D-|C|). Kőnig’s theorem gives the asserted matching since the graph is bipartite.

The loss is at most (w/\log 2\) times (\sum_{y\in A}(y+h-w)^{-1}). One can restrict the deletion sum and the deletion rule to actual incoming endpoints for the full bank. In either version the phase is chosen once for the whole bank; it is not selected separately on each subbank.

## Replay and scope

An exhaustive replay covered all AP-free input sets for (1\le N\le11), (1\le h\le6), (0\le w<h), and all nonempty AP-free subbanks in the shift interval. It enumerated phase cells using base-two mantissas of (y+h-w) and (y+h), checked the parity coloring, and computed bipartite matching by augmenting paths. There were 188,600 checks, including ten positive guarantees, all ten with zero phase loss. The maximum (r_3(N+h+w+1)) was computed by AP-free include/exclude search.

Compare the [whole-bank separate owner assignments](https://github.com/eliottcassidy2000/each-problem/commit/d1352d9db7b8f7fab18b35496095c56941905a72) and the [even-gap odd-cycle obstruction](https://github.com/eliottcassidy2000/each-problem/commit/96813c8d8e3ce37e2a02108d46553c5c6fc66dff). The new result keeps both physical endpoints but does not guarantee distinct labels. It does not prove either signed mean or the fixed-length equivalent.
