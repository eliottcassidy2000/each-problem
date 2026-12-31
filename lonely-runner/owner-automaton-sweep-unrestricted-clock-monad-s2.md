# Monad-compute S2: exact sweep and unbounded-clock compiler

The [actual S2 source](https://github.com/eliottcassidy2000/math/blob/7a13c858519e01f86d8c40268d30fede0226765d/04-computation/lrc_rank1_twoblock_intrewrite_monad.py) replaces Fraction arithmetic by a common integer denominator. It still tests every runner on every gap between breakpoints, and caps its candidate w at 200 (and a prior wmax). Its reported 11,000 random empty residual rows are not an exhaustive theorem.

Let S be nonempty positive integer speeds, n>=5 and L=lcm(S), D=nL. Put G={t mod1 : every ||ut||>1/n for u in S}. A candidate w is accepted exactly when G is contained in the closed bad set of speed nw, i.e. when every open component of G lies in a single closed tooth of that bad comb.

## Sweep

For each speed u, the bad teeth have start and end coordinates (kn−1)L/u and (kn+1)L/u modulo D for k=0,...,u−1. At the starts add +1, at the ends add −1. Sort all event sites and combine signed multiplicities on ties. Immediately to the right of zero the active count is |S|, since every speed has a tooth containing zero. Sweep increasing sites; a cell is safe iff the active count is zero. No open safe component wraps through zero. No event site is safe, because at least one tooth includes it. This obtains the literal strict-safe components with O(sum(S) log(sum(S))) event work rather than rescanning every runner per cell. It uses arbitrary exact integers; L need not fit a machine word. A literal independent midpoint implementation agrees in all 6,132 cases n=3..14 and nonempty subsets of [1,9].

## No arbitrary clock cutoff is necessary

For each safe component [a/D,b/D] (closure), the containment test is exactly
`min(r,2D−r) <= 2L − nw(b−a)`, r=nw(a+b) mod 2D.
The interval must fit into a single bad tooth because the teeth are disconnected. Thus for G nonempty every possible integer w is at most
`K=floor(2L/(n max(b−a)))`.
This is an unconditional input-derived ceiling, independent of the source's separate wmax. Test all remaining positive w <= K to decide emptiness over the entire positive clock family. If G is empty the containment is vacuous and the source excludes the row.

There is a further exact decimation. Let g=gcd(S). For a single safe t all its translates t+j/g remain safe, 0<=j<g; the nw phases are equally spaced at order g/gcd(g,nw). This set cannot lie in a circle arc of length 2/n<1/2 unless its order is one. Thus **g divides nw**, and w is a multiple of g/gcd(g,n). Divide all speeds by g and inspect the corresponding reduced added speed nw/g to remove the replicated component bank entirely.

A literal warning about the fixed cap: n=5, S={1005,2010,3015}. The full sweep has 2010 components, with largest gap numerator 2 in its denominator D=30150. K=1206 and the clock stride is 201. The *only* surviving w is 804 (added speed 4020); the legacy cap 200 falsely reports empty on this input. This is outside the source's gcd-normalized sampling driver, and is not a counterexample to its restricted conjecture. It is just the consecutive four-speed equality family scaled by 1005. Replacing the artificial cap by the actual aperture fence makes the standalone decision routine correct.

## Replay

```python
from math import gcd,lcm
from collections import Counter
def solve(S,n):
    L=lcm(*S); D=n*L
    E=Counter()
    for u in S:
        for k in range(u):
            E[((k*n-1)*(L//u))%D]+=1
            E[((k*n+1)*(L//u))%D]-=1
    h=len(S); a=0; C=[]
    for b in sorted(E):
        if h==0 and b>a: C.append((a,b))
        h+=E[b]; a=b
    assert h==len(S)
    if not C: return None
    K=2*L//(n*max(b-a for a,b in C))
    g=gcd(*S); step=g//gcd(g,n)
    allowed=[]
    for w in range(step,K+1,step):
        if all(min(r:=(n*w*(a+b))%(2*D),2*D-r)
               <=2*L-n*w*(b-a) for a,b in C):
            allowed.append(w)
    return len(C),K,allowed
assert solve([1005,2010,3015],5)==(2010,1206,[804])
assert solve([1,2,3],5)==(2,1,[])
```

Archive comparisons: [recombined Farey cells](https://github.com/eliottcassidy2000/math/commit/2e03037b7e8ab1c8835d723c1eb9cb538345592d), [short-window comb bound](https://github.com/eliottcassidy2000/math/commit/70892fdd879566a81f7bf89d52138a5c9be01335), [fractional-base fibers](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354). Fermat's [local pair overlap compiler](https://github.com/eliottcassidy2000/each-problem/commit/4700b753c16920e552f941951fda0a56134defc1) replaces tooth-by-tooth scanning for a different measure problem; here literal strict-safe component endpoints must survive. No unrestricted LRC conclusion.
