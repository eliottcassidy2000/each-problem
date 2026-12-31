# S521: exact twin-center coverage through fifty million with the sharp small-summand cap

Actual [S521 source](https://github.com/eliottcassidy2000/math/commit/a90a904bc699d5523be98693d1e1668c403f3072) verifies twin-prime Goldbach through 2,000,000 and asks for a substantially longer K+K search. Here is an exact bitset certificate through 50,000,000, and a new *least small-center cap* result. We reuse the [S516 exact three-channel identity](https://github.com/eliottcassidy2000/each-problem/commit/3d06faaabee3350893c4fb27e1ad14faa2852031), which preserves the exceptional prime 3 rather than asserting whole triples unconditionally.

Let K={k>=1: 6k-1 and 6k+1 prime}, and M=floor((N+2)/6). Define h(M) to be the smallest H such that every representable m<=M has a decomposition m=a+b into K with min(a,b)<=H. The exact finite results are:
```
N           M          |K≤M|   h(M)    allowed small centers
10,000,000  1,666,667    58,979   9,893   805
50,000,000  8,333,333   239,100  15,872  1175
```
The complete missing center bank in both cases is 0,1 plus
16,67,86,131,151,186,191,211,226,541,701.
None of these nontrivial holes has a prime-3 rescue at either neighbor. By the exact three-channel identity, there are still exactly 35 missed positive even targets through N=50,000,000 (last 4208). This is finite evidence only; finiteness is open.

At the 50-million cutoff the unique final newly covered center at H=15,872 is m=2,579,569, with witness a=15,872, b=2,563,697. The four corresponding primes are 95,231, 95,233, 15,382,181, 15,382,183 (independently verified by trial division up to their square roots). Hence the exact least smaller center among all its representations is 15,872, and the cap is sharp. No smaller k can cover that center by the exact bitset comparison. This quantifies a uniform finite "small prime pair plus large prime pair" transfer, not a global fixed small-summand theorem.

## Exact reproducible certificate
Sieve up to all possible member primes; store K in a binary integer B, bit k. For each k in K in increasing order, OR B<<k into the truncated result. The early stopping test is that every expected represented center has a set bit. This does not create circular reasoning about the candidate holes: at termination the cap greatly exceeds every alleged hole, so every untested center is larger than every hole and could not change any missing low bit.

```python
from math import isqrt
N=50_000_000
M=(N+2)//6
P=bytearray(b'\1')*(6*M+3);P[:2]=b'\0\0'
for p in range(2,isqrt(len(P)-1)+1):
    if P[p]: P[p*p::p]=b'\0'*(((len(P)-1-p*p)//p)+1)
K=[k for k in range(1,M+1) if P[6*k-1] and P[6*k+1]]
raw=bytearray((M+8)//8)
for k in K: raw[k//8] |= 1<<(k%8)
B=int.from_bytes(raw,'little')
mask=(1<<(M+1))-1
holes=[0,1,16,67,86,131,151,186,191,211,226,541,701]
H=sum(1<<m for m in holes)
want=mask^H
R=0
for i,k in enumerate(K,1):
    old=R
    R |= (B<<k)&mask
    if R&want==want:
        assert (mask^R)==H and k>holes[-1]
        print(N,len(K),k,i)
        if N==50_000_000: assert R^old==1<<2579569
        break
else: raise AssertionError('new hole')
for m in holes[2:]:
    for a in [m,m-1]:
        assert not(P[6*a-1] and P[6*a+1])
```
Actual replay used equivalent exact JS BigInt shifts/OR and a byte sieve, with the stated outputs. It is not a heuristic floating FFT. The cap h(M) can be larger than expected from a density estimate; exact first-hit marks are needed for the bottleneck.

## Mod 5 bias
The archive's ten of eleven holes at m≡1 mod5 remains true. For nonexceptional center residues C_5={0,2,3}, local representation counts for m=0,1,2,3,4 are 3,1,2,2,1: residues 1 and 4 both have a single channel. Thus mod5 plausibly explains preference for low-channel-count residues, but not the one-sided empirical 1 versus 4 imbalance. The exceptional center 1 can add physical representations and does not make the modular sieve sufficient. The previous S516 proof gives successful examples with the very same mod210 signatures. Any explanation of the observed asymmetry must keep actual positive center ranges or joint prime distribution. The data alone do not predict a genuine modular obstruction.

Archive lenses: [radix-seven homometric packets](https://github.com/eliottcassidy2000/math/commit/395c489b105398e75d04f3e093781210ba013990), [private-prime isolation](https://github.com/eliottcassidy2000/math/commit/0e58d9c1594c6c7bd70de9a1394a66cba6b8e5c9), [first-return renewal](https://github.com/eliottcassidy2000/math/commit/ea527990b8322a229b4172e00a4cfc023ce7ab9f). Littlewood's [actual induced prime companion graph](https://github.com/eliottcassidy2000/proven-conjectures/commit/b08b013eadf3d53cb5ef69041eafb2faf98a44e9) shows how moving all labels can supply genuine prime patterns; here the exact fixed target cannot be replaced by free joint movement. No new Goldbach, twin-prime infinitude or Gilbreath proof claimed.
