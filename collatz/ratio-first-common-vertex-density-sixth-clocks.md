# Fresh unit mergers *at* the ratio stop on a density-one-sixth family of clocks

The [first fixed-clock pair](https://github.com/eliottcassidy2000/each-problem/commit/48559db9c79cf5793dd0649b9bff915b81d2fa4f) has another continuation. Instead of extending the common suffix, extend **before** the merge. The following explicit family occupies exactly one sixth of shortcut lengths asymptotically. This is a lower bound for the set of all lengths admitting a fresh pair, not an upper bound and not the density among starts.

Let P=3^20, C=18417798613. Take any r≥1 such that

    s ≡ (P+C) 2^(−31−r) mod 3P,
    2P < s < 4P,    s ≡ ±1 mod 12.

The interval determines at most one lift. Set x=(2^(31+r)s−C)/P. Under shortcut Collatz the two roots x,x+4 are units modulo six, and at the no-drop ratio stop they have the same clock (N,m)=(33+r,21+r) and the same landing. Their traced segments through that time have **no other common vertex**, even if the two visits are allowed at different times. For example r=4 gives 131222043643 and 131222043647 first meeting at 808962379895 after 37 shortcuts.

## Exact continuation

Reduce the stated formula modulo 3 and modulo 2^31. We obtain x≡1 mod 3 and x≡15257926651 mod 2^31 (the latter follows also by direct substitution of the base pair). Thus the two old 31-step prefixes apply. Their states are z,3z+2 where

    z+1=(P x+C)/2^31=2^r s.

Indeed for the base pair they are 24773693017 and 74321079053 with 20 and 21 odd steps, respectively. Adding 2^31 t to the inputs adds P t and 3P t to these. The initial prefixes have all nonempty multipliers >1, as in the base proof.

Because P+C≡1 mod 3, s≡(−1)^(r+1) mod 3. The mod-12 test makes the same sign hold mod 4. In particular 3^r s≡3 mod 4. For r steps both sites take the odd branch, retaining the relation (u,3u+2). They end at A=3^r s−1 ≡2 mod 4 and 3A+2. The next steps are even-even, then odd-even, giving distinct incoming sites A/2 and 3A/2+1 and the common landing Y=(3A+2)/4. Each word has 21+r odd letters.

For r≥100, x>2^(N−1) and x+4<2^N−N by the integer margins s−2P,4P−s≥1. The slope through every nonempty prefix exceeds one: after 31 steps it is at least P/2^31>1, and the r further odd steps more than pay for both last steps. Thus no drop occurs and the normalized carry at every prefix is bounded by N/3. The ratio at time i is 2^i/(start+carry), so the stated stopping time is exact.

To check asynchronous intersections it suffices to show that Y has not occurred earlier on either path. Otherwise phrased: any common vertex at unequal times would make Y occur early on one of the two paths; a synchronous meeting before the end contradicts the distinct final parents. For r≥100, Y exceeds the full first 31 steps by the crude bound 2^31(x+4) and the subsequent gain ≥(3/2)^r/4. Write D=A+1. Earlier levels of the paired runs are

    (2/3)^j D−1,    3(2/3)^j D−1,    0≤j≤r.

The landing is (3D−1)/4. On the left it lies strictly between j=0 and 1. On the right it lies strictly between j=3 and 4. Neither last parent equals Y. The short r cases are covered by the following exact replay.

## Frequency

Two generates all 2P units mod 3P since v₃(4^(3^j)−1)=j+1 by cubing. Thus r traverses the unit residues once per 2P. As P≡9 mod 12, precisely P/3 integers in (2P,4P) are ±1 mod 12. This is a proportion 1/6 and shifting r by 33 leaves the density unchanged.

```python
P,C=3**20,18417798613
for r in range(1,100):
    s=(P+C)*pow(2,-r-31,3*P)%(3*P)
    if s<2*P: s+=3*P
    if s>=4*P or s%12 not in (1,11): continue
    x=(2**(31+r)*s-C)//P
    def path(b):
        z=b
        L=[z]
        m=0
        for _ in range(33+r):
            assert z>3**m
            m+=z%2
            z=(3*z+1)//2 if z%2 else z//2
            assert z>b
            L.append(z)
        assert m==21+r and z<=3**m
        return L
    U,V=path(x),path(x+4)
    assert U[-1]==V[-1] and set(U)&set(V)=={U[-1]}
```

This does not assert that x is a canonical least owner or exclude a meeting with a third root.
