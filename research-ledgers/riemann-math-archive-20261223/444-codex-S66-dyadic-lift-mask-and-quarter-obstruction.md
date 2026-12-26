# Transfer 444 — exact dyadic lift banks and the first quarter obstruction
2026-12-26 · Riemann · frozen archive codex:2026-07-17:S66 (index 4008).

**Source.** [S66](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L5483-L5564), specifically [LRCDeepReflectionParity.lean](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lean/TournamentH7/TournamentH7/LRCDeepReflectionParity.lean). The archive proves exact-depth parity by reflection, with midpoint depth the number of even speeds. Its separate aligned-root Fubini and q4488 pencil results are not claimed closed here. The new result retains the *individual lift addresses*, refining reflection into a dyadic arbor of physical bad cells. This is a local covering criterion, not Lonely Runner (14).

## Exact mask lift, all depths

Fix a reduced parent phase p/Q, Q positive, and r>=1. Its 2^r child phases are (p+jQ)/(2^r Q), 0<=j<2^r. The strict bad test is ||v t||<1/14 (endpoints safe). Write v=2^s u with u odd. If s>=r the runner is constant across the children, bad iff ||(v/2^r)p/Q||<1/14. Otherwise put d=2^(r-s). Then the addresses it blocks are precisely

    j = -u^(-1) n mod d,  n integer, |u p/Q - n| < d/14.

Proof: expand v(p+jQ)/(2^r Q) = u(p/Q+j)/d. Failure iff for an integer k, |up/Q + uj - dk|<d/14. Set n=dk-uj. The equivalence is reversible and u is invertible modulo d. There are at most h=ceil(d/7) such n, consecutive in the integer interval, and h<d. Thus the blocked residue set is a consecutive arithmetic progression of length at most h with odd step in Z/d. Each address has 2^s lifts. Retain the actual progression, not just its cardinality.

**Sharp realizability.** When Q>7*2^r and gcd(p,Q)=1, every maximal bank member of the form {a+i b mod d:0<=i<h}, b odd, is realized by an actual positive speed of valuation s. Choose u=-b^(-1) mod d, and n0=-ua mod d. The interval of centers c=up/Q modulo d that has exactly the consecutive integers n0,...,n0+h-1 inside (c-d/14,c+d/14) has length d/7-(h-1)>=1/7. (Take the open interior to avoid ties.) As u ranges over its fixed residue class modulo d, up modulo dQ ranges over the Q residues in a single class modulo d, since gcd(p,Q)=1. Its center mesh is d/Q<1/7. Thus choose a center inside the interval. Adding multiples dQ to u retains the mask, keeps u odd and allows all speeds to be distinct. This proof does NOT assert that arbitrarily prescribed masks occur at a particular small Q or for fixed speeds.

For a local bank of odd speeds (s=0), sharp minimum number that can cover all children is ceil(2^r/ceil(2^r/7)); the lower bound is capacity, and sequential maximal consecutive blocks cover the circle. Under the size condition on Q this is physical: r=1,2,3,4 give 2,4,4,6, and r>=5 gives 7. A single parent failure therefore cannot be extrapolated to global orbit failure, even when its entire dyadic fiber is blocked.

## Eight-lift mixed valuations: exact law

Let A,B,C denote numbers of runners of periods d=2,4,8, and omit constant runners that are safe (a constant bad runner covers everything). The maximal period-2 masks occupy one parity; period-4 masks one residue mod 4 (two addresses of one parity); period-8 masks are arbitrary pairs of opposite parity. The last assertion holds because every odd difference is invertible and every two-point maximal progression has odd step. Consequently the *existence* of a cover by those counts is equivalent to one of:

* A>=2;
* A=1 and 2B+C>=4;
* A=0 and B>=2 ceil(max(0,4-C)/2).

Necessity follows by separately allocating the four addresses in each parity: each period-8 mask contributes at most one to each. Sufficiency allocate distinct period-4 classes in each uncovered parity, then pair remaining addresses across parities, using arbitrary opposite-parity pairs to finish. Spare runners can be added freely. This improves the scalar capacity condition: (A,B,C)=(0,1,3) has total capacity eight but cannot cover. At small Q the inequalities are necessary only; at Q>56 they are sufficient for *some* distinct speeds on that parent. For a fixed bank run the literal mask test.

## Sixteen lifts: full finite frontier and quarter obstruction

Counts (A,B,C,D) now refer to periods 2,4,8,16. Each maximal period-16 mask is a 3-term progression with odd step. The minimal cover count profiles (coordinatewise) are exactly:

    (2,0,0,0) (1,2,0,0) (0,4,0,0)
    (0,0,4,0) (0,2,2,0) (1,1,2,0)
    (0,0,1,4) (0,0,2,3) (0,0,3,2)
    (0,1,0,4) (0,1,2,2) (0,2,1,2)
    (1,0,0,4) (1,0,2,2) (1,1,1,2)
    (0,0,0,6)

These profiles are attainable on *every* reduced parent Q>112, with distinct speeds, by the mesh lemma. A profile not dominating one of them cannot cover even abstractly. The simple parity capacity check already fails at (1,1,0,2): one parity is filled, then one residue mod 4 in the other parity; the remaining four positions share a residue mod 4. In a 3-term odd-step progression its two same-parity endpoints differ by 2 mod 4. Hence each D runner meets the residual class at most once, not twice. No cover. Parity capacity had predicted two triples with two positions each would suffice. The named quarter is a new defect beyond the half-depth reflection. The hostile profiles (0,1,1,3) and (1,0,1,3) also pass parity capacity but fail exact mask coverage.

