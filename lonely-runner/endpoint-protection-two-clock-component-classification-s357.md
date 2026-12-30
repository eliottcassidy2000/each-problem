# S357 transfer: exact endpoint-protection components and two-protector classification

30 December 2026. **Proved endpoint-row criterion** for all q≥7; it gives physical rational witnesses even in some sets containing a q-multiple, but not a general Lonely Runner proof.

Source [S357](https://github.com/eliottcassidy2000/math/commit/0395a4b4b04422c69766f1933d3b0fa4458451df) corrected the old gap dichotomy: a full open forbidden cover must strictly protect every endpoint. This note keeps the owner of one speed's endpoint and tests the entire row exactly, rather than using q lcm(V).

## 1. One protector: exact count and actual slots

Fix speed v and q=k+1, k≥2. The positive-side owner endpoints are
t_j=(qj+1)/(qv), j=0,...,v−1. Other speed w strictly protects t_j iff ||wt_j||<1/q. Put g=gcd(v,w), a=v/g and b=w/g (gcd(a,b)=1).

The protection condition is exactly that b(qj+1) modulo qa has a centered integer representative z satisfying −a<z<a. Because the interval length is less than qa for q≥3, such z, when it exists, is unique. Its residue modulo q equals b. Conversely every integer z in this strict interval with z≡b mod q gives a unique protected j modulo a, by

    b j ≡ (z−b)/q (mod a).

Hence the protection set is periodic mod a and has

    P_q(a,b) = #{z∈Z: −a<z<a, z≡b mod q}
             = floor((a−1−b)/q) − floor((−a−b)/q)

slots out of a. Each slot appears g times in the actual v-endpoint row. The opposite owner sign follows by t→1−t. For a=1, it protects everything iff q|b, precisely the literal shield qv|w. Otherwise it is empty.

## 2. Component law: a connected obstruction must actually cover a component

For each w≠v, remove empty protection sets. If any shield occurs the owner row is fully protected. Otherwise draw an edge between two protectors when their periods a=v/gcd(v,w) have gcd>1. For any connected component C, set L_C=lcm of its periods; distinct L_C are coprime, and all divide v. Let N_C be the number of residues modulo L_C *not* protected by any member of C. Then the exact number of unprotected owner endpoints is

    v ∏_C (N_C/L_C).

This is the CRT bijection with the unused factor v/∏ L_C. In particular all endpoints are protected if and only if one component has N_C=0. This does not assume independence within a component. Pair overlaps can be computed by clipping the z-lists from section 1 to matching residue classes of j modulo gcd of the periods; the product law is only across components.

## 3. Exact two-protector classification, sharp at reduced period two

For q≥7, any nonempty non-shield protection set has density at most 1/2. Equality is possible only at a=2: the number of integers z of one residue in the strict interval is at most ceil((2a−1)/q). For odd a≥3, this upper bound is ≤(a−1)/2, since (2a−1)/7≤(a−1)/2. For even a≥4 it is ≤a/2−1, since (2a−1)/7≤a/2−1. At a=2 the only possible centered z are −1,0,1, each in a distinct residue class modulo q. A nonempty set protects exactly one parity of j, namely

    j ≡ (z−b)/q (mod 2),

because b is odd. Thus **two** non-shield protectors cover an entire owner row iff both have reduced period two, both have a permitted z, and their named parities differ. Necessity follows from the density bound, and sufficiency is immediate. In particular "two overlapping clocks" is not alone enough.

Consequently if there exists an owner v for which every nonempty protector component has at most two vertices, no speed is a shield, and no component is a complementary period-two pair, then LRC holds: choose one uncovered CRT residue, and at its actual t_j every speed meets the threshold. This is an all-q (q≥7) sparse-component certificate, not merely a count-based heuristic. More generally a component with periods a_i cannot cover if Σ ceil((2a_i−1)/q)/a_i<1; this can certify larger components too.

Even a board containing a multiple of q can enter this regime. Example q=7, V=(6,10,12,20,30,105), owner v=30. Nonempty clocks have periods among 2,3,5, component sizes at most two, no shield, and one period-two protector. Exact unprotected owner indices are 2,4,8,14,16,22,26,28; t=1/14 (j=2) is good. Hence no need to assume absence of a q-multiple. The general problem is to find such a component separator/alternative witness in arbitrary speed sets; the theorem doesn't assert it exists.

## 4. Replay

Exact integer clipping of all q=7..18, v=1..45, w=1..75, w≠v: 39,960 single-protector rows. All 1,458,540 unordered pairs for these rows agree with the two-protector classification.

```python
from math import gcd
from itertools import combinations
single=pair=0
for q in range(7,19):
 for v in range(1,46):
  rows=[]
  for w in range(1,76):
   if w==v: continue
   g=gcd(v,w);a=v//g;b=w//g
   Z=[z for z in range(1-a,a) if (z-b)%q==0]
   mask=sum(1<<j for j in range(v)
      if min((w*(q*j+1))%(q*v),(-w*(q*j+1))%(q*v))<v)
   assert mask.bit_count()==g*len(Z)
   shield=a==1 and b%q==0
   assert (mask.bit_count()==v)==shield
   if a>=3: assert 2*mask.bit_count()<v
   parity=((Z[0]-b)//q)%2 if a==2 and Z else None
   rows.append((mask,shield,a,parity));single+=1
  for (x,s,a,p),(y,t,b,r) in combinations(rows,2):
   pred=s or t or (a==b==2 and p is not None and r is not None and p!=r)
   assert ((x|y)==(1<<v)-1)==pred
   pair+=1
assert (single,pair)==(39960,1458540)
```

Archive lenses: [endpoint protection S359](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/04-computation/lonely_runner_endpoint_protection_s359.py) supplies the literal marked graph; [endpoint-owned incidence](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/07-reflections/lrc14-the-missing-coordinate-is-endpoint-owned-incidence-codex-S3.md) explains why a scalar interval union loses source identity; [shared-prime component peel](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/heraclitus-lrc-crt-component-block-peel-exact-lift-budget.md) retains CRT-separated factors for joint time measures. Here the extra content is the *exact strict-protection slot law for a physical endpoint* and the sharp two-protector classification. No claim of novelty over all literature.
