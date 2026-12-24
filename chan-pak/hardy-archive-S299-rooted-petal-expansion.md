# S299: exact rooted petal expansion and factorial visibility cutoff

Source [S299 three and two holes](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session299_three_and_two_holes_20261113/README.md). The archive identifies two-slot words with one cycle through a root and bounds higher slots by matching counts. Here the higher coefficients admit an exact weighted cycle-*packing* formula, giving a stronger factorial observer cutoff.

Let T be a tournament with named root v, and let a_k be the registered repeated-root-slot count used in uniform substitution. Let S be its strong component containing v and P the product of the other component Hamilton counts (empty product 1). A petal is a directed simple cycle through v, with v as the specified start and end. A family E of r petals is unordered, with pairwise disjoint vertices off v. Let S_E delete from S all their off-root vertices, retaining v.

## Exact expansion
```
a_(r+1) = P * r! * sum_{E: |E|=r} H(S_E).
```
Every repeated-slot word has precisely r internal excursions, each of which closes a directed simple cycle at v (there are no 2-cycles). Their disjointness follows from usage of exterior vertices once each. Erase the excursions and identify all slots: the prefix and suffix are precisely a Hamilton path of S_E with its single occurrence of v, along with independent paths of all other strong components. Conversely, take any such path, any unordered family of disjoint petals, and any ordering of the r petals. Replace the occurrence of v with the ordered excursions interleaved between root slots. All boundary orientations are those of the same root. This is inverse, including empty prefix or suffix. For r=0 it gives a_1=H(T). Unlike the matching lower bound, this counts all long excursions and all fringe arrangements.

Since every tournament has an odd Hamilton count (Rédei parity, as used in the archive), for b_r=a_(r+1)/(P*r!) we have
```
b_r mod 2 = number of disjoint r-petal families mod 2.
```
Thus actual uniform triangle surplus H(T[v←C3])−3H(T)=6(a_2+a_3) satisfies
```
surplus/(6P) mod 2 = number of simple directed cycles through v mod 2.
```
In particular the normalized nonzero surplus has exactly one factor 2 iff that cycle count is odd; an even count forces divisibility by 12 after dividing by P. The higher-return sector cannot cancel a single-petal parity bit. This is not an unmarked converse or an arithmetic creation of a prime H.

## Higher prime observer cutoff
For every nonempty module C, ordered nonempty path-cover count F_k(C) is divisible by k!, by free reordering of the k disjoint nonempty paths. The exact expansion therefore yields
```
H(T[v←C]) / P = sum_{r>=0} r! (r+1)! b_r f_(r+1)(C),
f_k=F_k/k!.
```
Modulo p^e, all sectors with v_p(r!)+v_p((r+1)!)≥e disappear, independently of the module's size or shape. This is a sufficient universal terminal cutoff, not the claim that every earlier coefficient can be recovered or realized independently. At modulus 8, only r=0,1,2 survive (valuations 0,1,2; r=3 valuation4). At modulus 27 only r=0,1,2,3,4 survive (r=5 valuation3). This is sharper than truncating by the path-cover factorial alone. In particular for TT_m the coefficients f_k are Stirling numbers S(m,k); the same two-factor cutoff applies to every clone length.

## Exact replay
All labeled tournaments on 3 through 6 vertices, root 0: independent repeated-slot DP compared to the petal expansion in k=1,2,3, totaling 101,592 checks. For n=3,4,5,6 the numbers with a_2 odd were 2,24,400,14400 respectively, with no parity discrepancy (a_3 even). The actual proof covers arbitrary size and sector.

Old roots: S197 matching support and minimum ternary cloning clock; S293 weighted context ideals, where the new factor is a repeated-root *exterior* symmetry; S290 Catalan inverse ballot-triangle error, where factorial normalization controls a different receiver. Fermat S6058 interleaving creates genuine named mixed switches; here excursion interleaving is exact but factors as the free ordering of petals, so it cannot improve the p-adic visibility cutoff. Chan–Pak remains open.
