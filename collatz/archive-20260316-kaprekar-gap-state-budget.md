# Kaprekar descent has 54 exact states

[Archive source](https://github.com/eliottcassidy2000/math/commit/9ba59333f34bcdd3afdeb148af6455a7ba2c4902)

Sort the four digits a≥b≥c≥d, padding with zero. Only (x,y)=(a−d,b−c) matters: the next value is 999x+90y. Every 1≤x≤9 and 0≤y≤x is realized by digits (x,y,0,0). Iterate the two-gap map, not the full decimal board. Exact replay: for x=1,…,9 and y=0,…,x, set n=999*x+90*y, count one step, then while n≠6174 replace n by 999*(largest−smallest)+90*(second-largest−second-smallest) and count another step (assert at most seven). The histogram including the initial step is 1,3,12,10,10,10,8. For example (4,1) needs seven. This is a closed finite quotient, unlike the Collatz residue pictures whose carries still depend on unbounded state. The factorization 6174=2·3²·7³ is true but not used to prove convergence.
