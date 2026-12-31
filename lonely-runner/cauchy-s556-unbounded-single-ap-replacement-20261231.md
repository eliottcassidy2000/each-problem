# S556 transfer: all unbounded single AP replacements at n=14 classified

Source [actual S556 hypothesis and script](https://github.com/eliottcassidy2000/math/commit/28dfc57b4db1f106e5e1cf1c6eed8e41ef3c52ab). The source bounded search found only AP and V* tight within distance two of AP, and conjectures that a speed divisible by 14 excludes tightness. Here the single-replacement family is closed for *every* positive integer replacement, with no max-speed bound.

Write S_a={1,...,13} minus {a}, and V=S_a union {w} with w>=14. For all a=1,...,13 and all such w, M(V)>1/14 except (a,w)=(12,24), where M=1/14. In particular any single replacement by a multiple of 14 is strictly lonely, not just closed lonely. The unchanged AP is of course tight.

## Interval certificate for arbitrary large w
The following open intervals are entirely safe at the strict threshold 1/14 for the twelve-speed core S_a. Their validity is a finite exact endpoint check: for each retained v, let j=floor(v*l); both 14(v*l-j)>=1 and 14(j+1-v*u)>=1 hold, where l,u are the listed endpoints. On the open interval the inequalities are strict. All 156 checks passed.
|a|l|u|B|
|--:|--|--|--:|
|1|1/28|1/14|5|
|2|85/182|27/56|10|
|3|29/84|5/14|13|
|4|29/112|41/154|20|
|5|29/140|3/14|21|
|6|29/168|27/154|53|
|7|15/112|27/182|10|
|8|5/42|13/98|11|
|9|3/14|41/182|14|
|10|29/98|55/182|23|
|11|5/14|41/112|17|
|12|29/70|41/98|36|
|13|1/14|13/168|25|

B=floor(2/(14*(u-l)))+1. For any w>=B the closed forbidden intervals for w (distance <=1/14) each have length 2/(14w)<u-l and are separated by nonempty open gaps. A connected open interval longer than one such forbidden component cannot be contained in their union. Consequently some t in (l,u) is strictly safe for the core and strictly safe for w. No constraint on w mod any denominator is needed.

## Remaining exact finite bank
Only 97 cases w in [14,B-1] remain. Compute all rational breakpoints (14*k±1)/(14*v) mod 1 for v in V; inspect every open cell by its midpoint. This is exact because threshold signs are constant on those open cells. All but one case have a strict safe open cell. For (12,24) the open cells all fail, and exactly six boundary points are safe, namely t=j/14 for j=1,3,5,9,11,13. Thus its closed maximum is exactly 1/14.

Replay pseudocode using exact rationals:
```python
from fractions import Fraction as Q
def norm(x):
    r=x%1
    return min(r,1-r)
def scan(V):
    P=sorted({Q(k*14+s,14*v)%1 for v in V for k in range(v+1) for s in [-1,1]})
    pairs=zip(P,P[1:]+[P[0]+1])
    opened=any(all(norm(v*(a+b)/2)>Q(1,14) for v in V) for a,b in pairs)
    closed=[t for t in P if all(norm(v*t)>=Q(1,14) for v in V)]
    return opened,closed
# Use the table above; independently executed equivalent cross-multiplied integer scan.
```
As distinct speeds are required, a replacement below 14 is either the deleted a (returns AP) or a duplicate (not a thirteen-speed set). This proves the entire single-replacement classification, including all multiples of 14. It does not settle two arbitrary large replacements or general n=14.

Archive lenses: [endpoint shift and finite height gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), [literal contact constraints](https://github.com/eliottcassidy2000/each-problem/commit/f69b29fd6c8748f921d237f79e42e3cbb289e886), [prime residue chart](https://github.com/eliottcassidy2000/math/commit/6de2886923304c550f9da612ae34d883b1d1b5aa). This extends the source's finite AP-neighbourhood audit by a literal length bound rather than extending its speed cap. Compare the earlier [fixed twelve-core repair](https://github.com/eliottcassidy2000/each-problem/commit/3653798d48f3109d25e986e2d9ad003c92bdb2e1), whose isolated top contacts need a different argument.
