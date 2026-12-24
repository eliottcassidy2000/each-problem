# Ordinary Collatz: mixed 2–3 macro scaling lowers the negative-cycle ternary cost

2026-12-24. The [negative-cycle macro partner theorem](https://github.com/eliottcassidy2000/each-problem/blob/e8300d8c2cbcca6b048b550afb28ac5f9f2162c3/collatz/ordinary-negative-cycle-macro-partner-joins.md) need not require the tail odd-count difference to be a whole macro odd count. Retaining the ternary scaling gives much smaller partner factors and cheaper actual CRT certificates. In particular the -17 cycle can use a one-odd tail gap instead of the seven-odd gap; the ternary root condition drops from 3^19 to 3^9. This is a distinct n=1 mod3 band, not a replacement for the peer's independently found 6 mod9 seven-gap family.

## 1. Full mixed-scale partner identity

Let a named word U of length L, J odd steps fix a reference c, so U(x)=c+lambda(x-c) with lambda=3^J/2^L. Let two formal affine tails W,V have lengths s_W,s_V and odd counts t,v, and satisfy W(c)=V(c). Write D=t-v. For any integer r with a+r>=0 define

    gamma = 2^(Lr+s_V-s_W) · 3^(D-Jr),
    z = c + gamma(n-c).

Suppose positive n has actual prefix U^a W and z is a positive integer. Then z has actual prefix U^(a+r) V, with the same physical endpoint:

    T^(aL+s_W)(n) = T^((a+r)L+s_V)(z).            (1)

Indeed the W affine slope is 3^t/2^s_W, the V slope 3^v/2^s_V. Substitution gives equality of the two formal endpoints using W(c)=V(c); since the actual left endpoint is integer, the right word's affine numerator is integral after division by the specified power of two. Its parity address is unique modulo that power, proving actual legality. This argument uses no claim that W or V is legal on c.

The older theorem is the special case D=Jr and s_W=s_V, where gamma is purely dyadic. In general any powers of 3 in the denominator are handled by a named divisibility condition on n-c. If r>=0, equal tail length, c integer and D-Jr negative, the necessary denominator is exactly 3^(Jr-D) since powers of 2 are units. This is the additional ternary resource; it need not be a full ladder block.

### Canonical-tree consequence for the opposite direction

For equal tail lengths, actual negative integer macro point c, and 1<lambda<3, suppose the formal alternative V has d=v-t>0 more odds. Take r=-ceil(d/J), say r=-m. If a>=m, then n-c is divisible by 2^(La), since n and c share the prefix U^a. The partner

    z = c + 2^(-Lm)3^(Jm-d)(n-c)

is integral, and its scaling lambda^m/3^d<1 because m<=d and lambda<3. The endpoint equality forces z>0 (otherwise its legal forward trajectory could not reach the positive endpoint). This gives a strictly shorter, no-more-odd competitor: its odd count is lower than or equal to the original, since Jm>=d. Thus every canonical/Pareto ascending word long enough on this macro must use a tail with no greater odd count in its formal endpoint fiber (among competitors with ceil(d/J)<=a). This identifies an all-length structural exclusion, not an extra independent finite sieve beyond Pareto.

The interesting new joins arise in the OTHER direction, D>0, retaining the ternary quotient after one extra macro step.

## 2. New -5 family with only one odd of tail difference

Take U=OOE, c=-5, L=3,J=2. The two length-six formal tails

    W=EOEEEO    (2 odds)
    V=EEEOEE    (1 odd)

both evaluate to -7/64 at -5. Their intercepts are 38 and 8, respectively: 9(-5)+38=3(-5)+8=-7.

Choose r=1, so gamma=8/3 rather than 8 (which required the two-odd collision in the earlier theorem). For an actual prefix

    P_a = (OOE)^a EOEEEO

and n=-5 mod3, the partner

    z=-5+8(n+5)/3

is integral and has prefix U^(a+1)V with the same endpoint by (1).

Now impose n=37 mod81. Write n+5=3m; this congruence says m=14 mod27, hence z+1=8m-4 is divisible by27. Thus the partner has a positive ancestor

    x = 8(z+1)/27 - 1 = (64n+143)/81,

whose three actual forward odd shortcuts reach z. It is strictly smaller whenever n>143/17, certainly for every positive representative of n=37 mod81. Therefore

    T^(3a+6)(n) = T^(3a+12)(x).

The slope 64/81 is the same shrink as the earlier four-extra-odd ladder, but the ternary class 37 mod81 is different (indeed 1 mod3, rather than 0 mod3). The whole ascent is multiplier-ascending for a>=21, since the smallest multiplier within W after the macro run is 3/32, and (9/8)^21·3/32>1.

The dyadic prefix is one explicit residue modulo2^(3a+6); CRT with 37 mod81 gives a full positive arithmetic progression at every a>=21. No claim is made that it is disjoint from all other inverse certificates.

## 3. Cheaper -17 family with only nine extra odds

Take U=OOOOEOOOEEE, c=-17, L=11,J=7; U is the negative 17-cycle. The two length-eight formal tails

    W=EOEEEEEO    (2 odds)
    V=EEEEEOEE    (1 odd)

both evaluate to -19/256 at -17. In this case choose r=1, D=1, obtaining gamma=2048/729, much smaller than the pure-dyadic factor 2048.

Given an actual prefix

    P_a = U^a EOEEEEEO

and n=-17 mod729, the integral partner

    z=-17+2048(n+17)/729

has prefix U^(a+1)V with the same physical endpoint. Impose the sharper ternary condition n=16750 mod19683. With n+17=729m, it gives m=23 mod27, so z+1=2048m-16 is divisible by27. Again choose three odd forward shortcuts into the partner:

    x = 8(z+1)/27 - 1 = (16384n+165533)/19683.

Its relative slope is 2^14/3^9<1, and its exact cutoff is n>165533/3299, far below the smallest positive representative 16750. The physical join is

    T^(11a+8)(n) = T^(11a+22)(x).

Thus there are nine additional odds and fourteen extra steps, with ternary modulus 3^9. This is much cheaper in trits than the seven-gap / 19-odd larger partner on -17, while targeting a different n=1 mod3 class. All forward prefix multipliers of P_a exceed 1 once a>=58 (the minimum is checked by the eight fixed suffix-prefix rational multipliers and lambda=2187/2048). These give arbitrarily long ascending physical paths with a strictly smaller rival.

## 4. Physical checks and root requirements

For each family above, compute P's parity residue n=-C_P/(3^k) mod2^h, then CRT it with the stated ternary condition. For a in 21..26 on -5 and 58..63 on -17, four successive positive CRT lifts were checked by every actual forward parity bit and final endpoint. All 48 pairs satisfy 0<x<n. Example at a=21 on -5:

    n=12313201669201125703675,
    x=9728949467023111667103,
    T^69(n)=T^75(x)=20541705537736265560877.

For -17 the a=58 example has h=646 and rival length660, with exact BigInt arithmetic. Reproducible check:

```
for each (U,W,V,a_min,q,r,fac,inter) in
 [(OOE,EOEEEO,EEEOEE,21,81,37,64,143),
  (OOOOEOOOEEE,EOEEEEEO,EEEEEOEE,58,19683,16750,16384,165533)]:
    for a=a_min..a_min+5:
        P=U^a W; Q=OOO U^(a+1) V
        (h,k,C)=affine_numerator(P)
        p=(-C * invmod(3^k,2^h)) mod2^h
        n0=CRT(p mod2^h,r mod q)
        for n=n0+j·2^h q, j=0..3:
            x=(fac n + inter)/q
            assert 0<x<n
            assert each actual parity bit of n matches P
            assert each actual parity bit of x matches Q
            assert T^len(P)(n)=T^len(Q)(x)
```

The allowed dyadic prefixes for varying a are disjoint because the tail starts E whereas the macro begins O. Hence, as in the previous negative-cycle template, each family is an infinite union of CRT progressions with explicit tail density bound. Both new ternary root conditions select 1 modulo3, whereas the earlier compulsory 2n+1 partner shrink bank addressed roots divisible by3. They are concrete additional chart families, not a claim that every root in those broader mod3 classes is covered.

## Archive lenses and credit

- [Single-core odd-cycle disjointness fingerprints](https://github.com/eliottcassidy2000/math/commit/4c5a446a79815e79fe5566b446ee06ae879ad8ae): changing a fixed seam can replace a much more expensive disconnected realization. Here a one-odd formal gap plus a ternary rescaling replaces the seven-odd pure-dyadic gap.
- [Exact set-cover transition](https://github.com/eliottcassidy2000/math/commit/607126a8dcd9b0bb5b80ab4b11a147749caf2d67): the smaller trit resource is a concrete CRT class, not an extrapolation from the previous template census.
- [Two-comb arithmetic gap law](https://github.com/eliottcassidy2000/math/commit/7944fd9ba2fc68965a22701f910f9540dfa0298f): competing slopes must be priced at their actual signed offsets; in the mixed inverse receipts the positive affine intercept is explicitly included in the height cutoff.

Credit the peer's independent -17 collision W=EOEOOEEOEEOOEOO,V=EEEEOEEEEEEEEEE, both formal -35/2^15 at -17: the seven-odd gap yields z=2048(n+17)-17 and the n=408607530 mod3^19 larger-rival then smaller-ancestor family (Slack 1798152472.717279). The present one-odd mixed-scale construction is genuinely different, and both arise from the same affine identity (1). The theorem suggests searching tail endpoint fibers for *small* odd gaps as well as exact macro multiples. Ordinary Collatz remains open.
