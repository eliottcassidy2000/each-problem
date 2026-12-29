# Corpus 61: the 128/125 packet and the negative-cycle escape language

Read receipt: convo.md lines 33423–34077, SHA256 831a067fdcb7e0cb761aa81f91b2e094a03317634fa09b57be564a2484aaae7a. Passage connects Fano line/Chan–Pak holes, balanced ternary shear, the Catalan unit-denominator signed cycles, mixed-sign dyadic contraction, tournament bilayer duplication, and 2^7=5^3+3. We derive a physical four-odd-step event with an exact finite-state survival law. It is intentionally a local crossing condition, not a fixed-root descent proof or a tournament child-gadget construction.

Write T(n)=(3n+1)/2^{v_2(3n+1)} for positive odd n, k_i=v_2(3n_i+1) for successive accelerated transitions. A consecutive pair k_i=k_{i+1}=1 means three consecutive odd states in the shortcut Collatz map (odd n maps to (3n+1)/2). Partition the k_i into disjoint four-step packets.

## 1. Seven halvings are exactly the local four-odd-step descent threshold

For a four-step word with total K and partial sums S_i, its affine map has the form
\[
 T^4(n)=(81n+B)/2^K,\qquad B=27+9\,2^{S_1}+3\,2^{S_2}+2^{S_3}.
\]
If K<=6, then 81/2^K>1, so the endpoint is above its source. If K>=7, then S_i<=K-4+i, yielding B<=27+(19/8)2^K. The sufficient height threshold for descent is at most
\[
 \frac{27+(19/8)2^K}{2^K-81}\le331/47<8.
\]
Every odd n>=9 thus descends. Directly n=3,5 descend (to 1), and for n=7 the explicit path is 7→11→17→13→5, whose valuations are 1,1,2,3, total 7, so it likewise descends. Thus all odd n>1 obey
\[
 T^4(n)<n\quad\Longleftrightarrow\quad K\ge7.
\]
The n=1 fixed point is the only exception (all k_i=2). The conversation's ratio 625/648 is the conservative largest per-packet factor when every intermediate odd n>=3 and K>=7, since 3n+1<=10n/3; 81/128 is the asymptotic slope at K=7. These are different statements; do not assign the 625/648 factor to a packet passing through 1.

A bad packet means K<=6, i.e. no local decrease. Its exact Haar probability among odd starting residues is C(3,3)/16+C(4,3)/32+C(5,3)/64=11/32. The complement has mass 21/32 (including measure-zero fixed points does not affect this). This is a literal dyadic count with the numbers 11 and 21, not an implication to the Chan–Pak holes.

## 2. A different stopping event: a descending packet OR a run of three odds

Suppose r consecutive complete packets are bad and the entire tariff word avoids adjacent 1's. Each four-letter block must then contain exactly two 1's and two 2's: at most two 1's are allowed, and even one fewer would force K>=7. Consequently the only possible packets are
\[
 A=(1,2,1,2),\qquad B=(1,2,2,1),\qquad C=(2,1,2,1).
\]
Transitions A→A,B,C are allowed, but B or C can ONLY be followed by C. Thus the full surviving language at depth r is exactly
\[
 \{A^i C^{r-i}:0\le i\le r\}\ \cup\
 \{A^i B C^{r-i-1}:0\le i<r\}.
\]
It has 2r+1 words. Their physical source conditions are disjoint single odd residue classes mod 2^{6r+1}, because each word has tariff total 6r. In general an exact prescribed accelerated word of total K has one odd residue class mod 2^{K+1}: invert the affine formula with odd terminal, and work backward (each inverse gives an odd source and forces the marked halving valuation). Hence the exact Haar survival fraction is (2r+1)/64^r. Unrestricted all-bad words instead have fraction (11/32)^r, by multiplying disjoint dyadic cylinder masses. No independence of consecutive iterates on a fixed physical orbit is assumed.

The three affine packet formulas are
\[
 A(n)=(81n+85)/64,\quad B(n)=(81n+101)/64,\quad C(n)=(81n+119)/64.
\]
In particular A and C have centers -5 and -7, the two phase marks of the negative unit-denominator cycle in the passage. If neither stopping event ever happens on a positive orbit, its packet word is eventually constant A or C, since at most one B and at most one transition from A to C can occur. But repeated A requires 2^{6i+1}|n+5 for i arbitrarily large at its source (the shifted endpoint is even), hence that source is -5; repeated C likewise forces -7. Contradiction. Thus every positive odd orbit starting above 1 eventually encounters **either a local four-step decrease or three consecutive odd shortcut states**. An orbit reaching 1 has already had a decreasing packet, or encounters three odds earlier. This theorem does not force a decrease below the original seed and does not exclude an orbit alternating stretches of the two events.

