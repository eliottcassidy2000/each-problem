# A 29-operator modulo-27 unary bank still finishes at order 23

Keep only the following zero-based indices from the [literal 120-quotient bank and replay](https://github.com/eliottcassidy2000/each-problem/commit/77a448deae485d4f728ffd6674626653ccc05a3f). Each row is independently sufficient and uses no ordinal join, no binary constructor, and no nonstrong intermediate after the singleton. Costs are the exact maximum of minimum orders within the indicated bank.

| Operators | Maximum order | Indices |
|---:|---:|---|
| 29 | 23 | 1, 2, 3, 5, 8, 10, 13, 14, 21, 23, 26, 27, 29, 41, 44, 48, 49, 53, 63, 67, 68, 72, 80, 81, 97, 101, 105, 111, 113 |
| 21 | 25 | 1, 2, 3, 8, 10, 13, 14, 23, 26, 27, 29, 41, 53, 63, 67, 68, 72, 81, 101, 111, 113 |
| 19 | 27 | 1, 2, 3, 8, 14, 23, 26, 27, 29, 41, 53, 63, 67, 68, 72, 81, 101, 111, 113 |
| 18 | 29 | 1, 2, 3, 8, 14, 26, 27, 29, 41, 53, 63, 67, 68, 72, 81, 101, 111, 113 |

Replay: in the cited code replace the final indices by each row; the result has 2187 even and 6561 odd states every time. The even jet (23,26,9,11,20,9,17,5) remains reachable on six vertices in every bank and the common first index 1 inflates it to the singleton jet on a strong nine-vertex board. No minimality claim. The shorter 12-quotient grammar in the discussion is a separate size/description-length point; these banks retain the low-order side of that trade.
