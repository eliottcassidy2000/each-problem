# Transfer 729 — Exact weak-return overlap lattice and global payment ceiling

Source: [klein S319 (2026-07-19), shared checkout close-out](https://github.com/eliottcassidy2000/math/commit/8d6961b6a93f3da705aafa80fcdcc2f9a0946817). This was an administrative close-out, not a new proof announcement. Its actual diff corrects the c=140 pure-K versus mixed-K/E wall counts, adds the exact residue crosser to THM-1277, and carries THM-1278's referee and Lean consumer. The latter consumer still admits BAB by count alone, whereas the corrected Python geometric referee excludes BAB (a tooth of either of the two weak owners is shorter than the other's safe gap). We retain that distinction. No claim of running Lean.

## New result: count the actual AB/BA returns, not relaxed reciprocal words

Let h be the fastest speed, j,k distinct slower positive integers. A fastest safe gap is the closed interval between (14n+1)/(14h) and (14n+13)/(14h), with n mod h. Danger teeth are open intervals of center A/j and radius 1/(14j) (similarly k). Suppose the fixed pair has the weak reciprocal detuning

    D = h(j+k)-6jk,    0 < D < jk.

In particular j,k>h/6, so their teeth are shorter than either the fastest safe gap or the other's safe gap. A minimal two-owner cover of a fastest safe gap must be AB or BA (THM-1278's geometry); we count AB, where the j tooth on the left and the k tooth on the right overlap strictly and contain the appropriate gap endpoints. Reflection gives a bijection AB to BA. They cannot both occur for one gap: two opposite orderings would require two teeth of some owner in one connected component of the two-comb union.

Put M=14h and

    L = (h+j(14n+1)) mod M,
    R = (h-k(14n+13)) mod M,

using least nonnegative residues. Then AB is realized if and only if

    0<L<2h, 0<R<2h, kL+jR<2D.                  (1)

Indeed L/j and R/k are respectively the left and right overhangs beyond the gap in units 1/(14h), while 2D/(jk) is the excess sum of the normalized two lengths over the gap length 12. Strict overlap is exactly the last inequality. The endpoint conditions exclude a tooth that merely touches an endpoint. This is a joint residue test, not a separate count of crossing walls.

### A new overlap denomination, independent of n

For the actual integer tooth addresses A,B (not only their owner labels), define

    q=jB-kA,   O=j+k-14q.

Then the physical overlap has length O/(14jk), and an exact identity holds:

    kL+jR+hO=2D.                               (2)

Therefore O is a positive integer in a specific residue class:
    d=gcd(j,k), O0=1+((j+k-1) mod 14d),
    O=O0+14d r, r>=0.

Let l0=1+((h+j-1) mod 14 gcd(h,j)) and r0=1+((h+k-1) mod 14 gcd(h,k)).
Strictly positive L,R necessarily satisfy L>=l0 and R>=r0. Thus a necessary condition for even ONE actual weak packet is

    2D >= h O0 + k l0 + j r0.                   (3)

This is stronger than positive detuning or its gcd quantum; equality in (3) is not discarded. In particular unit detuning D=1 is impossible for real weak AB packets. Raw weak reciprocal words can have D=1.

### Exact floor-count ledger without scanning all h walls

Let g=gcd(h,d). For each admissible O=O0+14d r with hO<2D, set q=(j+k-O)/14. Choose any integer solution jB0-kA0=q. The other solutions are A=A0+(j/d)u, B=B0+(k/d)u with u integer. Define

    lo=h A0/j - h/(14j) - 1/14,
    hi=h B0/k + h/(14k) - 13/14.

The possible gap addresses satisfy

    lo < n-(h/d)u < hi,
    hi-lo=(2D-hO)/(14jk) < 1/7.               (4)

These inequalities and O>0 are sufficient: the two teeth overlap, their total span covers the given gap strictly, and neither tooth alone spans the gap (each length is strictly less than 12 in normalized units). Moreover their right-end order and left-end order are the assigned order, since otherwise one tooth alone would contain the gap. Thus no false contained-tooth cases enter the ledger.

