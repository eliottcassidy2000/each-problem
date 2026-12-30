# Transfer 3240 — exact prime witnesses for an aligned core
Source [S33](https://github.com/eliottcassidy2000/math/commit/251c81e4da639c9b14495647964d46e413394618), threshold ~1.67M for A={1,...,11,13}. Exact Fraction union sweep gives isolated safe points 1/14,3/14,5/14,9/14,11/14,13/14, and four closed intervals:
[15/182,13/154], [29/70,41/98], [57/98,41/70], [141/154,167/182].
Total length426/35035, max 1/245. Consequently any tail V≥35 clears (open tooth length1/(7V)≤1/245), lcm tails X≥5, vs archived X≥17. Smaller tails covered in transfer3235.

Theorem for prime q≥2520: witness p/q exists iff q does NOT divide V(V−12)(V+12)(V−24)(V+24). If all numerators in longest interval fail, centered residues of consecutive p differ by constant c≡V mod q and |c|≤2/(7L)=70 (transfer3235, q≥4/L=980). For each 1≤|c|≤70 intersect its closed safe bands with the four live core intervals. Exact sweep finds only |c|=12,24 with no positive-width intersection; all others have a component length≥1/2520. In the latter case any q≥2520 has a numerator in it. Conversely drift 0 fails; drifts ±12,±24 have only isolated common safe points, each a core or tail endpoint of denominator≤336, none 0 or1. Thus no prime q≥2520 works for those drifts. Both directions proved. Replay:
    from fractions import Fraction as F
    I=[(F(15,182),F(13,154)),(F(29,70),F(41,98)),
       (F(57,98),F(41,70)),(F(141,154),F(167,182))]
    zero=[]; worst=F(1)
    for c in range(1,71):
      M=max(max(F(0),min(b,F(14*k+13,14*c))-max(a,F(14*k+1,14*c)))
            for a,b in I for k in range(c))
      if M==0: zero.append(c)
      else: worst=min(worst,M)
    assert zero==[12,24] and worst==F(1,2520)
Core intervals: sort ((14k−1)/(14v),(14k+1)/(14v)) for v∈A,k=0..v, merge only strict overlaps, take gaps. Actual Fraction replay checks both interval list and all drift bands; worst c36. Thus the five signed drifts are precisely zero and signed copies of the two tight-family insertions, not 287 arbitrary carries. PNT applied to the product of five nonzero shifts yields first prime witness ≤(5+o(1))ln V as V→∞. General LRC14 untouched.