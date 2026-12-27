# Transfer 2183 — exact first crossing for ALL rectangular square/Eisenstein boxes and ALL shell radii

Source https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L55262 (S4, degree–radius tension). The archived six-family search gives lower bounds on arbitrary patches; it cannot establish their global optimality. Here an exactly exhaustive result for a sharply delimited rectangular fiber class, over every norm rather than a sampled radius menu.

Let L×M be the full coordinate box in Z² or Z[ζ6], with squared form Q(a,b)=a²+b² or a²+ab+b². Scaling by 1/√D yields exactly
E_D(L,M)=Σ_{(a,b):Q(a,b)=D, a>0 or (a=0,b>0)} (L−|a|)_+(M−|b|)_+.
This counts each undirected displacement once. Every possible positive norm that contributes to a given box occurs in the finite range 0≤a<L, |b|<M; therefore tallying that entire range is an exact all-norm census, not a finite sample of norms.

Enumerate L≤M and LM≤132 for square, LM≤49 for triangular. Symmetry permits swapping L,M. Results: square's first >3N is **N=130**, uniquely (L,M,D)=(10,13,25) up to swapping, E=391. Eisenstein's first is **N=49**, uniquely (7,7,7), E=148. Compared to the archive's square D=5 benchmark, increasing to D=25 improves the best rectangular area from132 to130 despite larger radius; the boundary penalty is not a simple monotone function of D.

Direct formulas for the winners when dimensions exceed coordinate displacement maxima:
- square D=25: E=6LM−19(L+M)+48, at 10×13 =391.
- square D=5: E=4LM−6(L+M)+8, first strict at11×12 (132,398), not 11².
- Eisenstein D=7: E=6LM−12(L+M)+22, at7² =148.
- Eisenstein D=13: E=6LM−16(L+M)+38, first at9×10 (90,274).
These exact affine boundary coefficients clarify the old heuristic perimeter law; smaller boxes still use the positive-part formula.

Reproducible exhaustive code:
```python
from collections import Counter
for eisen,lim in [(False,132),(True,49)]:
    best=lim+1; wins=[]; checks=0
    for L in range(1,lim+1):
        for M in range(L,lim//L+1):
            d=Counter()
            for a in range(L):
                for b in range(1-M,M):
                    if a>0 or b>0:
                        Q=a*a+b*b+(a*b if eisen else 0)
                        d[Q]+=(L-a)*(M-abs(b))
            for D,E in d.items():
                checks+=1
                if E>3*L*M and L*M<=best:
                    if L*M<best: best=L*M; wins=[]
                    wins.append((L,M,D,E))
    print(eisen,best,wins,checks)
```
Outputs exactly 22,233 square box-norm checks and 2,513 Eisenstein checks. No box with bigger area can alter the first crossing; all smaller areas and all their contributing norms were enumerated. This says nothing about arbitrary sparse or rotated-coordinate lattice patches, nor that the rank-2 minimum is 32. The 28-point Moser witness is unaffected.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/869ce0a81061eaa16a5c12badba41a0d4d22ac62 — opus-2026-03-19-S92b: O(1) cycle detection via formal group — deadlock, dependency, GC, routing loop demos; cycles = evidence cancellation; best as sieve before DFS
- https://github.com/eliottcassidy2000/math/commit/244cea606b15971190e5ba0224abb636a91c2f96 — oracle-2026-06-06-S686: THM-418 lattice chromatic dichotomy -- square UDG=2, triangular/Eisenstein UDG=3 at every norm; single 2D lattices never force chi>=4 (eliminates 
- https://github.com/eliottcassidy2000/math/commit/0090bb24b0ff0c1a3856bba02d8f73cb0292aa3e — codex-2026-06-21-S69: checkpoint session metadata before odd-support work
