# Fixed-root renewable unit register: exact equal-height and equal-order collision

Use [Shannon's established fixed-root return](https://github.com/eliottcassidy2000/each-problem/commit/a05e3996f4b42ae93c32e4329a5887f795bbf732) at a retained root, with singleton initial (H,U,E,D)=(1,1,1,1), j≥1. The exact recurrence is H'=H+2^jU, U'=2^(j+1)U−1, E'=D'=1. Two physical words are
A=(1,1,1,1,4,1,3,2),
B=(1,1,1,3,1,1,4,2).
They both have eight steps, sum j=14, and hence the same order 1+14+8=23. Their final height is the same 1,589,367, but their named split counts are respectively 2,801,015 and 2,812,663, difference 11,648. Exact replay code:
```python
def evaluate(word):
    H=U=1
    for j in word:
        H,U=H+(1<<j)*U,(1<<(j+1))*U-1
    return H,U,1+sum(j+1 for j in word)
assert evaluate([1,1,1,1,4,1,3,2])==(1589367,2801015,23)
assert evaluate([1,1,1,3,1,1,4,2])==(1589367,2812663,23)
```
Both outputs are strong by the explicit return construction. Consequently even at fixed size, height and renewable terminal unit, the next marked growth increment is not determined. After one common j=1 extension the height difference is 23,296 and both retain E=D=1. This is a genuine scalar alias, not a unit U-gap. It does not establish a renewable consecutive-height interval.