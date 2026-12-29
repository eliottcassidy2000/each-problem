# Corpus passage 41 (80/87) — exact height decoder and six-phase density for the fixed-four-gap ternary branch

Read entire passage 41, lines 21505–22232, byte SHA 8ba54d4ec24536f11831f846aa03a6f3d465061a0cf0d4e2ba99ac9e7d671da1. The ternary closure 3h-2,3h,3h+2 remains a valuable Chan–Pak target. We refine the fixed-four-gap family from an O(sqrt X) barrier into an exact sparse arithmetic decoder, sharp density law, and bounded dyadic discrepancy. This family does NOT prove the remaining children for arbitrary attainable h. The passage calls the center construction a second apex; the [literal source](https://github.com/eliottcassidy2000/math/blob/main/research/chan-pak-bounded-flips-for-integer-differences.md) instead uses one apex and a marked central bit on a transitive body. It cannot fill the known one-apex holes simply by marking the bit.

## 1. Exact integer targets and a square-root decoder

Let G(V) be the one-apex count, including V=0: G(0)=1, G(2v+1)=G(v), G(2v)=G(v)+v+(v mod 2), for v>=1 in the even recursion. G(V) is odd; for V>=0, 1<=G(V)<=V+1. For odd V>=1, G(V)<=V follows immediately from G(V)=G(floor(V/2)); then the even recursion gives the bound also at even V. (Equivalently induct on V.)

The central-bit formula in the literal source has equal-width positive even A,B. Set A=2a, B=2a+4, a>=1. With leading ones and trailing zeros, the two strong boards have counts H0=C+A, H1=C+B, C=G(A)+G(B)-1+2AB. Their center is

    F(a) := H0+2 = H1-2 = G(2a)+G(2a+4)+8a(a+2)+2a+1
           = 8a²+20a+3+2(a mod2)+G(a)+G(a+2).

Thus both are the desired 3h±2 iff F(a) is divisible by 3, h=F(a)/3; h is automatically odd. The equal-width guard means a+2<2^k if a has k binary digits. Exclude a=2^k-2,2^k-1 in each width.

A useful exact height fence, much stronger than asymptotic growth, is

    8(a+1)² < F(a) < 8(a+2)²     (a>=1).

Indeed G bounds give 8a²+20a+5<=F(a)<=8a²+22a+9, and these sit strictly inside the indicated squares. In particular F is strictly increasing. To decide whether an odd target parent h belongs to this restricted family, compute just

    a=floor(sqrt(3h/8))-1.

If a<1, or the guard fails, or exact F(a)!=3h, there is no representation in this family. Otherwise construct the two central-bit words. This is a literal height-controlled decoder, not merely CRT coverage. It does not decide whether h itself is attainable or whether some OTHER construction yields its children.

## 2. Six-phase exact modular count

A 72-state deterministic binary transducer computes the condition 3|F(a). For a prefix b (integer), retain

    q(b)=(x,p,g,h,j)=(b mod3,b mod2,G(b) mod3,G(b+1) mod3,G(b+2) mod3).

Initial q0=(0,0,1,1,0) is fixed under leading zero. For a state (x,p,g,h,j) let gg=g+x+p, hh=h+x+2-p, with the last three registers taken mod3. Appending bit 0 sends q to (2x mod3,0,gg,g,hh); appending bit 1 sends it to ((2x+1) mod3,1,g,hh,h). Acceptance is

    g+j+2x²+2x+2p = 0 mod3.

All 72 reachable states form one strongly connected component, with 24 accepting states. More strongly, define an integer vector D_l(q)=3*(number of accepted length-l suffixes from q)-2^l. Then D_0=3*accept-1 and D_(l+1)(q)=D_l(q0child)+D_l(q1child). The literal finite certificate below proves

    D_8=D_2;     max_{q,l}|D_l(q)|=7.

Hence D_(l+6)=D_l for every l>=2. For q1 after the leading one,

    (D_2,D_3,D_4,D_5,D_6,D_7)(q1)=(2,4,2,-2,-4,-2).

Thus for every k>=3 the number of equal-width accepted parameters a with k digits is exactly

    (2^(k-1) + D_(k-1)(q1))/3 - 1.

The minus one is not an estimate: the width guard removes a=2^k-1 (always accepted) and a=2^k-2 (never accepted) for k>=2. The isolated width-one case contributes none. The boundary state cycle is checked by the finite guard loop in the certificate, not extrapolated from sample k.

For an arbitrary interval, partition into aligned dyadic blocks. Each block has acceptance count equal to one third of its size with error at most 7/3. Hence the modular condition has discrepancy O(log Y) for initial intervals [0,Y), and the same bound for equal-width guarded count (one deletion per completed width). The unguarded discrepancy order is sharp: for N_r=(16^(3r)-1)/15 (hexadecimal repeated-one word of length 3r), the exact signed prefix discrepancy is

    3 #accepted a in [0,N_r) - N_r = 3-12r.

To prove, feed the binary word (0001)^(3r) into the prefix-count scan. At each 1, add D_l for the other branch (0) and the remaining length l. After the first block the states before each full block cycle through (1,1,1,0,1), (2,1,0,0,2), (0,1,0,1,1), then repeat. For each full triple of blocks the contributions at its 1 positions are (-1,-7,-4), except the final triple where the remaining length at its last 1 is 0 and D_0 replaces -4 by -1. The initial q0 yields the same first contribution as the last cycling state. These finite values follow directly from D_0..D_7; the periodicity proves the result for all r. Thus a uniform O(1) prefix error is false despite the exact bounded discrepancy of every dyadic cell.

## 3. Exact asymptotic and useful inference

Let C(X) count distinct parent h<=X whose two ternary neighboring children are supplied by this fixed-four-gap equal-width central-bit family (irrespective of whether the parent is independently attainable). Strict monotonicity, the height fence and the modular count give

    C(X) = (1/3) sqrt(3X/8) + O(log X) = sqrt(6)/12 sqrt(X)+O(log X).

The main coefficient follows because a<=sqrt(3X/8)+O(1), all but at most one borderline parameter can be classified by the square-root fence, and the guard deletes only O(log X). These children are literally realizable one-apex words; this is an exact coverage count for the restricted family, not a density of all tournament path counts. In particular no universal ternary closure can come just from this retained-difference family, even if every congruence class is reached in a separate larger family. The next construction must free a physical arithmetic coordinate without changing the difference, not simply improve its residue tests. The same center decoder gives exact membership/counting in O(log X) digit-state transitions after one integer square root; arithmetic bit cost also depends on integer sizes.

## Replay (finite identities and direct checks)

The finite state proof requires no Markov chain convergence or numerical spectral analysis. Closure of the reachable set and the integer vector equality supply an exact induction. Directly compared 100,000 centers with modulus and square-root decoder, the actual binary words through a<10,000, 100 logarithmic witnesses and 99 guard sizes (the guard period also checked exhaustively as a state cycle).

```python
from collections import deque
from math import isqrt
def go(q,b):
 x,p,g,h,j=q
 gg=(g+x+p)%3;hh=(h+x+2-p)%3
 return ((2*x+b)%3,b,gg,g,hh) if b==0 else ((2*x+1)%3,1,g,hh,h)
def good(q):
 x,p,g,h,j=q
 return (g+j+2*x*x+2*x+2*p)%3==0
q0=(0,0,1,1,0);seen={q0};Q=deque([q0])
while Q:
 q=Q.popleft()
 for b in (0,1):
  w=go(q,b)
  if w not in seen:seen.add(w);Q.append(w)
assert len(seen)==72 and sum(map(good,seen))==24
V=[{q:3*int(good(q))-1 for q in seen}]
for i in range(8):V.append({q:V[-1][go(q,0)]+V[-1][go(q,1)]for q in seen})
assert V[2]==V[8]
assert max(abs(v)for vv in V for v in vv.values())==7
def val(q,l):return V[l if l<2 else 2+(l-2)%6][q]
assert [val(go(q0,1),l)for l in range(2,8)]==[2,4,2,-2,-4,-2]
# all guard lengths: state of 1^(k-1), k>=2
q=go(q0,1);history=set()
while q not in history:
 history.add(q)
 assert not good(go(q,0)) and good(go(q,1))
 q=go(q,1)
def G(a):
 if not a:return 1
 v=a//2
 return G(v)+(v+(v&1) if a%2==0 else 0)
def F(a):return G(2*a)+G(2*a+4)+8*a*(a+2)+2*a+1
def state(n):
 q=q0
 for b in bin(n)[2:]:q=go(q,int(b))
 return q
def discrepancy(n):
 q=q0;total=0;word=bin(n)[2:]
 for i,b in enumerate(word):
  if b=='1':total+=val(go(q,0),len(word)-i-1)
  q=go(q,int(b))
 return total
for a in range(1,100001):
 assert good(state(a))==(F(a)%3==0)
 assert isqrt(F(a)//8)-1==a
 if a<10000:
  A=bin(2*a)[2:];B=bin(2*a+4)[2:]
  if len(A)==len(B):
   W=''.join('1' if b=='0' else '0' for b in B[::-1])
   assert G(int(A+'0'+W,2))==F(a)-2
   assert G(int(A+'1'+W,2))==F(a)+2
for r in range(1,101):
 assert discrepancy((16**(3*r)-1)//15)==3-12*r
```

## Archive lenses

- [S26 audited one-apex direction](https://github.com/eliottcassidy2000/math/commit/2887ba544e10e5f7067cd41a26618ba7ab0cb9ac): exact word convention and finite-vs-global claims matter. This uses the explicitly specified center-word convention.
- [S117 height-locking](https://github.com/eliottcassidy2000/math/commit/83a512894749fc11e9e10d77dce151c81ef78e18): here the height is actually locked by the two consecutive squares, instead of being a hoped-for independent CRT bound.
- [S300 bounded-denominator grid equivalence](https://github.com/eliottcassidy2000/math/commit/99accd67d6208d088f6daa20168eca200b70bd1d): an exact finite coordinate decoder for a family need not enlarge the family at all; the square-root count makes this precise.

Peer comparison: [Euler's finite ray quantization / carousel-of-triangles](https://github.com/eliottcassidy2000/each-problem/commit/f89d7274fdeb739cf9a39696a9a01c375c8faf7c) gives a genuine extra structural coordinate. The center-word recurrence needs a similarly physical independent height register rather than more digits of the same fixed-difference parameter. No full Chan–Pak or Collatz convergence theorem.
