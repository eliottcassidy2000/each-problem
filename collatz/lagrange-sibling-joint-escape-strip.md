# Joint survival of an odd seed and every nontrivial sibling

Use [the full physical prefix and killed renewal](https://github.com/eliottcassidy2000/each-problem/commit/d9807c56889c5bcb22f685f9d4565c5b4c20c60f) with α=log₂3, integer q≥3. A coefficient block with l odd steps and valuation A is good if its excess A−αl is at least l/q. Draw x uniformly among odd K-bit starts and put T=K−2. Pass means no completed bad first-descent block within valuation budget T. The linked result makes this exactly a physical test. For F(x)=4x+1 test F^j(x) with budget T+2j, j≥1. This is the **image** of the original shell, not a uniform sample on the larger shell.

Let R_T be the probability x passes, S_T the probability its sibling passes, H_T the probability **only the sibling** passes. Use the corresponding generating series R,S,H, and t=z/2. Then for every j≥1 the sibling decision is identical and the entire joint law is

    S = 1/(1−t) + t R/(1−t),         H = t D_q R.
    both pass: S−H,                  only x passes: R−S+H.

Here D_q is computed from the single suffix block law below. This is a bounded-state calculation up to a final unrestricted block. It uses neither independence between siblings nor a common last-odd mark as a test of joint survival.

## First reset

F^j(x)=4^j x+(4^j−1)/3 has K+2j bits, since x≤2^K−1. Its first valuation is a+2j instead of a, and the odd successor is identical. If a>T neither first valuation is completed. Otherwise the sibling makes a good singleton reset and starts from the common successor with budget T−a. In the odd Haar model the first valuation has mass 2^(−a), and Pr(a>T)=2^(−T). This proves S. If a≥2 the two tests coincide, since the original singleton is good as well.

Suppose a=1. The original is behind the reset threshold by δ=α−1. Follow the sibling's renewed suffix in complete coefficient blocks. Each proper prefix of a block has nonpositive excess, so the first time the original can reset is the end of the first suffix block taking cumulative suffix excess strictly above δ. If the budget ends before that happens and the sibling passes, both pass. At crossing let l,A be the **combined suffix** counts so far. The original fails right there exactly when

    δ < A−αl < δ+(l+1)/q.

If it succeeds instead, all future blocks coincide. This proves that only one crossing matters.

## The series D_q

For each ordered list of good blocks, multiply their probabilities and attach z to the power of total valuation. Sum precisely those lists whose last block is the first crossing above δ and whose final counts satisfy the displayed strip. These weights use the [one-block prescription](https://github.com/eliottcassidy2000/each-problem/commit/4f3bfca88bb7e5d071185e6ffbd3385ad6544b79): a block of h odd steps and valuation b≥⌈(α+1/q)h⌉ has probability N_{h−1}2^(−b), where N counts the positive-letter ballot prefixes. Before the last block, total odd count is at most ⌊qδ⌋ since each good block pays its length divided by q. At each such cumulative count l the valuation A satisfies αl≤A≤αl+δ; there is at most one integer A. This is a finite prefix register. For each final block length h the allowed total valuation has at most one choice too: after subtracting the good-block floor in real units, the possible interval has length at most δ+1/q<1. Its length h itself is not bounded.

After this failed original reset the sibling must still survive the rest of the budget. This gives the independent suffix factor R, preceded by t for the original a=1. For 3≤q≤7 the only possible nonempty pre-crossing history is one good (1,2) block: ⌊qδ⌋≤4 and the other lengths 2,3,4 have either minimum excess >δ or insufficient excess at the smallest positive choice. In particular the two states in this range are empty and (1,2).

## Conditional fraction across the rate transition

Write r=2^(1−H₂(1/α)), and G the good-block generating series. D_q is analytic on a disk larger than r: the final block is dominated coefficientwise by G times a fixed finite polynomial, and G has that analyticity as proved in the prefix note.

For q≥8 put ρ∈(1,r) for the pole G(ρ)=1. The simple-pole formula gives

    Pr(x fails | sibling passes) → (1−ρ/2) D_q(ρ).

For 3≤q≤7 the same conditional fraction has **no limit**. Use the prefix note's bounded leading phase Φ of R_T after rescaling by r^T T^(3/2). Its jumps occur only at {i/α} for i≥0 and the jump at zero is strictly downward. Multiplication of R by an analytic filter of coefficients c_d replaces Φ(x) by Σ c_d r^d Φ({x−d/α}), by the same exponential-tail argument. The separate term 1/(1−t) is negligible. Hence the S phase jumps at {1/α}, while the H phase is continuous there because t D_q starts later than degree one. Both phases are bounded below by positive constants: for H use a=1 followed by two (1,2) blocks, a qualifying strip crossing since 5−3α<3/7. The ratio therefore has different one-sided limits at this phase. Irrational rotation attains both as subsequential limits. This argument does not concern the eventual fate of either orbit.

## Exact check

For T=15, q=7 the original and sibling counts are 24580 and 25913 out of 32768; 2629 pass only after the shift and 1296 pass only before it. The following code checks nine caps against the physical trajectories. Arrays use counts cleared by 2^T, so block weights are integers.

```python
from math import comb
T=15
N=[1]
for j in range(1,T+1):
 N.append(sum(comb((3**i).bit_length()-1,i)*N[j-i] for i in range(1,j+1))//j)
for q in (3,4,5,6,7,8,10,15,30):
 G=[0]*(T+1)
 D=[0]*(T+1)
 def good(l,a):return 2**(q*a)>3**(q*l)*2**l
 def scan(l,a,v):
  for h in range(1,T-a+1):
   for b in range((3**h).bit_length(),T+1-a):
    if not good(h,b):continue
    if not l:G[b]+=N[h-1]
    if 2**(a+b+1)<3**(l+h+1):scan(l+h,a+b,v*N[h-1])
    elif not good(l+h+1,a+b+1):D[a+b]+=v*N[h-1]
 scan(0,0,1)
 R=[]
 for t in range(T+1):
  R.append(2**t-sum(N[l-1]*(2**(t-(3**l).bit_length()+1)-1) for l in range(1,t+1) if (3**l).bit_length()<=t)+sum(G[b]*R[t-b] for b in range(1,t+1)))
 def phys(x,t):
  u=x;a=l=0
  while t>0:
   y=3*x+1;b=(y&-y).bit_length()-1;t-=b
   if t<0:break
   x=y>>b;a+=b;l+=1
   if x<u:
    if not good(l,a):return 0
    u=x;a=l=0
  return 1
 s=h=r=0
 for x in range(2**(T+1)+1,2**(T+2),2):
  a=phys(x,T);b=phys(4*x+1,T+2)
  s+=b;h+=b*(1-a);r+=a
 assert (r,s,h)==(R[T],1+sum(R[:T]),sum(D[t]*R[T-1-t] for t in range(1,T)))
 print(q,r,s,h,r-s+h)
```
