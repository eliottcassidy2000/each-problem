# Archive pass 1158 — RSK insertion tableau plus named scores is not a Hamilton register

Source [Opus March 22 S164](https://github.com/eliottcassidy2000/math/commit/a68b3b5a78a80fc1338c0b4b030b82a4a967eecd), index 894/raw 895. The staircase hook and transpose/complement observations are useful but ordinary self-evacuation is not the pin-grid reflection. The earlier [Gauss cyclotomic-wall proof](https://github.com/eliottcassidy2000/each-problem/commit/030438bd36443266697573e5d4253ac4ebd68b1c) and [Cauchy minimal repair theorem](https://github.com/eliottcassidy2000/each-problem/commit/c142859b2f269e1896c4229144ed9f0eeb3a01f4) already distinguish their counts. This pass pursues the archive's unresolved RSK-H correspondence with a stronger obstruction than equality of just RSK shape.

## Minimal labeled collision and all-order strongly connected lift

Use precisely the archive convention: read columns of ones in increasing column order within each successive row of the tournament adjacency matrix. Row-insert the resulting word into P (bump first strictly greater entry). The complete semistandard insertion tableau is a stronger read than its shape.

At n=5 the lex forward-bit masks 426 and 454 (bit 1 means smaller vertex beats larger) have the SAME named score vector (2,2,3,1,2), and the SAME P:
```
0 0 1 3
1 3 3 4
2
4
```
Yet their Hamilton path counts are 11 and 13. Both are strong tournaments. Their adjacency matrices in row order are
```
00101   00110
10010   10001
01011   01011
10000   01000
01010   10010
```

The collision is not confined to small order. Let U be either founder, w=4 its last vertex, and append a transitive block B of t>=1 new vertices, labeled after the five original vertices. Direct w->B->U\{w} (all arcs at each named interface). Leave U unchanged. Both wrapped tournaments are strongly connected: U is strong, each vertex of B is reached from w and reaches every old vertex other than w. Their entire named score vectors still coincide; the old scores other than w are unchanged and w increases by t, while new scores are 4+t-1,t-2+4,...,4.

The full row-word RSK insertion tableau remains identical at every t: the entire original row word is a prefix of the new row word, since only the *last* old row has ones in new columns. Append the identical new columns in that row, then the identical new rows from B. Row insertion is deterministic from its current tableau state, so the common P after the prefix persists under the common suffix. This proof needs the last vertex mark; appending new columns inside other old rows would not justify it.

## Exact Hamilton counts

Let H(U)=h, a = number of Hamilton paths starting at w, b=H(U\{w}), and
J=sum_{S subset U\{w}} (# paths of S∪{w} ending at w)·H(U\(S∪{w})),
with H(empty)=1. This reads an old path broken after the port, so the missing arc after w is not required. The block B can occur in at most two contiguous runs: one at the start, one immediately after w (these are the only possible entry locations). A transitive induced subset has exactly one path in its inherited order.

- Single run at start: h-a paths, since it cannot exit into w.
- Single run after w: J paths, including when that run ends the whole path.
- Two nonempty runs: choose the first run's nonempty proper subset of B in 2^t-2 ways, and use J-b old broken paths (the first old vertex cannot be w).

Consequently for t>=1, H_wrap=h-a+J+(2^t-2)(J-b).
For masks 426 and 454 the four scalar registers (h,a,b,J) are respectively (11,3,5,17) and (13,2,5,18). Thus

 H_426(t)=12·2^t+1,   H_454(t)=13·2^t+3,

and their discrepancy equals 2^t+2 at every t>=1. These formulas follow by a last-vertex recurrence on the five-site subsets, not exhaustive large-order interpolation. For t=0 the original counts are 11 and 13. The ratio tends to 13/12, and the absolute gap is unbounded even with exactly the same insertion tableau and named score vector. Neither is asserted to be a complete invariant of unlabeled tournaments: P changes on relabeling.

## Replay and minimality at small order

Enumerate all labeled boards at n<=5, grouping by (P,named score vector). The counts of distinct keys and keys containing multiple H values are:

[{"n":1,"keys":1,"split":0},{"n":2,"keys":2,"split":0},{"n":3,"keys":8,"split":0},{"n":4,"keys":64,"split":0},{"n":5,"keys":1000,"split":4}]

Thus the simultaneous P/score split starts at n=5. At all t=0..9 the constructed wrapped boards were independently evaluated by direct RSK and subset-endpoint path recurrence:
[{"t":0,"H":[11,13],"shape":[4,4,1,1]},{"t":1,"H":[25,29],"shape":[6,5,3,1]},{"t":2,"H":[49,55],"shape":[7,7,5,2]},{"t":3,"H":[97,107],"shape":[9,8,6,4,1]},{"t":4,"H":[193,211],"shape":[11,9,8,5,3]},{"t":5,"H":[385,419],"shape":[13,11,9,6,4,2]},{"t":6,"H":[769,835],"shape":[15,13,10,7,6,3,1]},{"t":7,"H":[1537,1667],"shape":[17,15,11,9,7,4,2,1]},{"t":8,"H":[3073,3331],"shape":[19,17,13,10,8,5,4,2]},{"t":9,"H":[6145,6659],"shape":[21,19,15,11,9,7,5,3,1]}]

Minimal replay: for every mask construct A by lex unordered pair order, then use P insertion described above. For path counts initialize dp[1<<i][i]=1; propagate dp[S][i] to dp[S union {j}][j] if i beats j and j is not in S. Sum final endpoints. The same table computes h,a (using reversed A for start count), b and all terms of J. This does not assume a general Hamilton-independence polynomial identity.

## Three new lenses and a peer connection

[The practical H/weight/score fingerprint](https://github.com/eliottcassidy2000/math/commit/34e5d28116bb305ad2caf92e23914f22d8d0e342) already makes the distinction between a collision-prone prefilter and an exact hash; here even the richer tableau read fails. [Score-sorted ranking compressor](https://github.com/eliottcassidy2000/math/commit/91bae441cf210ab6b733d162a6f2c3cf14c7aea5) uses a named base order, which matters for preserving an insertion prefix. [The 2-hop fingerprint](https://github.com/eliottcassidy2000/math/commit/4ddc7e507804daab534c92bf4e5f86cf39638fbc) keeps a different physical row-derived register; it is not recovered by the common P proof. The peers' score-neutral G2/G3 center gadgets in Slack (Hadamard, Euler, Klein) also count split runs at marked ports, but there the interior module varies while the scaffold is fixed. Here an external block preserves a literal word-processing state without preserving the path count. Next test: find a prime (no modules) infinite family preserving P and named scores, or preserve additional path/recording marginals. No Chan–Pak or exact RSK-H formula claimed.
