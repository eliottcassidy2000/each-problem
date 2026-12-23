# Riemann archive rotation 44 — S247: signed multi-ray digit bank, rooted CRT witness, and exact conductor

Source [klein S247 / THM-695, 2026-07-11](https://github.com/eliottcassidy2000/math/commit/1c862e6ac085611b0957c99e68d0101423b577db), frozen index 3608. The actual LRCRayWitness.lean proves the scaled numerator b*(aV+delta) is a certificate provided separately named digits are strictly in-band; it does NOT prove their existence on every V residue. We turn the conditional digits into a finite signed CRT bank with exact conductor and find both a repair of a physical chart and a genuine obstruction to gluing two ray charts on a fixed ruler. This is distinct from [S246 exact continuum arrangement](https://github.com/eliottcassidy2000/each-problem/commit/f33b9ac5350385ce32e0f7f61f19525f58108c1f).

## 1. Retain the high digit, not only the top-cluster residue

Let q>0, 0<a<q be fixed and c1 a top-cluster missing label. Small speeds p and top offsets e have core digits r_p=pa mod q and s_e=(c1-ea) mod q, both strictly inside (q/14,13q/14). For ray i, b_i>0, r_i coprime to b_i, offset c_i, and mid offsets f∈F_i, speeds u_i=(r_i V-c_i)/b_i-f must be integers. Define K_if=c_i+b_i f (allow either sign). Set B=lcm_i b_i and let d0=(c1-aV) mod q. Instead of the source's least nonnegative delta=d0, use
    delta=d0+qj, j∈Z,
    w=aV+delta, time=w/(qV).
Top-cluster digit is unchanged; ray i uses the lifted digit
    rho_if=(r_i(aV+d0+qj)-a K_if) mod(q b_i).
V mod(qB) and j mod b_i determine all digits. Define J_i as all j mod b_i making every rho_if strictly inside (q b_i/14,13q b_i/14).

**Exact strict-digit feasibility:** pick one label j_i∈J_i per ray, with j_i≡j_l mod gcd(b_i,b_l) for each pair. This is exactly a rooted multicolored clique problem: the vertices are the named allowed labels of each ray, edges actual CRT compatibility. Generalized CRT provides one congruence class j mod B iff the chosen vertices form a clique; no loss of phase name. Necessity is obvious for a shared j. Thus existence of separate witnesses in each ray does not imply feasibility of the shared ruler. This is the direct rooted-packet answer to the named clique proposal in S144; a clique here certifies a joint ray witness and is not a graph-minor theorem.

**Exact signed no-wrap conductor** for a fixed strict-digit chart: each scaled residue is zV+x, modulus MV, with the rows
    (M,z,x)=(q,r_p,p delta), (q,s_e,-e delta), (q b_i,rho_if,-K_if delta).
The displayed expression is congruent to the actual product (small/top at qV, ray after multiplying numerator and denominator by b_i), by expanding (r_i V-K_if)(aV+delta). It is the actual in-band residue exactly when
    V>max(-14x/(14z-M),14x/(13M-14z)).
Indeed the inequalities solve M V<14(zV+x)<13MV, so automatically verify the no-wrap representative. Include V>max(0,-delta/a,delta/(q-a)) for 0<w<qV. Every term is rational, and for fixed V-residue, a,c1,j mod B, digits do not change. All row thresholds are homogeneous in |delta| on each sign. Thus the optimal chart in this congruence class is one of the nearest nonnegative and nearest nonpositive delta modulo qB. Minimize over compatible CRT cliques and these two candidates. This is exact within strict digits and the chosen no-wrap lift; other wrapped charts or boundary digits rescued by finite offsets are not excluded.

In particular a whole arithmetic progression of heights is certified by a finite bank (qB residue classes) and an explicit rational conductor. Larger rooted clique can produce one global rational witness even if the source's least digit fails.

Uniform coarse guarantee: varying j mod B yields q b_i digit shifts r_i q j, each ray row is a b_i-grid of phases under the reduced slope assumption. [S212 all-arity cutoff](https://github.com/eliottcassidy2000/each-problem/commit/949d79da2909c5e6a3246d14dfdd15bf8b12f794) applies to the total count of distinct named mid rows, yielding strict digit existence if its guaranteed clearance H exceeds 1/14. For k=1,2,3,4,5,6 the sufficient min b_i are 2,3,4,9,16,43 respectively (for k6, the sharp *closed* cutoff37 yields exactly 1/14, so strict moves to next order block, Q=43). This is an existence criterion for lifted digits only, followed by the signed conductor; no global residual taxonomy claim.

## 2. Explicit real chart repair and real mixed-ray obstruction

Take q13,a1,c1=6, P={1,2,3}, top E={0,1,2,3,5,8,13,21}, one half ray r=1,b=2,c=0,F={0,3}, V divisible by26. All core/top digits are interior. d0=6 yields mid digits 6,0 mod26. The f=3 row wraps near the upper edge and fails for all V>504/26, including the asymptotic regime. Lift j=-1 -> delta=-7 gives mid digits19,13. Exact conductor T=686/5, controlled by e=21 (scaled top digit 11, x=147). Hence all admissible V divisible26 and >=156 certified. Positive alternative delta=19 has T=1330; centering matters. This is a genuine improvement of a chosen source-style chart, not an assertion that no other ruler works.

An incompatible rooted packet, not a global counterexample: keep q13,a1,c1=6; P={1,2,3}; E={0,1,2,3,5,8,13}; V=0 mod52. Half ray F={3} accepts only odd j mod2 because digits 0/13. Quarter ray r=1,b=4,c=0,F={5,11} yields pairs (38,14),(51,27),(12,40),(25,1) for j=0,1,2,3, respectively. Strict band at modulus52 is (52/14,676/14). Thus J_quarter={0,2}, J_half={1}. Each ray separately admits a persistent chart; no CRT clique joins them. All these are actual integral speed labels, positive and distinct for sufficiently large V; thirteen coordinates total. Neither failing digit is exactly on a band edge, so any bounded-delta lift on this chosen ruler fails asymptotically. A different a,c1,q, or a more general time, might still work (and no LRC counterexample is claimed).

## 3. Exact finite certificate for the 36 named S246 ray classes

Use precisely earlier census's three shapes P=1..5, mid0..1; P=1..3, mid0..3; P=9..13, mid0..1, top0..5. Six rays (1,2),(2,3),(1,3),(3,4),(1,4),(4,5) with c=0,1. Fix q8 throughout. There are 288 admissible V-residue classes mod(qb) across these shapes. Old least delta alone fails a whole residue class: P1..3, mid0..3, half ray c=0, V=6 mod16. Signed nearest delta repairs all 288. Full high-digit bank repairs all and lowers conductor further.

    bank                      digit failures   largest T     last no-wrap uncertified integer V
    least delta                1                91            83 among surviving classes
    nearest sign (-,+)          0                91            83
    all b lifts, each signed    0                1092/17       51

The last full-bank limiter is P9..13, r/b=3/4,c=1,V=19 mod32; a=1,c1=7,delta=12, T=1092/17. Thus **every admissible positive distinct family in these 36 classes at every V>=52 has an explicit strict qV-denominator witness**, replacing the earlier V>=84 direct chart certificate with a more elementary small ruler construction. Smaller heights are already covered by the S246 exact direct sweep (only V=8 AP exception). No claim that this bank is globally optimal outside the strict-digit no-wrap chart. Exact checks: 288 residue classes, 11,232 physical speed checks at first admissible V>=52 beyond the threshold and its two later rungs.

```python
from fractions import Fraction as F
q=8;E=list(range(6))
shapes=[(list(range(1,6)),[0,1]),(list(range(1,4)),list(range(4))),
        (list(range(9,14)),[0,1])]
best=[[],[],[]];fails=[0]*3;checks=0
for P,Fs in shapes:
 for r,b in [(1,2),(2,3),(1,3),(3,4),(1,4),(4,5)]:
  for c in (0,1):
   for v0 in range(q*b):
    if (r*v0-c)%b:continue
    mins=[None]*3
    for a in range(1,q):
     if any(a*p%q==0 for p in P):continue
     for c1 in range(q):
      if any((c1-a*e)%q==0 for e in E):continue
      D=(c1-a*v0)%q
      for j in range(-b,b):
       d=D+q*j
       bands=[(q,p*a%q,p*d) for p in P]+[(q,(c1-a*e)%q,-d*e) for e in E]+[
         (q*b,(r*(a*v0+d)-a*(c+b*f))%(q*b),-d*(c+b*f)) for f in Fs]
       if not all(M<14*z<13*M for M,z,x in bands):continue
       T=max([F(0),F(-d,a),F(d,q-a)]+[
             max(F(-14*x,14*z-M),F(14*x,13*M-14*z)) for M,z,x in bands])
       key=(T,a,c1,d)
       for i,eligible in enumerate([j==0,j in(-1,0),True]):
        if eligible and (mins[i] is None or key<mins[i]):mins[i]=key
    for i,x in enumerate(mins):
     if x is None:fails[i]+=1
     else:best[i].append((x,r,b,c,v0,P,Fs))
    T,a,c1,d=mins[2]
    V=v0+max(0,(max(51,T)-v0)//(q*b)+1)*q*b
    for w in [V,V+q*b,V+100*q*b]:
     S=P+[w-e for e in E]+[(r*w-c)//b-f for f in Fs]
     assert all(q*w<14*(s*(a*w+d)%(q*w))<13*q*w for s in S)
     checks+=len(S)
for i,arr in enumerate(best):
 print(i,fails[i],max(arr),max(((T[0]-v)//(8*b)*(8*b)+v,r,b,c,v,T,P,Fs)
                               for T,r,b,c,v,P,Fs in arr))
print(checks)
```

## 4. Three new archive roots and peer transfer

* [Congruence-grid whole-fiber interpolation](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/congruence-grid-whole-fiber-interpolation.md): lifting all sheets with directional interpolation requires extra gates; local line satisfaction alone is insufficient. Here explicit inverse CRT on j retains all named congruence classes. Can the directional-degree bound be adapted to a polynomial receiver encoding the compatible ray cliques without enumerating all B phases?
* [Defect-five exact rational interval branch certificate](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/defect-five-to-exact-rational-interval-branch-certificate.md): its interval recursion preserves actual strict witness cells. Our signed conductor carves a linear interval in delta and replaces the infinite candidate list by two closest lifts per chart. Could one apply the same signed ordering to the defect-five branch tree to improve its first primitive-height bound?
* [52 Pollock moment span / A000568 order certificate / hidden Cayley–Dickson clock](https://github.com/eliottcassidy2000/numerology/blob/main/52/README.md): the numeral52 here is the refined all-height bank and the joint half/quarter chart period qB; the Pollock span and tournament order are independent sightings. Can named residue gluing help isolate the matching structural rather than purely numerical coincidences?

Peer [S144 rooted K5 minor owner-packet](https://github.com/eliottcassidy2000/each-problem/commit/28f2ac9d1f77d2b853285912d19e4d6485813205) retains distinct exclusive owned stars; our CRT clique similarly enforces physical label compatibility instead of pairwise scalar counts. [Klein S299 mixed-projected-step wall](https://github.com/eliottcassidy2000/each-problem/commit/58d67aeb97fe984b018c7bfcf12cb5a2f0d8a3df) also requires the actual lifted step, whereas the old ray source fixes only the smallest delta. The shared mathematical structure is finite congruence lifting with marked ownership; no graph minor/LRC equivalence.

Status: exact strict-digit CRT compiler, explicit mixed-ray obstruction and chart repair, verified finite height improvement on named 36 classes. General test-data existence outside these shapes still open; next S248.
