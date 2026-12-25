# S111 transfer: prime ramified bank Burnside count from ideal intervals

2026-12-25 · 311/5415 chronological receipt · index 4956 · [pinned S111](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session111_scale_connections_20261030/README.md).

## Result
The [archived unrestricted shared-quotient recurrence](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session111_scale_connections_20261030/BANK_RECURRENCE.md) can include *all proper ideal cuts* without enumerating bank masks. The following counts prime invariant Cayley tournaments modulo the specified Sylow-p subgroup, not full graph-isomorphism classes.

Let v_p(c²+4)=1, p odd, k>=2, delta²=c²+4, g=mu^4 and R=Z_p[delta]/(p^k). As in S111 let O=C_(p^(k-1)) × C_p act by scale (1+p)^a and alpha^b, alpha(delta)=(1+p^(k-1))delta. Set n=p^(k-1), h=(p-1)/2. On every valuation interval delta^u/delta^v, 0<=u<v<=2k, its exact fixed binary-bank count at w=(a,b) is T_w(u,v)=2^C_w(u,v), where

$$
 C_w(u,v)=h\sum_{d=u}^{v-1}
 \gcd\left(a+d(n/p)b,\ p^{\lceil(v-d)/2\rceil-1}\right).
$$

The fixed prime count is given by the triangular recurrence

$$P_w(0,v)=T_w(0,v)-\sum_{u=1}^{v-1}P_w(0,u)T_w(u,v).$$

More generally replace 0 by any lower endpoint. The prime orbit count at level k is

$$ \frac{1}{p^k}\sum_{a=0}^{n-1}\sum_{b=0}^{p-1}P_{(a,b)}(0,2k). $$

