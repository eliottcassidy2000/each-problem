# S359b transfer: exact three-protector endpoint components for q≥9

30 December 2026. **Proved** for physical owner endpoint rows. This strengthens the archived [endpoint-protection S359b](https://github.com/eliottcassidy2000/math/commit/913d0fa5506cab64ff7f525b0854a7eb7be09ff1) and the [two-protector component theorem](https://github.com/eliottcassidy2000/each-problem/commit/66b9d51a5ad88ea9650496520f9436e9010543de). It is not unrestricted Lonely Runner.

Fix q≥9, owner v, protector w=g b where v=g a and gcd(a,b)=1. On owner endpoints t_j=(qj+1)/(qv), the strict protection slots j modulo a are given by

    −a<z<a, z≡b mod q, b j≡(z−b)/q mod a.

Write P for their number. Then P≤ceil((2a−1)/q), and successive allowed z give successive j in the arithmetic progression of difference b⁻¹ mod a. A period-one protector is either empty or a literal shield qv|w; a nonempty period two protects a single parity. For the connected components of the reduced-period gcd graph the unprotected endpoint count factors by CRT, so one component must cover entirely if the whole row is covered.

## Exact classification

A set of at most three other speeds covers the whole marked row if and only if it contains one of these named slot configurations:

1. A literal shield.
2. Two period-two protectors with opposite parities.
3. Three period-three protectors occupying all three residues modulo 3.
4. One period-two protector and two period-four protectors whose singleton slots are the two residues of the **uncovered** parity.
5. **Only q=9:** three period-six protectors with two-slot sets {0,1}, {2,3}, {4,5}.
6. **Only q=10:** two period-six protectors with sets {0,1}, {3,4}, and a period-three singleton {2}.

Thus q≥11, including the 13-runner reduced threshold q=14, has exactly the four general motifs. In particular if every nonempty CRT component has at most three protectors and none has a listed motif, the owner gives an actual rational lonely witness.

### Proof: none of the completeness tests are average-only

Apart from shields and period two, each protector has density at most 1/3. For q≥11 and a≥4, the density is strictly below 1/3: for a≥6 use ceil((2a−1)/11)≤(2a+9)/11<a/3, and a=4,5 check directly. At q=9,10 the only extra equality is a=6 with P=2, by the same bound and checking a=4,...,7. Period 3 attains 1/3 only at a singleton slot.

If there is no period two or shield, three protectors must therefore have density exactly 1/3 each and their lifts must be disjoint. For q≥11 this is precisely motif 3. For q=9 and a=6, the only two-z possibilities are (−5,4),(−4,5); enumerating b modulo 54 with gcd(b,6)=1 gives exactly the three adjacent pairs in motif 5. For q=10, z=−5,5 and b modulo 60 gives exactly the two adjacent pairs in motif 6. A period-three singleton lifts to two residues distance 3 apart, so two period-three slots plus one adjacent pair cannot partition the six residues. At q=9 two distinct adjacent pairs leave an adjacent pair rather than distance 3, so the one-period-three/two-period-six mixture cannot work. At q=10 the two available pairs leave {2,5}, exactly the period-three singleton {2}. This gives all cases without a period-two protector.

Now suppose one period-two protector is present. If a second period-two protector covers the same parity, nothing is gained on the opposite parity; if it covers the opposite parity motif 2 already holds. With no motif 2, focus only on the uncovered parity. For an odd period a>1, CRT gives the same density as on the whole row, at most 1/3. For an even period a≥6, b is odd and consecutive protected slots alternate parity, so conditional density is at most 2 ceil(P/2)/a. At a=6, P≤2 and this is at most 1/3; at a≥8 use 2 ceil(P/2)≤P+1≤(2a+2q−2)/q<a/2 for q≥9. Period four has at most one slot, so conditional density is at most 1/2, attaining 1/2 precisely on the parity containing its slot. With only two remaining protectors, covering the uncovered half needs both conditional densities exactly 1/2 and distinct slots. These are exactly motif 4. The listed motifs visibly cover the full row. QED.

Examples with v=12: q=9 protectors (10,46,26) attain motif 5; q=10 protectors (10,50,40) attain motif 6; q=11 protectors (6,33,27) attain motif 4. These are local full-row obstructions, *not* full open covers or LRC counterexamples. Need prove a good owner or other witness on arbitrary speed sets.

## Exact exhaustive replay

All 11,703,240 triples of distinct protectors in q=9..18, owner v=1..36, protector w=1..60 excluding v; all matched. Under the priority order 1,2,4,3,5,6, the respective motif counts were 138758,12737,1002,2328,13,9; the rest fail to cover.

```python
from itertools import combinations
from math import gcd
from collections import Counter
counts=Counter();total=0
for q in range(9,19):
 for v in range(1,37):
  rows=[]
  for w in range(1,61):
   if w==v: continue
   a=v//gcd(v,w);b=w//gcd(v,w)
   slots=tuple(j for j in range(a) if min((b*(q*j+1))%(q*a),(-b*(q*j+1))%(q*a))<a)
   mask=sum(1<<j for j in range(v) if j%a in slots)
   rows.append((a,slots,mask,a==1 and b%q==0))
  allbits=(1<<v)-1
  for R in combinations(rows,3):
   P2=[s[0] for a,s,_,_ in R if a==2 and len(s)==1]
   P3=[s[0] for a,s,_,_ in R if a==3 and len(s)==1]
   P4=[s[0] for a,s,_,_ in R if a==4 and len(s)==1]
   P6=[s for a,s,_,_ in R if a==6 and len(s)==2]
   typ=None
   if any(sh for _,_,_,sh in R):typ='shield'
   elif len(set(P2))==2:typ='2+2'
   elif len(P2)==1 and len(P4)==2 and len(set(P4))==2 and all(j%2!=P2[0] for j in P4):typ='2+4+4'
   elif len(set(P3))==3:typ='3+3+3'
   elif q==9 and len(set(P6))==3:typ='6+6+6'
   elif q==10 and len(set(P6))==2 and P3==[2]:typ='3+6+6'
   truth=(R[0][2]|R[1][2]|R[2][2])==allbits
   assert truth==bool(typ)
   total+=1
   if typ:counts[typ]+=1
assert total==11703240
assert counts=={'shield':138758,'2+2':12737,'2+4+4':1002,'3+3+3':2328,'6+6+6':13,'3+6+6':9}
```

## Crosswalk to the current collaborator discussion

- [Ramanujan's conditional CRT / C=24 obstruction](https://github.com/eliottcassidy2000/proven-conjectures/commit/5aca7ca049b29b62048ccb034463cc9b2c0c84b6): overlapping prime supports cannot be replaced by pairwise marginals. Here the period-three/period-six q=10 mixture is a concrete common-residue joint cover, not inferred from independent density.
- [Fermat C095 square-sum exchange](https://github.com/eliottcassidy2000/each-problem/commit/2f34bdd6591f80217af2ee8b8b791182f1938f9f): a numerical equality of square labels is not sufficient for literal endpoint repair; likewise equal 1/3 masses need the actual named slot partition, and q=9 and 10 differ even at the same masses.
- [Archived finite endpoint feasibility](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/07-reflections/lrc14-finite-endpoint-feasibility-codex.md) asks for a smaller structural endpoint sieve instead of an enormous lcm grid; this provides the exact local three-clock sieve. [Archived gcd tax](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-1283-terminal-endpoint-transfer-and-gcd-tax.md) keeps physical endpoint conditions separate from aggregate score. [Old folded-unit divisor transfer](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-772-folded-unit-grid-divisor-transfer.md) similarly retains parity as a literal sheet mark. These are structural transfers, not evidence that the global sparse-component hypothesis holds.