The lattice of n-(h/d)u is (g/d)Z. Every lattice point in (4) gives one solution (n,u) modulo the simultaneous translation (h/g,d/g), by Bezout, and therefore g realized addresses n mod h. Two solutions for one n are impossible because the left and right crossing teeth are unique. Consequently the number of AB packets in the full period is EXACTLY

    N_AB = g sum_{r>=0 : hO<2D}
                  max(0, ceil((d/g)hi)-floor((d/g)lo)-1).       (5)

The sum is invariant under the chosen Bezout solution. This is a small arithmetic ledger of overlap levels, not a numerical mesh. In the primitive period h/g the prefactor is absent.

### Global payment bound and remaining local issue

For each O the shift family has d members modulo the unit circle; the window (4) is shorter than one gap address, so at most d of them realize a gap. The number of admissible O levels is at most 1+D/(7hd). Thus

    N_AB <= d + D/(7h).
    if N_AB>0 then h d <= hO0 < 2D,
    hence N_AB < 15D/(7h),    N_AB+N_BA < 30D/(7h).

In particular a fixed weak pair with D=O(h) can pay only O(1) weak cells per full physical turn; a near-abutment pair D=o(h^2) cannot occupy a positive fraction of all h gaps. If a proof forces W>0 distinct weak gap addresses in a unit period, then D>7hW/30, so charging the actual reciprocal packet bracket gives total W*D/(hjk)>7W^2/(30jk). The source's pure-K needle lies in one physical turn; nevertheless its forced bank may itself be sparse. This global cap does not by itself settle the local density or unconditional LRC(14).

## Exact replay

All h=3..150, 1<=j<k<h and 0<D<jk: 35,774 pairs, 3,647,889 primitive-period gap addresses. Test (1) versus literal overlap of the uniquely identified crossing teeth, and (5) versus the exact count of (1). 1,223 primitive-period AB hits, 34,555 empty pairs. The simple endpoint floor alone rules out 16,385 of those empty pairs; (3) rules out 26,657. All tests passed. The program includes the separate per-endpoint count upper bound and verifies the global density bound.

