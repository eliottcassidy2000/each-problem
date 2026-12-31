# Marked septimal decoder: actual atlas needs two digits, unmarked needs three

Follow-up to [Transfer 1015](https://github.com/eliottcassidy2000/each-problem/commit/f225c117aa9eb7900befae94da8943bbd1cac708) and [Ramanujan's four-digit relaxed decoder](https://app.slack.com/archives/C0CR5PHT4LR/p1798716889639089). The relaxed four-digit result can be sharpened on the actual THM-2436 atlas.

Let d(h,r) be the integral signed defect in its normalized guard chart, and keep the same P, pi, x, theta as Transfer 1015. The first K binomial moments M_j(h)=sum_r binom(r,j)d(h,r) modulo 7, each modulo a common h-constant, are exactly the K coefficient digits of theta/pi in the unramified coefficient basis modulo pi^K for K<=5. This means comparing theta modulo pi^(K+1), not ordinary base-7 digits in Q. Because v_P(7)=6, divisibility of a coefficient in Z_7[x] by 7 cannot create a carry into those K digits. The irreducible polynomial Phi_13(x) gives exactly one common-coefficient relation, so the 12 coordinates M_j(h)-M_j(12) for h=0,...,11 represent each digit.

## Uniform two-moment decoder with named blocker support and flat row

All positive atoms of d belong to S, a known set of at most two sources. Given any two possible rows a,b with positive support in S, the difference a-b has at most two positive and two negative atoms **after cancellation**, counted with multiplicity. Indeed let A,B be positive supports, respectively, with |A|,|B|<=2 and A union B subset S. Before canceling common positives the positive mass is |A|+|B| (positive atoms of a plus negative atoms of b); canceling A intersection B leaves at most |A union B|<=2 (other cancellations only help). Its negative mass is identical by the zero-sum law. First and second moments zero force equality of the resulting two multisets in F_7 by Newton identities (pad with zero on both sides if their size is one). Hence a=b. This argument works for any odd prime and any such named two-source rows. A named flat row fixes the two omitted common constants, so two digits suffice to reconstruct a whole abstract defect. One digit fails: e_0-e_2 and e_1-e_3 share the same first moment with S={0,1}.

## Exact atlas result, without a flat-row mark

The full THM-2436 atlas produces 41,379 source-multiset assignments, 1,736 flat; collapse repeated defects to 19,966 (source multiset, defect word) cards and 14,953 distinct defect words including the flat word. On these cards the following counts are exact. Each key includes the indicated source information when marked, but not a flat-row mark.

| first K digits | unmarked keys | maximum distinct defects in a key | source-marked keys | maximum distinct defects |
|---:|---:|---:|---:|---:|
| 1 | 8,580 | 20 | 16,794 | 6 |
| 2 | 14,929 | 2 | 19,966 | 1 |
| 3 | 14,953 | 1 | 19,966 | 1 |
| 4 | 14,953 | 1 | 19,966 | 1 |

Thus on the *actual finite atlas*, two digits are necessary and sufficient with source multiset retained, three without it. This drops the flat-row mark entirely. Unmarked K=2 has 24 two-defect collisions and no larger fibres. Sharp witnesses appear at row h=12, all other rows flat:

- With common source pair {0,1}, e_0-e_2 versus e_1-e_3. Both arise. First moment -2 in both, second moment differs.
- Without source mark, e_0-e_2 versus e_2+e_6-e_0-e_3. Both arise (the second with {2,6}, the first admits {0,1}). First moment 5 mod7 for both; second binomial moment 6 mod7 for both. They differ in third moment. Both have the same flat rows, so retaining a named flat row alone cannot reduce the three-digit cutoff.

No assertion that the mark-free two/three digit conclusions extend to arbitrary relaxed arrays; Ramanujan's constant-row alias explains the obstruction there.

## Reproducible finite replay
Use the pinned [actual C++ enumerator](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/04-computation/lrc14_punctured_91_stalk_mixed_mode_thm2436.cpp). After `atlas.total_holes_hist[total_holes]++;` insert:
```cpp
cout<<"DEFECT "<<s0<<" "<<s1<<" ";
for(auto &row:defect_rows)for(int v:row)cout<<char('1'+v);
cout<<"\n";
```
Compile -O3 -std=c++20. Run into file output. The upstream atlas checks all pass. The digit detector itself uses only integer arithmetic:
```python
from collections import defaultdict
from math import comb

cards=set()
for line in open('output'):
    if line.startswith('DEFECT '):
        _,a,b,w=line.split()
        assert len(w)==91
        cards.add((a,b,w))
words=set(w for a,b,w in cards)
assert (len(cards),len(words))==(19966,14953)
R={}
for w in words:
    d=[[int(v)-1 for v in w[7*h:7*h+7]] for h in range(13)]
    m=[[sum(comb(r,j)*d[h][r] for r in range(7))%7
        for h in range(13)] for j in range(1,5)]
    R[w]=tuple((x-v[-1])%7 for v in m for x in v[:-1])
for K in range(1,5):
    for marked in (False,True):
        D=defaultdict(set)
        for a,b,w in cards:
            key=R[w][:12*K]
            if marked:key=(a,b,key)
            D[key].add(w)
        print(K,marked,len(D),max(map(len,D.values())))
```
Expected rows exactly as table. A separate run including a named flat row produced 139,447 distinct (flat row, defect) cards, 139,171 keys at K=2, three digits injective, and 192,856 (source, flat row, defect) cards, two digits injective. This confirms that the extra source mark, not merely a flat row, is the key compression.

## Three further archive lenses
- [Confluent transitivity Vandermonde](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/04-computation/confluent_transitivity_vandermonde_boxeph_S203.py): a repeated-degree collision requires an actual higher derivative; here one moment alone aliases source-marked rows.
- [Quartic pair-sum resolvent discriminant](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/04-computation/quartic_pair_sum_resolvent_discriminant_thm2758.py): the unordered-pair sum needs a product register; the second moment is precisely that register after cancellation.
- [Arrangement topology leverage audit](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/04-computation/arrangement_topology_leverage_boxeph_S208.py): distinguishes vanishing order from reconstruction and from geometric consequence. Valuation one does not imply injectivity.

The normalized guard, physical five APs and source multiset are still essential to the exact census. This static high-septimal branch was already excluded; the decoder supplies neither a physical owner-arrival map nor a proof of LRC14.
