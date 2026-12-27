# Near-fast Collatz histories: literal root-height fence and exact one-defect minimum

This complements the [verified frozen-pressure certificate at 13/25](https://github.com/eliottcassidy2000/each-problem/commit/550d91a26ce623e384adb96fd462e59635cb702a). It is a separate unconditional physical-height obstruction, not a new certificate for the frozen endpoint. The premise is an ordinary positive odd-unit inverse history E_e(y)=(2^e y-1)/3 with every intermediate integer positive and prime to 3. Let r be its number of odd inverse steps, K=sum(e-1) its total surplus. Write a=log2(3/2), b=log2(3)=1+a.

**Theorem.** For r>=K the literal positive initial root y must satisfy
```
log2 y >= a (r-K)/(1-b^(-(K+1))) - K - a.
```
For K=0 the exact minimum is y=2*3^r-1 for positive even r and y=4*3^r-1 for odd r: integrality and oddness require w_0=2*3^r v, and the final unit guard is 2^(r+1)v not congruent to 1 mod3. The displayed bound for fixed K gives a root exponent strictly larger than a. In particular at y<=C(3/2)^r with fixed C>0, the surplus must grow: K+log_b(K+O_C(1))>=log_b r-O_C(1), hence K>=log_b r-log_b log_b r-O_C(1).

Proof. There are k<=K nondefault letters and k+1 maximal default (e=1) runs, allowing length zero at endpoints and between adjacent defects. Let their lengths be L_i, with S_i=sum of previous default lengths. At start of a default run of length L, the current root y_j obeys y_j+1 divisible by 3^L because E_1(y)+1=2(y+1)/3. Positivity gives y_j >= (2/3)3^L including L=0. On the other hand y_j <= y 2^K (2/3)^j and j>=S_i. Thus log2 y+K+a >= a S_i+b L_i = b S_(i+1)-S_i. Set M=log2 y+K+a. Iterating S_(i+1)<=(M+S_i)/b from zero gives r-k=S_(k+1) <= M(1-b^(-(k+1)))/(b-1) <= M(1-b^(-(K+1)))/a. Since r-K<=r-k, rearrange. For the critical-size statement, substitute log2 y<=ar+log2 C, rearrange ar b^(-(K+1)) <= (1+a)K+a+log2 C, absorbing constants if necessary. If K>r the logarithmic lower bound already holds.

**Exactly one surplus letter.** If K=1 there is one e=2 letter after j defaults, 0<=j<r. Write w=y+1=3^j v; v must be even. Using the two affine inverse rules in w, the final w is
```
w_r=2^(r-j) (2^(j+1)v-1)/3^(r-j).
```
The minimum root for this fixed j is obtained by taking the smallest positive even v congruent to the inverse of 2^(j+1) modulo 3^(r-j), then adding 2*3^(r-j) once if the final y_r=w_r-1 is divisible by 3. This is exact: every intermediate default remains integral and a unit because the remaining default factors divide w there, and the e=2 letter is integral by the stated congruence. Immediately before that letter the shifted value is 2^j v≡2 mod3, so its root is also a unit. The final unit guard rules out only one of three consecutive even lifts since the quotient (2^(j+1)v-1)/3^(r-j) increments by 2^(j+2). The smallest even lift is positive; y>=1 and every inverse step is positive. At j=0 the congruence also forces the starting root to be a unit; at j>0 this is immediate.

Exhaustively replayed all smaller odd-unit roots for every pair (r,j) with r<=9, 45 exact minima. Minimum across j for r=1..9: 1,13,13,107,121,593,1093,3077,9841; minimizing j=0,0,0,3,0,3,0,4,0. The r=1 root1 uses its ordinary known cycle; no new cycle is claimed.

**Physical pressure corollary (using the separately verified certificate).** For 0<z<z0=13/25, the weighted sum at a fixed positive root of length-r histories ending at x>=X satisfies
```
sum z^(r+K) <= 5 z^r (z/z0)^(max(0, ar + log2(X/y))).
```
Indeed P_z0^r 1 <=5 z0^r by the cited uniform weighted endpoint bound (the replay gives the stronger direct weighted statement, not merely its cumulative count consequence), and x<y 2^(r+K)/3^r implies K>=ar+log2(X/y). Pull out the ratio (z/z0)^K from each weight. In particular for fixed y, X=1, the positive-root growth pressure is at most z*(z/z0)^a, strictly below the uniform pressure z. The same strict gap persists for roots y_r<=2^(beta r) with beta<a, replacing a by a-beta. Thus the fast symbolic histories realizing uniform pressure necessarily move to exponentially large physical roots. This is not a statement about the critical z=3/4, a positive divergent forward orbit, or Turing completeness.

Replay for the one-defect formula:
```python
def legal(y,r,j):
    for i in range(r):
        z=2**(2 if i==j else 1)*y-1
        if z%3: return False
        y=z//3
        if y<=0 or y%2!=1 or y%3==0: return False
    return True
for r in range(1,10):
    for j in range(r):
        M=3**(r-j)
        v=pow(2**(j+1),-1,M)
        if v%2: v+=M
        W=(2**(j+1)*v-1)//M
        if (2**(r-j)*W-1)%3==0: v+=2*M
        y=3**j*v-1
        assert legal(y,r,j)
        assert not any(legal(x,r,j) for x in range(1,y,2) if x%3)
```

Three archive connections: [odd-denominator lag census](https://github.com/eliottcassidy2000/math/commit/8be9491ab62f56c465e6e7b7328710cf7c594981) tracks the actual denominator before reading a low-bit window; [Ferrers reversed carries](https://github.com/eliottcassidy2000/math/commit/3030a7d0367595eb2b5b41ddcc26bb51cc6ae143) separates height and carry information; [guarded exterior termination trees](https://github.com/eliottcassidy2000/math/commit/538a5e761679ec2d422042bac3312c94c245c7a1) prices actual exterior legality. The peer's deterministic frozen bank cited above counts legal symbolic histories; this height theorem prices the named integer root at which such histories can occur.
