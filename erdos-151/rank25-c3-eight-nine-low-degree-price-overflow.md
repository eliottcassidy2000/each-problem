# Eight and nine named cuts can overcharge at folded degree two

The [short seven-name argument](https://github.com/eliottcassidy2000/each-problem/commit/7d1690966fcaed655421496b63ea2228161b20ed) proves strict off-name price <1. That analytic conclusion is false at eight and nine, even with positive harmonic coefficients and a literal edge-disjoint matching on one representative of each name. These are not complete twelve-menu covers.

Use bit masks on sites 0 through 11, names up to complement, and [60,-10,4,-3,4,-10,60] for the kernel at overlap 0 through 6. The off-name test mask is 63 in both examples, with kernel value +4 to every named mask. Use Gx=60 times the all-ones vector.

## Eight names

Masks in order: 373, 629, 821, 1191, 1203, 2205, 2889, 3101. The near graph is 2K3 + K2; every other off-diagonal is -3. Six triangle weights are 240/103; both edge weights are 210/103. The two row equations are 34u-6v=60 and -18u+50v=60 (a triangle row has two near triangle neighbors and three far ones). Thus the price at 63 is (6u+2v)/15 = **124/103**.

Named physical matchings in the same order:
```
373: 0-2 4-5 6-8
629: 0-4 2-5 6-9
821: 0-5 2-4 8-9
1191: 0-1 2-7 5-10
1203: 0-7 1-5 4-10
2205: 0-3 2-11 4-7
2889: 0-6 3-8 9-11
3101: 0-10 2-3 4-11
```

## Nine names

Masks: 1111, 1117, 1141, 1937, 2501, 2757, 2885, 3473, 3729. There are three near triangles: by 1-based index, {1,2,3}, {4,8,9}, {5,6,7}. All other pairs are -3 except {5,8} and {6,9}, where they are +4. The weight numerator vector with common denominator 929 is (2370,2370,2370,2310,2100,2100,2310,2100,2100). Multiplying G by this integer vector gives 55740 at each row. Thus the price at 63 is **1342/929**.

```
1111: 0-1 2-4 6-10
1117: 0-2 3-6 4-10
1141: 0-4 2-6 5-10
1937: 0-7 4-8 9-10
2501: 0-6 2-7 8-11
2757: 0-9 2-11 6-7
2885: 0-8 2-9 6-11
3473: 0-10 4-11 7-8
3729: 0-11 4-9 7-10
```

To replay, check each mask and its representative support; the given matchings use respectively 24 and 27 distinct physical edges. The matrix is strictly diagonally dominant in each case and the displayed vectors solve the unique harmonic equations. Off-name prices are normalized by 60. Neither bank has been asserted to complete to twelve menus of the required C=3 type; in particular these do not contradict the Erdős #151 conjecture or the seven-name exclusion. They show that the sort of positivity-plus-strict-localization argument used at seven needs a further physical condition at eight and nine.

Mechanism links: [principal paths](https://github.com/eliottcassidy2000/math/commit/1f59048a8255dcf3cd1959aeb40ff839cc37979c) preserve a named spine rather than its total; [zero-loss flip census](https://github.com/eliottcassidy2000/math/commit/c38103dccdb333fe2a03f192ff855a203056cd95) separates a price equality from literal edge motion; [shadow-or-loose correction](https://github.com/eliottcassidy2000/math/commit/9fa4a94ab9a22f92b8b7f3082ed73699bd1c7d83) suggests splitting by overcharge rather than presupposing one regime.