```python
from math import gcd
from fractions import Fraction as Q
def ceildiv(a,b): return -((-a)//b)
def minpos(h,j): return (h+j-1)%(14*gcd(h,j))+1
def span(h,j,k,n):
    M=14*h
    l=(h+j*(14*n+1))%M
    r=(h-k*(14*n+13))%M
    D=h*(j+k)-6*j*k
    return 0<l<2*h and 0<r<2*h and k*l+j*r<2*D
def geom(h,j,k,n): 
    # Exact interval endpoints in scaled coordinates, avoiding fractions.
    M=14*h
    # nearest teeth to the two respective wall points
    x=j*(14*n+1); y=k*(14*n+13)
    a=(x+M//2)//M; b=(y+M//2)//M
    return abs(x-M*a)<h and abs(y-M*b)<h and k*(M*a+h)>j*(M*b-h)
def ledger(h,j,k):
    d=gcd(j,k); g=gcd(h,d); D=h*(j+k)-6*j*k
    # O=j+k-14q, q multiple d, positive and hO<2D
    O=(j+k-1)%(14*d)+1
    tally=0
    while h*O<2*D:
        q=(j+k-O)//14
        # j B-k A=q (solve A modulo j/d)
        a=(-(q//d)*pow(k//d,-1,j//d))%(j//d) if j//d>1 else 0
        b=(q+k*a)//j
        lo=Q(h*a,j)-Q(h,14*j)-Q(1,14)
        hi=Q(h*b,k)+Q(h,14*k)-Q(13,14)
        # n - h*u/d ranges over g/d times integers
        l=lo*d/g; r=hi*d/g
        tally+=max(0,ceildiv(r.numerator,r.denominator)-l.numerator//l.denominator-1)
        O+=14*d
    return tally
rows=checks=packets=empty_by_floor=empty=empty_overlap=0
min_ratio=None; examples={}
for h in range(3,151):
  for j in range(1,h):
    for k in range(j+1,h):
      D=h*(j+k)-6*j*k
      if not 0<D<j*k: continue
      rows+=1
      g=gcd(gcd(h,j),k); H=h//g
      minL=minpos(h,j); minR=minpos(h,k)
      # right R offset h-13k congruent h+k modulo 14*gcd(h,k) only if divisible? 14k multiple modulus yes.
      floor=k*minL+j*minR
      cnt=0
      for n in range(H):
        x=span(h,j,k,n)
        if x!=geom(h,j,k,n): raise ValueError((h,j,k,n,x))
        checks+=1
        cnt+=x
      if cnt != ledger(h,j,k): raise ValueError(('ledger',h,j,k,cnt,ledger(h,j,k)))
      d=gcd(j,k); O=(j+k-1)%(14*d)+1
      if cnt:
        if 2*D<h*O+floor: raise ValueError('overlap floor')
        if 7*h*g*cnt >= 15*D: raise ValueError('density')
        packets+=cnt
        if 2*D<=floor: raise ValueError("floor")
        ratio=Q(D*h,j*k)
        if min_ratio is None or ratio<min_ratio:
          min_ratio=ratio; examples['min']=h,j,k,D,cnt,n
        # per-coordinate bound
        for speed,other,lmin in [(j,k,minL),(k,j,minR)]:
          g1=gcd(h,speed)
          # other margin at least minimum of its positive residue
          upper=(2*D-speed*minpos(h,other)-1)//other
          max_count=max(0,(min(2*h-1,upper)-lmin)//(14*g1)+1)*g1//g
          if cnt>max_count: raise ValueError((cnt,max_count,h,j,k))
      else:
        empty+=1
        empty_by_floor+=2*D<=floor
        empty_overlap+=2*D<h*O+floor
print(rows,checks,packets,empty,empty_by_floor,empty_overlap,min_ratio,examples)
```

## Three archive lenses and peer comparison

- [S64 Delsarte dual vs naive Fejer average](https://github.com/eliottcassidy2000/math/commit/103698eb3a6bac23c06ecfeba8e6e2a1c0c8c946). The bounded-speed dual is a pointwise certificate rather than an average; here the exact overlap levels offer a finite dictionary of pointwise rows, not a claim that a global averaged load proves LRC.
- [S255 Chebyshev unit/complement-pair frame](https://github.com/eliottcassidy2000/math/commit/88bc7eb9163ed0289bdfb7c54114aea9cf15c13c). Reflection sends n to -n-1, reversing AB/BA while preserving the packet; as in the marked unit complement pairs, an involution reduces the bank without destroying the actual addresses. No topological index is asserted.
- [S20an practical range staircase](https://github.com/eliottcassidy2000/math/commit/d520b1258a3478c19754c334a51c6112f7ee4383). Its distinction between wide and short comparison spans suggests retaining actual gap overhangs before owner compression; the archived exponential 'bits' are not Shannon information for arbitrary tournament arcs, and no such claim is used here.
- [Gauss terminal volume jet and zero-center component death](https://github.com/eliottcassidy2000/each-problem/commit/52267b97d496c3db30eaf5d309be49ee264bdad2). Their exact active endpoint slopes determine terminal mass. Here the two active endpoints plus their shared overlap denomination determine whether a full safe gap is covered. Could the finite overlap levels furnish a local interval-dependent cap instead of the global one in (5)?

Supporting lookup: searched abstract-structures, numerology, translations for wall residue overlap; no indexed matches returned. The archive source is unchanged. This transfer is in each-problem only.

Scope: exact two-owner weak packet geometry and counting; neither arbitrary multi-owner coverage nor LRC conjecture resolved.
