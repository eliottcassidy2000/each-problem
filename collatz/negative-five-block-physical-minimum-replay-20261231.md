# Five-block physical replay

Continuing [rotation convex screen](https://github.com/eliottcassidy2000/each-problem/commit/77f0215613eaed0254f7a9a20e34a05877eebdb8), there is no need to enumerate block compositions once (m,L) are bounded. The minimum over block starts x obeys the exact closing-product inequality
3^m (x-1)^k < 2^L x^k.
Indeed the factor from each run is x_j/[x_j-1+(2/3)^{r_j}] < x_j/(x_j-1) <= x/(x-1). The integer cutoff is determined by monotone binary search with exact integer powers. Replay the actual accelerated negative map starting from every odd x>=9 through that cutoff; k long exponents and sum L are directly counted. x<9 reaches one of the previously known cycles.

For the 21 pairs left by the prior rational screen (m<=300), exact maxima by listed order are 27,9,17,369,12,38,9,20,14,63,10,25,16,184,35,19,54,123,92,2394,320. In total 1846 starts were replayed (including repeated starts under different m,L); ZERO have a returning word with exactly five long valuations. This proves there is no primitive five-block negative cycle with <=300 odd steps, and reduces the all-height question solely to an explicit log cutoff beyond 300. It eliminates the need for the expensive 2+3 carry matching bank for this finite range.

Replay in Python:
```python
pairs=[(9,14),(10,15),(11,17),(12,19),(13,20),(14,22),(15,23),(16,25),(18,28),(19,30),(20,31),(21,33),(23,36),(24,38),(26,41),(28,44),(31,49),(36,57),(48,76),(53,84),(65,103)]
tests=0
for m,L in pairs:
    A,B=3**m,2**L
    lo,hi=1,2
    while A*(hi-1)**5<=B*hi**5: hi*=2
    while hi-lo>1:
        x=(hi+lo)//2
        if A*(x-1)**5<=B*x**5: lo=x
        else: hi=x
    for x in range(9,lo+1,2):
        tests+=1
        y=x; k=ell=0
        for j in range(m):
            u=3*y-1; a=(u&-u).bit_length()-1
            y=u>>a; k+=a>=2; ell+=a
        assert not(y==x and k==5 and ell==L)
assert tests==1846
```
No assertion about more than five blocks, nor about the full Collatz conjecture.
