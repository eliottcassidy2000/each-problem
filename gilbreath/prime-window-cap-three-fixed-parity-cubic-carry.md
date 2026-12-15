# A cubic cap-three carry with identical consecutive-prime screens

Two windows of consecutive primes have identical centered gcd/parity/range masks on the *whole* cone seeded at half-gap depth two, and those masks certify cap three at the seed. Their actual apices differ. Neither window is a test of the prime-2 wall.

| Consecutive primes | Actual depth-two seed | Subsequent rows |
|---|---|---|
| 977, 983, 991, 997, 1009, 1013, 1019 | (0,2,1,3) | (2,1,2), (1,1), (0) |
| 6977, 6983, 6991, 6997, 7001, 7013, 7019 | (0,0,3,1) | (0,3,2), (3,1), (2) |

The two raw half-gap rows are (3,4,3,6,2,3) and (3,4,3,2,6,3). Their common screen triangle from depth two is
```
{0}   {0,2}   {1,3}   {1,3}
      {0,2}   {1,3}   {0,2,4}
              {1,3}   {1,3}
                     {0,2,4}
```
For a raw gap window of size t+1, compute G=gcd of its successive differences, R=max−min, and let b be the XOR of raw entries at submasks of t. If G>0, its centered mask is all heights in [0,R] congruent to G times the bit of b at the least significant set bit of G, modulo 2G. If G=0, the mask is {0}. Applying this to the two rows gives the displayed masks. Each window can be checked for consecutiveness by trial division.

All eight binary inputs e,u,v in the certified seed (0,2e,1+2u,1+2v) pass every mask. The first folded row is (2e, 1+2(1−e)u, 2(u XOR v)). Next it is (1+2(1−e)u, 1+2(1−e)uv). Consequently the normalized apex is
```
height/2 = (1−e)u(1−v).
```
Over F2 its algebraic normal form has a nonzero euv coefficient, hence no polynomial of degree at most two on these three high bits computes the height/2 on all screened seeds. This does not assert all eight screened seeds occur among consecutive primes: the exhibited windows independently realize both possible apex values, 0 and 2, with the same masks and parity. The [cap-two affine reduction](https://github.com/eliottcassidy2000/each-problem/blob/8b120796ae8445e89db7f5a5f2224889a3741239/gilbreath/cap-two-fixed-parity-global-pascal-screen.md) thus does not extend merely by retaining the ordinary parity profile, even on a short mixed-parity prime cone.
