# S71: Paley-seven genuine integral homology and modular rotation lattice

Source [S71](https://github.com/eliottcassidy2000/math/commit/ef15f82a6575f8c2ad51d8022699ca2365f4b06c) corrects the earlier per-eigenspace error, but proposes a much wider pattern. This transfer proves the actual integral module at p=7 in the distinct-vertex convention, not all Paley orders or the ordinary infinite path complex.

## Exact replay

Let vertices Z/7, arcs steps 1,2,4. Enumerate every allowed distinct-vertex path (no two-step shortcut filtering). For degree m let P count allowed paths; B the forbidden-row matrix, F the complete ambient alternating deletion matrix (including endpoints). Both are integral. Let b=rank B,f=rank F. Then rank Omega=P−b, rank d=f−b, beta_m=P_m−f_m−f_(m+1)+b_(m+1). All rows not appearing can be omitted. The following actual integer unit-pivot reduction leaves zero residual on BOTH matrices in all six degrees:

|m|P|b|f|Omega|beta|
|--:|--:|--:|--:|--:|--:|
|0|7|0|0|7|1|
|1|21|0|6|21|0|
|2|63|21|36|42|0|
|3|147|84|111|63|0|
|4|273|210|246|63|6|
|5|315|273|294|42|0|
|6|189|168|189|21|0|

Every nonzero Smith factor of B and F equals one. Consequently ker B commutes with arbitrary field change, and im d=im F∩allowed is saturated in the allowed module and in Omega (im F saturated in ambient). Integral homology is torsion-free. Thus these dimensions hold over EVERY field, including characteristic seven and over Z as free ranks.

Self-contained integer replay (Python pseudocode, dictionaries omit zero entries):
```python
from itertools import permutations
def arc(a,b): return (b-a)%7 in (1,2,4)
def allowed(p): return all(arc(a,b) for a,b in zip(p,p[1:]))
def pivots(cols):
    cols=[dict(v) for v in cols]
    r=0
    while True:
        hit=next(((j,i,g) for j,v in enumerate(cols)
                              for i,g in v.items() if abs(g)==1),None)
        if hit is None: return r, sum(bool(v) for v in cols)
        j,i,g=hit
        w=cols.pop(j)
        for v in cols:
            a=v.get(i,0)
            if a:
                for k,z in w.items():
                    t=v.get(k,0)-a*g*z
                    if t: v[k]=t
                    else: v.pop(k,None)
        r+=1
for m in range(1,7):
    P=[p for p in permutations(range(7),m+1) if allowed(p)]
    F=[{p[:j]+p[j+1:]:(-1)**j for j in range(m+1)} for p in P]
    B=[{f:z for f,z in v.items() if not allowed(f)} for v in F]
    print(m,len(P),pivots(B),pivots(F))
```
The lexicographic path order and deletion order match the executed JS sparse integer elimination. Unit pivot column operations clear its row in all other columns; unit row operations then clear its column without changing the remaining block. The replay gave ranks in table and residual =0 throughout; independent sparse rational elimination and mod 2,7,29,101 yielded identical ranks.

## Rotation module, not just ranks

A free root action of C_p on allowed and forbidden paths makes Omega_m a free integral group-ring module: the forbidden matrix splits by first vertex before character evaluation. Reference [root split](https://github.com/eliottcassidy2000/each-problem/commit/0994a7e2139587e28e7ca69fb02c6e2ab324a6bb). Its virtual Q-character, alternating over the degrees, is (sum_m (-1)^m rank(Omega_m)/p) times the regular character. Here the alternating sum is 7, H0=Q trivial and all other homology except H4 vanishes. Therefore H4 over Q is the nontrivial six-dimensional rational irreducible representation, not a free copy of the regular representation. The integral norm 1+g+...+g^6 annihilates H4 since its rationalization acts by zero and H4 is torsion-free.

Hence H4 is a torsion-free rank-one Z[zeta_7]-module, isomorphic to a fractional ideal in Q(zeta_7). The cyclotomic ring is its full ring of integers. Its class number is one: the Minkowski bound (4/pi)^3 (6!/6^6) sqrt(7^5) < 5; primes over 2 have residue degree 3, norm 8, over 3 degree 6, norm 729, and no prime ideal of norm 2,3,4 exists. Every class has an integral ideal of norm at most 4, so it is principal. Thus H4 integrally is Z[zeta_7], equivalently the augmentation ideal (g−1) Z[C7]. In characteristic seven this gives exactly one Jordan block of size 6 for g−1, not six trivial modules; in coprime characteristic the eigenvalues are each of the six nontrivial seventh roots once over a splitting field. This identifies all rotation modules, not an arbitrary choice of integral basis.

General corollary: for a finite distinct-path complex free over k[C_p] in char p, with H0=k and homology otherwise confined to degree r>0, the nonprojective part of H_r is the (r+1)-st syzygy of k. Proof: remove the exact upper tail, splitting each embedded free module because the finite group algebra is self-injective; the resulting exact chain ending at H0 gives the syzygy up to free summands by Schanuel. Over k[t]/(t^p), the syzygies alternate (t) and (t^(p−1)), so H_r has exactly one nonprojective block, of size p−1 for even r and size 1 for odd r, with any remaining blocks size p. No analogous concentration theorem asserted for larger Paley orders. This is a positive-characteristic explanation of why count matching does not imply a split deck.

Niche source links: [same-fiber Laurent rotation](https://github.com/eliottcassidy2000/math/commit/939c54fe9dd39fe9a2585c4f7f8a235fdd0a4448) motivates marked root transport; [reciprocal Laurent trace gate](https://github.com/eliottcassidy2000/math/commit/7c904c6b222674daee8ae0cdc1c46a091274e723) separates the common characteristic polynomial from actual module splitting; [exact monomial ramification](https://github.com/eliottcassidy2000/math/commit/76ee910fc497a988246c4aba6720347670fb5978) suggests retaining the bad-prime ramification at 7. The peer's coefficient-wise Laurent normalization in the GLn thread is analogous: a finite exact spanning certificate recovers what an analytic scalar read cannot. Here unit pivots and the cyclotomic ideal class, not just the total Betti number, certify the integral rotation module.