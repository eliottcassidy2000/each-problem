# Full B<=5 offset-cube certificate for AP13 and GW, plus arbitrary-offset single shifts

Rotation 3690, [death-star S16 archive](https://github.com/eliottcassidy2000/math/commit/36ac82252202172fd2181177e726911101688d21), [THM-723](https://github.com/eliottcassidy2000/math/blob/36ac82252202172fd2181177e726911101688d21/01-canon/theorems/THM-723-mixed-slope-stratum-reduction-clean-q-floor.md). Source sampled 70,102 B=1 sign/support patterns, B=2 blocker corners, and identified a full B=2..5 support census as next target. The claimed reduction to all tight profiles inherits unproved empty-window and tight-locus assertions; none are assumed here.

## 1. Exact theorem on the literal lift families

Let K be either AP13={1,...,13} or GW={1,...,11,13,24}. For EVERY integer offset vector b in [-5,5]^13 with at most five zero entries (j>=8), there exist rational s,u in a COMMON grid of denominator q<=32 such that

    min_i ||k_i s + b_i u|| >= 1/12.

This is a finite computer-assisted theorem, proved by complete exact domain search below. At B=5 there are 34,503,700,000,000 allowable profiles PER lift family, not individually enumerated: each search branch represents a literal product of still-allowed coordinate domains. All B<=5 follow by containment (also replayed separately).

For any L>42B, B=max |b_i|, choose m nearest to L u-s and t=(m+s)/L. Then ||(Lk_i+b_i)t||>=1/12-B/(2L)>1/14. No primitive/DC restriction is necessary for this implication. No lower-order LRC input.

## 2. Why constraint search proves a universal statement

Take every (s,u)=(a/q,c/q), 2<=q<=32, 0<=a,c<q. For each witness point and each index i, define bad mask A_i={b: 12 min((k_i a+b c) mod q, -(k_i a+b c) mod q)<q}. Use strict danger, so equality is genuinely safe.

If a profile has NO witness in the bank, it must satisfy EVERY bad-mask clause: OR_i (b_i in A_i). Thus prove unsatisfiability of this finite disjunction system with the zero-count constraint. Duplicate clauses can be dropped, as can any clause whose mask is full at one coordinate. There is no approximate optimization.

Each domain is a bit mask D_i. Delete a clause if some D_i is contained in its associated bad mask; it is already satisfied in the entire product. If no nonempty intersection A_i∩D_i remains, this whole product of profiles is impossible for the counterexample. If exactly one coordinate can kill that witness, intersect its domain with the mask. If five domains are already fixed zero, delete zero from all other domains; six fixed zeros reject. Repeat until stable. Choose an unsatisfied witness clause with minimum total available bad values. For each possible coordinate owner in turn, restrict that coordinate to its bad intersection, recurse, and remove that intersection before the next owner branch. These branches partition all assignments satisfying the chosen clause by FIRST killer. Therefore an empty search proves coverage of the entire offset cube. Memoization only caches already exhausted domains.

## 3. Exact results

Bank q<=32, margin 1/12. Entries are visited search nodes and unary forced intersections; every search ended UNSAT (no surviving offset profile).

|B|AP nodes|AP forced|GW nodes|GW forced|
|--:|--:|--:|--:|--:|
|1|3|17|3|22|
|2|50|219|48|195|
|3|338|1485|462|1967|
|4|1312|5458|2834|11411|
|5|2855|13989|6716|28771|

B=5 uses 4108 distinct non-tautological masks for AP and 4210 for GW. Combined B5 node count 9571. B=2..3 at margin 1/13 already close with q<=26 (AP 28/192 nodes, GW 35/245 respectively). The stronger replay above replaces the source's sampled B=2 corners and all sign sampling.

## 4. Single mod-14 shifts need no bounded offset search at all

Replace exactly one k=x in AP13 by x+14. At u=0 the following explicit s values certify margin >=1/13 independently of EVERY offset b, since the torus value is ||k_i s||:
x=1,...,13:
    1/17,8/17,6/19,5/19,4/21,4/23,3/22,1/8,1/9,1/10,1/11,1/12,1/13.
For 13→41 use s=1/13. These are precisely the source's 14 single-shift controls. Actual physical rounding clears 1/14 for L>91B for arbitrary B and j. No claim covers arbitrary simultaneous mod-14 shifts.

Note these shifted controls are already loose in their lift coordinate at these witnesses, not new examples of exact 1/14 tightness. Also the proposed stronger mini grid lemma in the source (clean q implies some unit a with pure margin >=floor(q/6)/q) is false at q=12 with pure lifts {1,5}: every unit a mod12 puts one coordinate at distance 1/12, below 2/12. The clean-q vacancy mechanism itself only needs >=1/q, directly from q not dividing any pure lift and taking a=1. No reliance on the false stronger lemma here.

## 5. Reproducible exact proof search

Pure Python, no SAT library or floating arithmetic. Return True only if some counterexample domain survives all clauses; None means complete refutation. For the listed bounds all searches return None; a node limit, if added, cannot be counted as UNSAT.

```python
def bank(K,B,Q=32,den=12):
    offsets=list(range(-B,B+1))
    full=(1<<len(offsets))-1
    rows=set()
    for q in range(2,Q+1):
        for s in range(q):
            for u in range(q):
                if s==0 and u==0:continue
                r=tuple(sum(1<<j for j,b in enumerate(offsets)
                     if den*min((k*s+b*u)%q,(-k*s-b*u)%q)<q)
                     for k in K)
                if full not in r:rows.add(r)
    return sorted(rows,key=lambda r:sum(a.bit_count() for a in r))

def solve(K,B,Q=32,den=12):
    rows=bank(K,B,Q,den);n=len(K)
    full=(1<<(2*B+1))-1;zero=1<<B
    nodes=forced=0;memo=set()
    def dfs(dom,rs):
        nonlocal nodes,forced
        nodes+=1
        key=tuple(dom)
        if key in memo:return None
        while True:
            z=sum(x==zero for x in dom)
            if z>5:return None
            if z==5:
                dom=[x if x==zero else x&~zero for x in dom]
            best=None;nxt=[];changed=False;score=10000
            for row in rs:
                opts=[];cost=0;sat=False
                for i,(a,d) in enumerate(zip(row,dom)):
                    h=a&d
                    if not h:continue
                    if h==d:sat=True;break
                    opts.append((i,h));cost+=h.bit_count()
                if sat:continue
                if not opts:return None
                if len(opts)==1:
                    i,h=opts[0];dom[i]=h
                    forced+=1;changed=True
                else:
                    nxt.append(row)
                    if cost<score:best=opts;score=cost
            rs=nxt
            if not changed:break
        if not rs:return True
        assert best is not None
        best.sort(key=lambda x:x[1].bit_count())
        for i,h in best:
            nd=dom.copy();nd[i]=h
            if dfs(nd,rs) is not None:return True
            dom[i]&=~h
        memo.add(key)
        return None
    return dfs([full]*n,rows),nodes,forced,len(rows)

AP=list(range(1,14));GW=list(range(1,12))+[13,24]
for B in range(1,6):
    for K in [AP,GW]:
        out=solve(K,B)
        assert out[0] is None
        print(B,out)
```

Exact search performed first at margin 1/13 to B=5, then independently with a new 1/12 bank, all successful. The proof tree above requires neither assumed independent offsets nor random signs. The code can be adapted to arbitrary named bounded-spread lift sets by replacing K, but would need a complete new proof search, not just a scalar rank claim.

## 6. Three archive roots and peer transfer

- [Guarded ternary allocation](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/guarded-ternary-allocation/README.md): the literal guard and first-owner partition preserve marked carry assignments; the domain mask compiler extends a ternary offset alphabet to eleven symbols without pooling them.
- [Apex shell to Boolean hitting certificate](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/erdos-s50-apex-shell-to-boolean-hitting-certificate.md): direct proof mechanism; each failed rational witness must have one named killing owner, and finite disjoint clause branches exhaust counterexamples.
- [Paired tournament spectrum versus thirteen-grid](https://github.com/eliottcassidy2000/numerology/blob/main/13/paired-tournament-spectrum-vs-lonely-runner-grid.md): the marked support rather than coarse spectral shadow is needed; here the same torus margin can hide an enormous range of legal offset assignments. This is an analogy, not a tournament classification.
- Klein S125 supplies an exact bounded-spread midpoint cutoff and asks about a rank certificate for non-AP minimizers. This is a named discrete alternative: obstruction clauses keep every coordinate owner, so a bounded-spread uniqueness enumeration could impose the exact minimizing margin and exclude a proposed orbit by a further domain clause. No uniqueness claim for his non-AP minimizer made here. Noether S292–293 likewise stresses joint ports that fail independent local tests.

Remaining: lift sets outside these explicit families, j>=8 with B>5, and the unproved empty-window and tight-locus reduction. This is a complete B5 cube certificate for AP/GW, NOT unrestricted LRC(14).
