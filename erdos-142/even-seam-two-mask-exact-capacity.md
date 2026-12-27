# Even-seam two-mask capacity and the first strict gain

The [all-period ceiling at odd lower seams](https://github.com/eliottcassidy2000/each-problem/commit/02a1d3817a036d2b4f331fe211a4401353eebfe0) fails at the even seam 16. There is also an exact structural formula for period 2 at **every** seam. The gain is against the cyclic product on the *same lower carrier*, not against an unrestricted interval extremum.

Let (A\subseteq[0,m)) be linearly 3-AP-free. A **wrapped triple** is (x,y,z\in A) with (x+z-2y=\pm m). Repeated lower endpoints count: they can lift to distinct physical endpoints. Write (c(A;m)) for the largest subset containing no wrapped triple. A mask (S_a\subseteq\mathbb Z/2) selects upper parity for the lower digit (a), and is robust if the product is 3-AP-free for every linearly 3-AP-free upper carrier.

Given (D\subseteq A), let (E(D)) be the set of labels occurring as endpoints of wrapped triples entirely in (D). Then the optimum is
[
 F_A(2)=\max_{D\subseteq A}(2|D|-|E(D)|).
]
In fact if (D) is the support of the masks and one endpoint of a wrapped triple in (D) permits both bits, choose that bit opposite the other endpoint's. Pick any permitted middle bit. The parity condition for the upper equation (u+w-2v=\mp1) is now met. For concreteness take (v) any large nonnegative integer of the chosen parity, choose (u\) of its prescribed parity, and put (w=2v-u\mp1). Taking (v) large and (u) near (v) but distinct from (v,w) gives three nonnegative upper integers. They are AP-free: they do not form an AP centered at (v) because the discrepancy is (pm1), and an AP centered at a different point would force (3(u-v)=\pm1) or (3(w-v)=\pm1). This applies even when the lower endpoints coincide (the upper endpoints have opposite parity). Conversely give the singleton even bit to every label in (E(D)), both bits to every label in (D\setminus E(D)), and neither bit elsewhere. No wrap lifts as the endpoint sum is even. A nonwrap AP would force either an ordinary lower AP or an AP entirely in one upper fiber.

## First strict gain

At (m=16), take (A=\{0,1,3,4,11,13\}). The wrapped triples, notation (left, middle, right), are exactly
[
 (3,11,3),\quad (3,0,13),\quad(11,3,11),\quad(11,4,13).
]
The first and third require dropping 3 or 11. Dropping only 3 leaves the last triple, and dropping only 11 leaves the second. Dropping both works, so (c(A;16)=4). On all six supported labels, the endpoint set is (\{3,11,13\}), hence the formula gives mass 9. A smaller support cannot beat 9: size at most four gives at most eight; size five must contain a wrap, hence loses at least one. In particular the two physical rows of heights 0 and 1 give the nine-point 3-AP-free set (A\cup\{16,17,20\}\) in ([0,32)). For every even (Q), pulling the masks back along the parity map gives mass (9Q/2>4Q).

The following complete replay excludes every smaller even seam for period 2; no parser or optimization tolerances are needed. It computes the two optima for every ordinary AP-free carrier and records the first strict gain:
```python
for m in range(2, 17, 2):
    ordinary, wrap = set(), []
    for x in range(m):
        for z in range(x, m):
            for y in range(m):
                t = (1 << x) | (1 << y) | (1 << z)
                d = x + z - 2*y
                if x < z and d == 0:
                    ordinary.add(t)
                if abs(d) == m:
                    wrap.append((t, (1 << x) | (1 << z)))
    bad = []
    for A in range(1 << m):
        if any(A & t == t for t in ordinary):
            continue
        F = c = 0
        D = A
        while True:
            end = 0
            for t, e in wrap:
                if D & t == t:
                    end |= e
            k = D.bit_count()
            if not end:
                c = max(c, k)
            F = max(F, 2*k - end.bit_count())
            if D == 0:
                break
            D = (D-1) & A
        if F > 2*c:
            bad.append(A)
    assert bool(bad) == (m == 16)
    if m == 16:
        assert 10267 in bad
```

The gain persists in arbitrarily large lower moduli without dilation alone. For odd (M) and cyclically 3-AP-free (B\subseteq[0,M)), take lower modulus (16M) and lower digits (Ma+b) with (a\in A,b\in B). Reducing a wrapped or literal triple modulo (M) forces all three (b)'s equal: if two coincide, invertibility of 2 gives the third; otherwise cyclic AP-freeness applies. Thus there are (|B|) independent copies with (F(2)=9|B|), (c=4|B|). This comparison does not certify near-extremality or control either signed mean.

## Archive lenses

- [Comb containment versus a small essential region](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L3260-L3267): the exact positions of endpoints, rather than the number of wraps, determine which masks can be doubled.
- [Compressed blockers versus translate escape](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L26770-L26777): the old odd-seam compression cannot be used unchanged at even seams.
- [Live-depth quotient before analytic decorrelation](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L52470-L52477): support-local endpoint visibility is an exact finite quotient, without claiming an analytic transfer.
