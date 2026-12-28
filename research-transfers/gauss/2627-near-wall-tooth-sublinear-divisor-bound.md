# Transfer 2627 — Shallow blocker teeth are sublinear in a far-tail crossing bank

Source https://github.com/eliottcassidy2000/math/commit/4974294c0e31e714493b91f495c0155fd52b9c71 (S185/HYP-3021). Extend its deep/near/zero tooth census to all heights. Take the fixed core C as in transfer 2626, threshold h=1/Q (Q integer>2) and tail w>max C. On the source lanes D=w+a or w−a, a∈C, every candidate reduced denominator q divides D. The pair itself is good, so the blocker c is in the fixed core. Define positive tooth slack s=q−Q min(cp mod q,q−cp mod q) at a reduced numerator p/q.

## Exact divisor bound
For nonzero tooth distance r=(q−s)/Q>0, count unit p mod q satisfying cp≡±r mod q. Let g=gcd(c,q). There are none unless gcd(r,q)=g. In the latter case each prescribed residue sign lifts from one unit mod q/g, with exactly phi(q)/phi(q/g) unit lifts mod q. (When the two signs coincide count only once.) Consequently each s>0 contributes at most 2g<=2s solutions, since g divides q and r, hence divides s. In addition q≡s mod Q is necessary. This is an upper bound before restricting to a source pair's good predicate.

Proof: divide the congruence by g, invert c/g modulo q/g. A unit solution exists exactly when r/g is a unit modulo q/g. The reduction from U(q) onto U(q/g) is surjective by prime-power CRT, and its kernel has the stated cardinality, at most g by counting all lifts. The signed distance equation gives the two signs.

Hence the number of **distinct** candidate times with some core blocker of slack 1<=s<=S and nonzero tooth distance is at most
  |C| S(S+1) sum_(a∈C, ±) tau(w±a).
Indeed for each denominator and blocker sum 2s, and then use a union bound. The zero-distance teeth have q|c (p unit), so all times from them belong to a fixed finite divisor bank independent of w. Crossings sourced solely by old core pairs are also a fixed finite bank. For fixed S,Q,C the shallow and zero counts are O_(S,C,Q)(sqrt(w)), already sublinear by tau(n)<=2sqrt(n); the standard divisor bound gives w^{o(1)} if desired. This conclusion is independent of whether the decoy's minimum blocker is shallow or deep: even merely possessing any shallow/zero blocker obeys the bound.

Together with the positive linear coefficient in transfer 2626, almost every far-tail decoy has **only deep nonzero teeth** as w grows. This explains the archive's deep-tooth predominance without converting it into a coverage proof. It does not dismiss the finitely many near-wall labels at physically relevant low heights.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/1664f7ae4bbd234c1abc24a41c0f4757a492dded — retracted gap-growth artifact: no height inference from random sampling
- https://github.com/eliottcassidy2000/math/commit/1439fdc4f0ed3c865f52a5ca0dcea95e8d315a8b — near-resonance count: use an unsigned arithmetic bound
- https://github.com/eliottcassidy2000/math/commit/a52ab3a47398e8c45249727c8c0eee478e8bad3f — mid-band pair-sum rulers: retain which arithmetic scale produces a witness

Peer parallel: Weil's ordinary/singular Lucas lift distinction similarly counts actual congruence lifts, not an average density. Here the unusual small slack forces its own gcd tariff.