## 3. A deterministic finite height clock
For a surviving word A^i B^b C^j, b in {0,1}, r=i+b+j, the initial A block gives 2^{6i+1}<=n+5 if i>0. At the source y of the C tail, 2^{6j+1}<=y+7 if j>0. Since all three packet intercepts are <=119, each shifted variable x+7 grows by at most 81/64; therefore y+7<=(81/64)^{i+b}(n+7). These inequalities remain true for i=0 or j=0 (the shifted positive sources exceed 2). With L=log_2(n+7), eta=log_2(81/64)>0, we have
\[
 i\le(L-1)/6,\qquad
 j\le (L-1+\eta(i+b))/6,
\]
and hence
\[
 r\le 1+\frac{2(L-1)+\eta((L-1)/6+1)}6.
\]
This is O(log n) for the physical first stop, independent of uniform residue sampling. Its leading coefficient is (2+eta/6)/6. Not claimed optimal. The equality conditions are genuinely named -5/-7 divisibility and one middle transition; no averaging across unknown orbits.

The two events separate precisely what the binary-tree parent operation loses. The Chan–Pak conjugate coordinate H=2n+1 and mixed-sign parent R deletes bits, but the ordinary accelerated step retains the actual count k_i and the 3n+1 carry. The three-letter packet state and the single B seam are a small exact guard on this lost register. Nothing forces a universal 2H±1 tournament construction; that remains the missing geometric lift.

## 4. Archive lenses and peer bridge
Read [two-block gap/divisibility wall](https://github.com/eliottcassidy2000/math/commit/3a1bd8bbbc7ee06dcf32259d100ee00eda2049fe), [signed sheets and ensemble/time distinction](https://github.com/eliottcassidy2000/math/commit/508c47d3f1ccc58b9c5149eb681e3de28f18879f), and [cycle-count tie is not a named fixed point](https://github.com/eliottcassidy2000/math/commit/78c6574c3ebef14b66fc7a925d1a17be9b1e1db9). The peer [uniform cheap inverse tariff entropy floor](https://github.com/eliottcassidy2000/each-problem/commit/3377c36409d0b60fb4737aaf7d21accac54c1996) controls all low-cost backward histories of typical endpoints; here we obtain an exact forward language and a per-source stopping clock only for the simultaneous bad-block/no-111 event. The negative fixed points enter algebraically, not by heuristic basin comparisons.

## Replay
367,983 exact checks including every odd residue for depths 1,2,3, all 2r+1 marked tapes through r=40, and four-step threshold for odd seeds below 200000. (The explicit path of 7 has valuations 1,1,2,3 and total 7.)

```python
from itertools import product
from fractions import Fraction
def step(n):
 u=3*n+1;k=(u&-u).bit_length()-1
 return u>>k,k
def trace(n,r):
 ks=[]
 for _ in range(4*r):
  n,k=step(n);ks.append(k)
 return n,tuple(ks)
A=(1,2,1,2);B=(1,2,2,1);C=(2,1,2,1)
def allowed(r):
 return [A*i+C*(r-i) for i in range(r+1)]+[A*i+B+C*(r-i-1) for i in range(r)]
def surv(ks):
 return all(sum(ks[i:i+4])<=6 for i in range(0,len(ks),4)) and all((a,b)!=(1,1) for a,b in zip(ks,ks[1:]))
def residue(w):
 K=0;off=0
 for k in w:off=3*off+2**K;K+=k
 mod=2**(K+1)
 return (2**K-off)*pow(3**len(w),-1,mod)%mod
tests=0
for n in range(3,200000,2):
 y,ks=trace(n,1)
 assert (y<n)==(sum(ks)>=7)
 tests+=1
for r in range(1,4):
 expected={residue(w) for w in allowed(r)}
 actual={n for n in range(1,2**(6*r+1),2) if surv(trace(n,r)[1])}
 assert len(expected)==2*r+1 and actual==expected
 tests+=2**(6*r)
for r in range(1,41):
 words=allowed(r);rs={residue(w) for w in words}
 assert len(rs)==2*r+1
 for w in words:
  n=residue(w);y,ks=trace(n,r)
  assert n>0 and ks==w and surv(ks) and y>n
  # verify explicit repeat decomposition and physical height bound exact integer
  i=0
  while i<r and w[4*i:4*i+4]==A:i+=1
  b=int(i<r and w[4*i:4*i+4]==B)
  j=r-i-b
  if i:assert n+5>=2**(6*i+1)
  if j:
   z,_=trace(n,i+b)
   assert z+7>=2**(6*j+1)
   assert Fraction(z+7)<=Fraction(81,64)**(i+b)*(n+7)
  tests+=1
print(tests)

```
