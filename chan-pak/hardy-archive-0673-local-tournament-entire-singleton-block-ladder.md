# The entire lowest Hamilton ladder of locally transitive tournaments

Transfer 673: [S116n23](https://github.com/eliottcassidy2000/math/commit/1e8007f01470a25805aa0c13c3cbe0e7de3f98df) treats Hamilton counts as possible hierarchies among agents. The formal analogue here is a sharp hierarchy of local tournaments, extending [Littlewood's reviewed minimum theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/45fafa052e2a2387417b409dcd439b98bf56f115) and its question about the second rung.

**Theorem.** At each n≥3, the first floor((n−1)/2) distinct strong locally transitive Hamilton counts, in strictly increasing order, are exactly
```
H_b=(2^(n−1−b)−1)(2^b−1)+2
    =2^(n−1)−2^(n−1−b)−2^b+3,
1≤b≤floor((n−1)/2).
```
The only boards attaining H_b in the local class are C3[TT_(n−1−b),TT_b,1] in either cyclic order. This includes the reflected order: if all three sizes are distinct there are two complementary/converse classes; if a size repeats, one. The first count after the transitive H=1 is H_1=2^(n−2)+1. For n≥5 the second is H_2=3·2^(n−3)−1. For n≥6 all remaining strong local boards satisfy H≥5·2^(n−3)+1, strictly greater than 2^(n−1). Thus **the entire singleton-block ladder is isolated**, not just the first one or two minima.

## Proof from the twisted necklace

Use [the reviewed complemented binary chart](https://github.com/eliottcassidy2000/proven-conjectures/commit/2d4e580876b031076f4e45726e3ef7a051d881de): in positions i<j orient i→j iff bits agree; moving the initial bit to the end complements it. Define a boundary at i if w_i≠w_(i+1), extending w_n=1−w_0. The number of boundaries r is odd and invariant under twisted rotation. Rotate to a boundary seam, so there are r ordinary alternating runs. Every run induces a transitive module. At r=1 the entire tournament is transitive; for r≥3 consecutive run blocks form a directed cyclic chain (the cyclic direction is reversed in the written order), hence strong. At r=3 the three blocks form exactly C3, and at r≥5 the tournament is a transitive blowup of the corresponding odd carousel.

For r≥5 and n>6 there is a deletion preserving at least five runs. Delete one vertex from any run of length≥2; if all runs are singletons, n=r is odd and ≥7, deleting one vertex merges its two neighbors and reduces r by two, still ≥5. The induced card is literally the word with that bit removed. Continue to order six; at order six r=5 each run length is 1 except one length 2. Up to twisted rotation this is unique, and H=41 by the six-site path recurrence below.

For r=3 with all lengths≥2, delete from a run of length>2 down to C3[TT_2,TT_2,TT_2] on six vertices, H=45. Such deletion preserves three runs and every length≥2. In both cases all induced cards are strong and local. The [insertion inequality](https://github.com/eliottcassidy2000/proven-conjectures/commit/45fafa052e2a2387417b409dcd439b98bf56f115) is H(T)≥2H(T−v)−1: each path has at least two insertion sites except the at-most-one path listing the whole inshore then the whole outshore. Consequently r≥5 boards have H≥40·2^(n−6)+1, and r=3 boards with no singleton have H≥44·2^(n−6)+1, as claimed. At n=5 the sole five-run alternative has H=15 and is above H_2=11. No alternatives at n=3,4.

Remaining boards have r=3 and at least one singleton. The count formula follows by placing that singleton at either endpoint (one path each) or internally (choose nonempty subsets of both other blocks; the complementary pieces have unique transitive orders). The numbers increase strictly as b increases up to floor((n−1)/2), since 2^(n−1−b)+2^b decreases strictly until balanced. Each is <2^(n−1), so no other strong local board can share or interpolate any of them. The twisted-necklace classification also gives the two distinct cyclic block orders when all sizes differ (rotations do not exchange them); equal sizes allow the reflected order to be a rotation.

## Finite base and independent replay

The six-site two base boards have words 001010 and 001100 (read least-bit first or reverse, which does not change H); their counts 41 and 45 follow from the exact path recurrence
```
D[{v},v]=1,
D[S,v]=sum_{u in S\{v},u→v} D[S\{v},u],
H=sum_v D[V,v].
```
For n=5 the alternating word gives 15. Independently enumerated all 388 twisted-necklace classes over orders 3..12; every ladder value, the isolation and both lower bounds pass. Lowest counts outside ladder at 5..12: 15,41,105,269,705,1901,5265,14909. These are finite minima, not an asserted formula for that next sector. The all-order theorem only depends on the three finite bases.

A reference exact base checker:
```python
def H(w):
    n=len(w);D={}
    for s in range(1,1<<n):
        for v in range(n):
            if not s>>v&1:continue
            m=s^(1<<v)
            D[s,v]=sum(D[m,u] for u in range(n) if m>>u&1
                 and ((u<v)==(w[u]==w[v]))) if m else 1
    return sum(D[(1<<n)-1,v] for v in range(n))
assert H('01010')==15
assert H('001010')==41
assert H('001100')==45
```

## Scope and archive links

This gives an all-order sparse initial spectrum in the locally transitive subclass only. The gap H_1→H_2 is 2^(n−3)−2. The last singleton ladder rung is within O(2^(n/2)) of half of 2^n, and the entire next sector is bounded away by a linear-in-2^n gap. It does not prove missing H values in ordinary tournaments. [Odd winding chart](https://github.com/eliottcassidy2000/each-problem/commit/c96153f29f21ae76862cb1d6166282efdc38ce0c) retains run order; [clean deletion window](https://github.com/eliottcassidy2000/each-problem/commit/aa942da975c863e06db10e51b6e30e4f78238be0) retains structural boundaries; [SCC gap kernel](https://github.com/eliottcassidy2000/proven-conjectures/commit/e9313c670d6843643acbe612fbc01abead49949b) separates restricted and general spectra. The archive's social negotiation interpretation does not identify proof dynamics with a tournament automatically; here deletion literally lowers the run hierarchy without losing the induction sector.