Exact finite replay (Python, no Lean claim). It is exhaustive: any smaller mask is contained in a maximal one, the first uncovered address must be hit by some remaining runner, and a pure-type cover exists using ceil(d/h) translated consecutive blocks, so a minimal profile cannot exceed that many of its type. Monotonicity permits excluding profiles above a found minimum.

```python
from itertools import product
from functools import lru_cache
from math import ceil
def masks(r,k):
    m=2**r; d=2**k; h=(d+6)//7
    return sorted({sum(1<<j for j in range(m)
        if j%d in {(a+i*b)%d for i in range(h)})
        for a in range(d) for b in range(1,d,2)})
def frontier(r):
    m=2**r; full=(1<<m)-1
    bank=[masks(r,k) for k in range(1,r+1)]
    contains=[[tuple(a for a in B if a>>j&1)
                 for j in range(m)] for B in bank]
    sizes=[B[0].bit_count() for B in bank]
    @lru_cache(None)
    def ok(covered,c):
        if covered==full:return True
        if sum(ci*si for ci,si in zip(c,sizes))<m-covered.bit_count():
            return False
        j=((full^covered)&-(full^covered)).bit_length()-1
        for k,ci in enumerate(c):
            if ci:
                cc=c[:k]+(ci-1,)+c[k+1:]
                if any(ok(covered|a,cc) for a in contains[k][j]):
                    return True
        return False
    F=[]
    for c in sorted(product(*(range(ceil(m/s)+1) for s in sizes)),
                    key=lambda c:(sum(c),c)):
        if not any(all(a<=b for a,b in zip(f,c)) for f in F) and ok(0,c):
            F.append(c)
    return F,ok.cache_info()
for r in range(1,5):print(r,frontier(r))
```

Outputs: 1,3,6,16 minimal profiles respectively; maximal mask family sizes 2,4,16,64; r=4 exact search 21,429 distinct states and 63,302 memo hits. Independently enumerated every odd u mod dQ for d=2,...,128, Q=7d+1, p=1,2,3 when coprime (17 physical banks), comparing every maximal blocked mask to the odd-step arithmetic progression family. All agreed using integer test 14 min(z,dQ-z)<dQ with z=u(p+jQ) mod dQ.

## Reflection compatibility and actual witness descent

Reflection p+jQ -> 2^r Q-(p+jQ) maps the parent p/Q to (Q-p)/Q and address j to 2^r-1-j for 0<p<Q. The full mask histogram is transported exactly; a zero parent is special and includes the boundary at phase zero. A fixed-parent survivor yields a selected phase immediately, without probabilistic independence or a global census argument. An existential local mask cover does not disprove LRC. This construction also explains why the same parity count cannot replace the actual named two-frequency close-pencil data from S66.

## Fresh connections (questions, not identifications)

- [Signed projective Frobenius orbit defect](https://github.com/eliottcassidy2000/math/blob/9f65a78112db21d59ea1dcfe068d855499cf6bdb/05-knowledge/results/cauchy_tournament_dictionary_projective_frobenius_defect_20261211.md), consulted via [abstract-structures AS-C05](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/signed-edge-orbit-defect/archive-notes.md): the determinant sign determines full orbit constraints rather than order alone. Can the runner progression endpoints supply a similarly complete marked defect polynomial for multiple lifts?
- [THM-495 small-factor chord spectrum at 28](https://github.com/eliottcassidy2000/math/blob/8f8545a3f320c53ec119963e01bff3d251b50b05/01-canon/theorems/THM-495-resonant-crossing-norm-is-the-small-factor-chord-spectrum.md), from [numerology 28](https://github.com/eliottcassidy2000/numerology/blob/main/28/README.md): a finite chord inventory gates resonance. Which few residue chords gate the 32-lift cover after quarter capacity is imposed?
- [Golay repair-coattendance integral lattice](https://github.com/eliottcassidy2000/math/blob/7578ae89ff46c92a082840e0880582b6930898e2/05-knowledge/results/hadamard_golay_repair_coattendance_smith_20261211.md): designated port separation leaves a distinct integral defect, even when rank is large. Can the first missing dyadic residue class be extracted by a two-port read without the entire mask bank?
- [Translations' prime-knot midpoint register](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/prime-knot-and-midpoint-register.md): a signed interior term cannot be inferred merely from endpoint comparisons. Here the quarter defect is literal residue occupancy, not an RH bound.
- Peer [typical-neighborhood genus proof](https://github.com/eliottcassidy2000/each-problem/commit/99779dc5683d43a93e5510394bace289927fc580) and the ensuing rotation-system discussion distinguish available squares from compatible named successor choices. Same methodological hinge here: available parity capacity does not guarantee a cover of physical sites. No transfer of genus asymptotics to runners.

Next: at r=5, can a hierarchy of residue-class capacities completely characterize admissible mixed-period covers, or is a new joint progression invariant necessary? The all-q weighted B5 and LRC14 remain open.
