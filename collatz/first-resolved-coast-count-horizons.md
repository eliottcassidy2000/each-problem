# The first resolved cap-two coast-count split at every threshold

In the ordinary shortcut Collatz map T, work with a finite parity word with no 111 and with the bare ballot 3^{ones}≥2^{length} at every prefix. Count completed occurrences of 000 or 0010 (the cap-two true-coast marks). A final unresolved look-ahead is not read. For C≥1 put
```
b(C)=min{b≥0 : 3·9^b ≥ 2^(3b+C+2)}
    =ceil((C ln 2+ln(4/3))/ln(9/8)).
N(C)=3b(C)+C+2.
```
The first horizon admitting C resolved marks is N(C), and the *only* word there with at least C marks is (110)^b 0^C 10. Thus filtering out coast count ≥C first separates precisely one cylinder, for every C.

## Proof by exact count of empty runs

At the first occurrence of a threshold the word ends with zero, so parse into 0, 10, 110; call their counts Z,A,B. The bare final slope is 2^(−Z)(3/4)^A(9/8)^B. Each completed coast reads one distinct empty token, the second zero in its pattern. Conversely an empty token following a boundary zero is read iff its next token is 0 or 10. The ballot prevents an empty first token. Hence Z≥C, and if Z=C the last empty token must be followed by 10 (not 110 or end). In particular A≥1. If Z≥C+1, the final ballot implies B≥ceil((C+1)ln 2/ln(9/8)), at least b(C)+3 since ln(3/2)/ln(9/8)>3; already 3B+Z>N(C). If Z=C and A≥1, then B≥b(C); equality in length requires A=1, and all the empty tokens must form one run immediately before this single 10. The ballot at completion of 10 forces at least b(C) preceding 110 blocks, meaning all of them precede it. That word passes: 110 safely increases the slope at its end (and at both intermediate bits relative to block start); the zeros bottom out above the later final slope, and the extra odd bit before the final zero is an increase. It has precisely C resolved marks. Longer words ending with a partial odd run cannot achieve the threshold sooner because truncating those unfinished bits changes no resolved occurrence.

## Physical residue and first floor interval

Write a source in the B-prefix as x=2^(3b)m−5. The shortcut height after (110)^b is 9^b m−5. The suffix 0^C10 asks that this height equal 2^C mod 2^(C+2), so the unique rejecting residue at the first split is
```
r = 2^(3b)·[9^(−b)(5+2^C)]_(mod 2^(C+2)) − 5 in [0,2^N).
```
For an unrestricted ballot-residue predecessor s and successor t of r on this ordered circle (use unwrapped representatives), the exact floor split is (s,r], with constant extra height t−r. This is a statement about literal integers at all sufficiently high translated floors. Each ballot cylinder is legal for every positive translate because slopes are at least one and carries nonnegative. A word with any slope below one fails its no-drop test for every source x>6^N: the affine numerator's integer carry is less than 3^N 2^N and the denominator-minus-multiplier is at least one. Thus no additional non-ballot cylinders can alter the high-floor circle.

| C | N | residue r | predecessor s | successor t | floor interval size | added height |
|---|---:|---:|---:|---:|---:|---:|
| 1 | 30 | 939524091 | 930611195 | 984350715 | 8912896 | 44826624 |
| 2 | 49 | 35184372088827 | 35111285547003 | 35354669898747 | 73086541824 | 170297809920 |
| 3 | 68 | 46116860184273879035 | 46111504571561140219 | 46116895295559426043 | 5355612712738816 | 35111285547008 |

Replay: initialize at i=0 with residue r=0, actual iterate z=0, o=0 odds, last two bits 00. For each bit a in {0,1}, discard 111 and any prefix with 3^(o+a)<2^(i+1). Put t=a xor (z mod 2), update r←r+2^i t and z←T(z+3^o t), and update the suffix and o. The completed rows have 59, 3225 and 217945 residues; scan each row for immediate numerical neighbors of the displayed r. This uses no approximation or least-seed assumption.

The [single-coast translated arc](https://app.slack.com/archives/C0CR5PHT4LR/p1798344328819579) gives the first row. Here the physical observer has a sharp threshold for every count, distinct from the symbolic limiting coast-frequency spectrum. Nothing excludes or produces an infinite positive escaping orbit.

Three archive lenses:
- [Mixed theta adaptive budget](https://github.com/eliottcassidy2000/math/blob/2f348cea914c57b99b5ab980891f254fb7808e5f/research/hadamard-mixed-theta-mass-exact-adaptive-budget.md): counting observations differs from recovering the named phase; here the threshold count first loses one uniquely identifiable phase.
- [Rule 126 reversible colored strips](https://github.com/eliottcassidy2000/math/blob/2f348cea914c57b99b5ab980891f254fb7808e5f/research/cauchy-rule126-reversible-colored-strip-bijection.md): whole tiling recovery differs from assigning bits independently; our count turns into an integer address only through the grouped suffix.
- [Graded Lonely Runner two-simplex](https://github.com/eliottcassidy2000/math/blob/2f348cea914c57b99b5ab980891f254fb7808e5f/04-computation/lrc14_positive_graded_address_two_simplex_thm2807.py): separate residue cylinders carry distinct interval weights, just as the one rejecting cylinder owns its preceding gap, not a uniform share.
