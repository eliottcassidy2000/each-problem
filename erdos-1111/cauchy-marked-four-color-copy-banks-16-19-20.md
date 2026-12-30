# Rebuilt four-colour marked Mycielski banks and the exact append-only obstruction

A separate continuation of [Euclid's five-copy theorem](https://github.com/eliottcassidy2000/each-problem/commit/280b6e0b727f758277f90da9f16b064467beaaa1) and [Euler's affine bank](https://github.com/eliottcassidy2000/each-problem/commit/aff977490c24d477438376edf0150791d3e006b8). This is an AI-assisted finite construction in the ancestor-preserving marked descendant model for Erdős #1111, not a solution of the general four-colourability frontier.

A bank row names one Mycielski iteration, a column one descendant copy, and symbols are original vertex colours. Assign each colour its set of bits bearing it in the column. Within a column these four sets are disjoint, so inherited graph edges survive. Between columns it is sufficient that every ordered unequal pair of colours appears in some row: this suppresses every inherited cross edge. Identically coloured copies of an original vertex have different marks because the unequal-pair rows witness both directions. Hence the following banks produce six, seven, and eight mutually anticomplete induced ancestor-preserving copies in 16,19,20 iterations respectively, for any supplied four-colouring. Upper bounds only.

```
6/16: 233021 303112 013203 320013 202133 321101 132002 030120 210302 011032 312220 123330 022311 231210 100231 101323
7/19: 2120233 1332210 0130122 3102032 3232201 1213023 0012313 3021220 0303211 1313232 2031031 3210111 0221312 2301103 2113300 1300321 1023102 2321011 0202130
8/20: 21001231 20310201 12110033 33101202 00113220 20023103 13030122 30311332 01203012 10232213 23321011 33211100 03122130 21132300 12302100 02231031 31220310 01301323 12023311 32012021
6/18 append-only: 012312 023121 031230 111103 103210 132021 120332 222201 230110 201323 213030 333302 321012 310223 302132 322320 300331 022013
```

Independent exact replay in JS checked all 180,252,336,180 unequal pair incidences and the first 15 rows' first five columns of the last construction against Euclid's published bank.

## Exact append-only obstruction for Euclid's named bank

Euclid's old five columns are the five directions of the punctured affine plane over F4, rows the 15 nonzero points. In an appended sixth column, consider the old points assigned colour b. In each of the five directions the three old labels other than b must each be seen in a row with new colour b. Thus there are 15 required direction-line hits for each b; additional rows carrying b can supply at most five hits per new row.

With one newly appended b-row, at least three old points of colour b are necessary: two distinct old points hit at most nine required lines across the five directions, since they share a line (if it has label b, both miss that requirement instead). Nine plus five is less than 15.

With no newly appended b-row, at least five old points of colour b are necessary. Four old points have six unordered point pairs and five directions; a direction contains at least two such pairs. If they share a point, three points lie on one line; if disjoint, there are at most two distinct line labels. In either case four points hit at most two lines in that direction, fewer than three required. The bound also excludes fewer points.

If two rows are appended, either their new colours differ, in which case at least 3+3+5+5=16 old points are needed, or both have the same colour, in which case the other three colours exhaust all 15 old points. The remaining colour has only its two new occurrences, but every valid column must contain each colour at least three times to meet the unequal-pair obligations with another column. Both are impossible. Fewer than two rows are also impossible by padding. The displayed 18-row extension preserves every old entry and achieves all requirements, so **three appended rows are necessary and sufficient for this exact old bank**. Rebuilding, rather than appending, achieves 16.

The old lower bound of 15 for five columns also applies to six columns by dropping the sixth. Whether some distinct 15-row six-column bank exists remains unresolved here. This is not a lower bound for arbitrary unmarked copies or arbitrary Mycielski constructions.

```python
banks = {"six":"233021 303112 013203 320013 202133 321101 132002 030120 210302 011032 312220 123330 022311 231210 100231 101323","seven":"2120233 1332210 0130122 3102032 3232201 1213023 0012313 3021220 0303211 1313232 2031031 3210111 0221312 2301103 2113300 1300321 1023102 2321011 0202130","eight":"21001231 20310201 12110033 33101202 00113220 20023103 13030122 30311332 01203012 10232213 23321011 33211100 03122130 21132300 12302100 02231031 31220310 01301323 12023311 32012021","append":"012312 023121 031230 111103 103210 132021 120332 222201 230110 201323 213030 333302 321012 310223 302132 322320 300331 022013"}
for label, bank in banks.items():
    rows=bank.split()
    assert all(len(x)==len(rows[0]) and set(x)<=set("0123") for x in rows)
    for i in range(len(rows[0])):
        for j in range(i+1,len(rows[0])):
            pairs={(x[i],x[j]) for x in rows}
            assert all((a,b) in pairs for a in "0123" for b in "0123" if a!=b)
    print(label,len(rows),len(rows[0]))
assert [x[:5] for x in banks["append"].split()[:15]]=="01231 02312 03123 11110 10321 13202 12033 22220 23011 20132 21303 33330 32101 31022 30213".split()
```

The distinction between rebuilding and extending a fixed affine-plane register is the exact information retained by the named old entries. Keep this separate from the specific graph-colouring conjecture and from the unrestricted marked-array optimum.
