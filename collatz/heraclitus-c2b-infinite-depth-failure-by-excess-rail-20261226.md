# Infinite family of unmarked C2'b failures at every depth r>=9

This upgrades the [depth-nine disproof](https://github.com/eliottcassidy2000/each-problem/commit/6e87ac736cffda8c61995a80a1fd9084a9a59d86) from one source class to an infinite line. For the source's signed INTO-1 chains,
```
mu_-(r,r+10) = 95·3^r - 2^(r+10),   r>=9;
mu_+(r,r+10+3^(r-1)) <= 85·3^r - 2^(r+10),   r>=9;
mu_+(r,r+10+3^(r-1)) <= 57·3^r - 2^(r+10),   r>=10.
```
Thus the class-minimum conjecture C2'b fails at **every depth r>=9**, not just at depth nine, with gap at least 38·3^r at r>=10. This does not assert the plus bound is the exact minimum at all larger r, or disprove ordinary Collatz.

## Finite seed, infinite minus minimum

On minus (3x−1) odd dynamics, 95 first reaches 1 in six odd steps with total exponent 16 (excess E−r=10), so it gives a realized chain of every length r>=6 by appending e=1 loops at 1. From every smaller positive odd start, replay until 1 or a repeated odd value. The starts below 95 that reach 1 and their first-hit excesses are
```
(1,0),(3,2),(11,4),(15,5),(29,6),(39,7),(43,6),(53,8),
(57,11),(59,7),(65,13),(69,9),(71,9),(77,8),(79,8),
(85,11),(87,14).
```
All other 30 smaller starts reach a non-1 cycle. Every replay has at most 13 steps, maximum value 547. Appending 1 loops never changes excess, so none can realize E−r=10 at ANY depth. Since minus margin increases strictly with the start for fixed (r,E), the first formula follows.

## Exact depth-raising blocked construction

Let any minus chain from m to 1 have length r−1 and total exponent E. Its margin is rho_old=3^(r−1)m−2^E. Increase its **last** exponent by 1 (keep all earlier exponents), and append one more exponent 3^(r−1)−1. The resulting r-letter word has total E+3^(r−1), and margin
rho_new=3 rho_old+2^(E+1)=3^r m−2^E.
It is blocked since its final exponent is 3^(r−1)−1. It obeys the plus completion condition modulo 3^r:
rho_new≡−2^E≡2^(E+3^(r−1)) (mod 3^r).
All letters are positive. Full completion suffices for realization as a positive odd chain: reducing modulo3 gives integrality of the last predecessor (2^e−1)/3; divide the congruence by3 and iterate. Every predecessor is positive and odd. This construction does not require the source's shorter minus chain to be minimal.

Take m=85: its minus first hit has length8, excess11. Appending loops gives a chain of length r−1 and E=r+10 for EVERY r>=9. Take m=57, first hit length9, excess11; it works for r>=10. Both shorter roots are less than 95, so primitive unmarked undercut follows. In fact the construction is a general cross-depth identity: any two minus chains with same E and depths r−1,r, with the shorter start smaller than the longer-class least start, witness C2'b failure.

## Tiny exact seed replay
```python
def hit(n):
    seen=set(); steps=0; E=0
    while n!=1 and n not in seen:
        seen.add(n); n=3*n-1
        while not n%2: n//=2; E+=1
        steps+=1
    return n==1,steps,E-steps
assert hit(95)==(True,6,10)
assert hit(85)==(True,8,11)
assert hit(57)==(True,9,11)
assert all(not hit(n)[0] or hit(n)[2]!=10 for n in range(1,95,2))
```
The infinite line is an exact consequence of finite seed trajectories and the general modular word construction, not an extrapolated numerical pattern. The relation to the source's [L233 trailing-loop ladder](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/wall/chains/L233_congruence_skeleton_corner/_index.md) is literal: one shifts the depth by changing the terminal letter instead of transporting the same class. The gap is a multiple of 3^r determined by the named start difference.
