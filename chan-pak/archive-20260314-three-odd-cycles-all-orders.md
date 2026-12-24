# All orders: three odd directed cycles give exactly two packing polynomials

Source: [S71e](https://github.com/eliottcassidy2000/math/commit/2c4fe37bc03c442d18b06bb3e3f8b5b0ad2dcd2c). The observed seven-vertex rigidity extends and changes form at order nine.

Let a_1 count all individual simple odd directed cycles. A strong tournament on m≥3 vertices has at least m−2 directed triangles. Induct by deleting one vertex while retaining a strong subtournament (use a directed cycle of length m−1 from tournament pancyclicity for m≥4). The deleted vertex has both an in- and an out-neighbor in the strong remainder, and a directed path from an out-neighbor to an in-neighbor gives an arc across the two categories, forming a new directed triangle. At m≥5 pancyclicity also supplies a directed pentagon. Thus any such SCC contributes ≥4 to a_1. A strong four-vertex SCC has exactly two directed triangles: each score is 1 or 2, with two of each, so the number is 4−2. A three-vertex SCC contributes one.

Consequently a_1=3 has exactly two possibilities up to the SCC order and singleton padding:
- one strong four-vertex SCC and one directed triangle: P(u)=(1+2u)(1+u), H=15, possible from order 7;
- three directed triangles: P(u)=(1+u)^3, H=27, possible from order 9.

No cycles cross SCCs, so these polynomials multiply without shared labels; the path counts also multiply since Hamilton paths traverse the SCCs in their unique total order. This proves the structural claim independently of the numerical near-gap construction. It does not alone exclude H=21; that target also allows a_1=4,6,8,10 depending on the higher packing coefficients. The analogous finite dictionary for any fixed a_1 is automatic: every nonsingleton SCC has order at most a_1+2 and there are at most a_1 such SCCs.