At p=5,k=2 the labeled prime count is 16,646,400 and the Sylow orbit count is 665,856 (the archive's separate full-affine 83,232 is different). At p=5,k=3 the four fixed-prime counts and multiplicities are
- 21,267,647,932,558,502,850,733,461,135,840,768,000 (1);
- 19,267,255,250,108,083,754,496,000 (8);
- 17,454,749,184,000 (16);
- 0 (100).
The specified Sylow orbit count is 170141183461701127141876840654909440. At length v=5 (order3125), the scalar a=5,b=0 fixes exactly17,045,913,600 prime states, independently reproducing the archived hostile control.

## Proof of interval action
Use the simple ramified DVR valuation. Identify layer d mod delta^v with delta^d times a unit mod delta^(v-d). In the quotient by the clock g, its scalar coordinate has length p^ceil((v-d)/2)-1 in exponent notation, i.e. the group order L_d=p^(ceil((v-d)/2)-1), with (p-1)/2 copies after antipodal pairing. This is the archive's unit decomposition: units split into scalar units and clock powers, and a nontrivial scalar and clock displacement have respectively even and odd uniformizer valuation, so their quotient orders are exact. The action alpha on the unit part changes it by a clock displacement at the top socle, or trivially modulo the interval; on delta^d it multiplies by (1+n)^d. Since (1+p)^(n/p)=1+n mod p^k by binomial lifting, the resulting translation is a+d(n/p)b mod L_d. Counting cycles of a translation proves the gcd formula. Odd-order actions cannot reverse an antipodal pair in its stabilizer; choose an invariant orientation reference on each component. Binary orientations fixed by w therefore number 2 per coordinate cycle.

## Proof of cut recurrence
A Cayley tournament on an odd nontrivial abelian group is strong by vertex transitivity. In a composite strong tournament the maximal proper modules form the canonical partition. Translations make the block containing zero a subgroup, and g preserves it. Here g-1=a0+a1 delta with a1 a unit (a1=c(c²+2)/2), so g-invariance implies delta-invariance. The subgroup is an ideal of the cyclic interval module, hence precisely one valuation cut. Conversely a cut is a module partition exactly when the signs outside the ideal descend to the quotient. Its inner signs and quotient signs are arbitrary compatible invariant banks, independently.

For a state on interval [0,v), take its *smallest* proper module cut u (largest subgroup). Its outer quotient on [0,u) has no proper cut: a smaller quotient cut would lift to a smaller cut upstairs. Conversely composing a prime outer quotient of [0,u) and any inner state on [u,v) gives the unique state with smallest cut u. Any fixed state under w restricts to fixed states on both intervals because w preserves every ideal. Conversely fixed factors compose to a fixed state. Thus the composite states partition disjointly by u, giving the displayed subtraction. This is not merely applying a scalar Möbius function after orbit averaging; it performs the cut separation for every group element first. Burnside proves the last formula.

The same combinatorial recurrence for Q=2^r counts r simultaneous named orientations with no common module cut, if using the joint coherent fixed gauge on complete ideal chains; it does not require every coordinate tournament to be prime. Binary case is the theorem above.

## Controls and scope
Independent literal delta-basis orbit enumeration checked every interval action for (p,c,k)=(5,1,2),(5,1,3),(13,3,2): 4,565 exact cycle-count equalities. Integer recurrence and divisibility checks also performed at (5,4),(17,2). Data:

```json
[
  {
    "p": 5,
    "k": 2,
    "labelled": "16646400",
    "orbits": "665856",
    "stabilizer_fixed_hist": {
      "0": 24,
      "16646400": 1
    }
  },
  {
    "p": 5,
    "k": 3,
    "labelled": "21267647932558502850733461135840768000",
    "orbits": "170141183461701127141876840654909440",
    "stabilizer_fixed_hist": {
      "0": 100,
      "21267647932558502850733461135840768000": 1,
      "19267255250108083754496000": 8,
      "17454749184000": 16
    }
  },
  {
    "p": 5,
    "k": 4,
    "labelled": "69617318994479297159441705409245167921344429126717528237597542082203295397773796986898175628062202930410290211569115918032995544851469601063214901317412461859228219125943627432769617920000",
    "orbits": "111387710391166875455106728654792268674151086602748045180156621865464096797439890552054185661026259971064358811571632601935818097305548065374777871099556191066413973476431056549665832960",
    "stabilizer_fixed_hist": {
      "0": 500,
      "69617318994479297159441705409245167921344429126717528237597542082203295397773796986898175628062202930410290211569115918032995544851469601063214901317412461859228219125943627432769617920000": 1,
      "43322963970637578266826016961301259901193938116755707894307218191452411261346009053844812471033200301919196498464909358530560000": 8,
      "18302074701742080000": 100,
      "26959946667150448232724406851252618247179072545187991010358067200000": 16
    }
  },
  {
    "p": 13,
    "k": 2,
    "labelled": "374144419156711147059984860850339924356731659878400",
    "orbits": "2213872302702432822840147105623313161874151833600",
    "stabilizer_fixed_hist": {
      "0": 168,
      "374144419156711147059984860850339924356731659878400": 1
    }
  },
  {
    "p": 17,
    "k": 2,
    "labelled": "497323236409786642155382248146820840097533147522685911604056607227726930973225805414400",
    "orbits": "1720841648476770388080907433033982145666204662708255749495005561341615678108047769600",
    "stabilizer_fixed_hist": {
      "0": 288,
      "497323236409786642155382248146820840097533147522685911604056607227726930973225805414400": 1
    }
  }
]
```
The [old prime full-affine and order3125 scalar checks](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session110_overnight_20261030/CHECKPOINT_02.md) are recovered at the appropriate group and interval. The three separate historical lenses are the [25/200 vs 100/50 sign kernel](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session111_scale_connections_20261030/SIGN_QUOTIENT.md), [shared residue action](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session111_scale_connections_20261030/ACTION_CARRIERS.md), and [cancellation depth in diagonal gaps](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session111_scale_connections_20261030/CANCELLATION.md). The peer's [low-cycle SCC classification](https://github.com/eliottcassidy2000/each-problem/commit/7a099a139aedcd7520ed0a1f41f029a50b392faa) separates atoms before composition too. Deeper discriminant h>=2 gives a non-chain ideal lattice and is not covered. No full graph transporter or Collatz proof is asserted.
