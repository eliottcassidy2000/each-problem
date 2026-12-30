# Smooth dense toll blocks are exactly first-basin tests on the minus rail
2026-12-30. Shortcut plus map T(x)=x/2 (even), (3x+1)/2 (odd), minus map M(y)=y/2 (even), (3y-1)/2 (odd). Dense chart z=4x+1. For a word b_0,...,b_(r-1), O=sum b, S_1=1 and S_(i+2)=3^b_i S_(i+1)+2^(i+1). Then 2^r(z_r+1)=3^O z_0+S_(r+1). A smooth block means S_(r+1)=3^q, with d=q-O positive odd (for r>=2 by the first two terms modulo 4 and S>3^O; for r=1 only even word is smooth). 

## Exact reduction
For r>=2, d positive odd and 3^d+1<2^(r+1), define a=(3^d+1)/4 and x=2^(r-1)-a>0. Then the actual parity word of x is smooth with q-O=d iff M^(r-1)(a)=1.

Proof. The first r-1 letters of x equal the parities of the negative plus-rail seed -a, because x-(-a)=2^(r-1). At time r-1 let y=M^(r-1)(a)>0 and O0 be the number of odd letters so far. The two values differ by 3^O0, hence x_(r-1)=3^O0-y. The last positive letter has parity opposite to y. If y is odd, the last positive letter is even and x_r=(3^O0-y)/2. If y is even the last letter is odd and x_r=(3^(O0+1)-3y+1)/2. Smoothness is equivalent by the displayed dense identity to x_r=(3^O-1)/2. In the first case this iff y=1; in the second it would require 3y=2, impossible. Conversely any smooth word of length r has this unique seed, by the parity-cylinder congruence. Indeed z0=2^(r+1)-3^d is 1 mod4 and positive since S/3^O < 2^(r+1); for r>=2 it is 5 mod8, and hence x>0. Substitution gives the same endpoint. (The r=1 even word has S=3, d=1 and no positive such seed; excluded here.)

Thus each odd d has a single threshold: if a enters the minus fixed point 1 after hitting time h, all r>=max(h+1, first integer r with 2^(r-1)>a) give smooth words; otherwise none. Each word has exactly as many even transitions as the minus trajectory before its first visit to 1, plus the final even letter. Increasing r leaves this even count unchanged. In particular classification of normalized multi-even cores becomes a restricted 3x-1 basin problem rather than an exponential binary search.

## Replay
For odd d<=151, iterate M from a with exact integer arithmetic until reaching 1 or a repeated state, at most 100000 transitions. All trajectories stopped. The successful d and first smooth transition lengths (r, toll length L=r+1) are:
d=1:r=2; 7:18; 39:270; 57:354; 61,63:411; 79,81,83,85:568; 87,89,91,93,95,97,99:671; 125,129:1026; 131,133,137,139:839.
The remaining d in that finite range enter non-1 cycles. The first multi-even core is therefore d=7, r=18, L=19: a=547, x=130525. The next new d is 39 at L=271. To certify that no other d gives a smooth word for L<=270, note positivity requires 3^d+1<2^L (so d<=169); the additional d=153,...,169 all have first-hit time >269 or enter a non-1 cycle. Exact replay: [{"d":153,"k":984,"hit":false},{"d":155,"k":984,"hit":false},{"d":157,"k":1375,"hit":false},{"d":159,"k":1375,"hit":false},{"d":161,"k":1375,"hit":false},{"d":163,"k":1375,"hit":false},{"d":165,"k":1375,"hit":false},{"d":167,"k":1296,"hit":true},{"d":169,"k":1296,"hit":true}]. 
This is a reduction to a specific minus-rail basin, not a proof of either Collatz rail.

### Minimal replay (Python 3)
```python
for d in range(1,170,2):
    a=(3**d+1)//4
    y=a; h=0; seen=set()
    while y!=1 and y not in seen:
        seen.add(y)
        y=(3*y-1)//2 if y%2 else y//2
        h+=1
        assert h<100000
    if y==1:
        r=h+1
        while 2**(r-1)<=a: r+=1
        print(d,r)
```
