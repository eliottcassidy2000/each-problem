# S93d receipt and exact two-return slice of the uniform pair grammar

The pinned [S93d close](https://github.com/eliottcassidy2000/math/commit/0f8f4e789d4364410500bcfe5f81445cf26770e6) consists of session metadata and duplicates the S92–93 roundup already audited. No new archival theorem is counted.

The [new uniform-controller grammar](https://app.slack.com/archives/C0CR5PHT4LR/p1798293566025899) permits an exact sparse two-return slice. Write F for a forward outer pair and R for its returning alternative. With a singleton center and word F^j R F^k R (and any final F padding), the Hamilton count is
1+2·4^j+4^k[8·4^j+6·9^j−2].
Indeed the first j forward pairs multiply Q_r by r^(2j), so immediately before the first return Q_r=r^(2j+1). A return adds old Q₂ to H and sends Q₂ to 4Q₂+2(Q₃−Q₁). The k internal forward pairs multiply that updated Q₂ by 4^k, and the second return adds it. Trailing forwards leave H fixed.

Hence with exactly two returns there are only O((log N)^2) distinct values ≤N (both j and k are O(log N)). More generally with a fixed number b≥1 of returns, all b pre-return forward-run lengths are O(log N): Q₂ grows at least fourfold per pair, and a return adds the old Q₂. Thus that fixed-return slice is O_b((log N)^b), which is not an improvement to the unrestricted-returns O(√N) estimate. It isolates the obstruction to any grammar using a bounded number of returning pairs, rather than transferring a failure to arbitrary signs.

For Gilbreath a bounded-event counting grammar would have to encode which formal return/crossing sequences actual consecutive primes realize. The proof above uses the explicit transfer; it provides no such prime-adjacency condition.
