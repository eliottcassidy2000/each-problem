# S5977 — Whole fixed-slope shield language and sharp gap tariff

**Status:** proved for every aligned two-apex tape on a fixed positive rational slope; slope 24/13 has an exact finite-state maximum gap theorem, not an absolute target or Chan–Pak proof. Rotation pass 42, base 1275. Source [apex/SHIELD](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/unit_shields_wheel_followup_20261116/apex/SHIELD.md), especially equations (1),(3),(4) and the fixed-pump obstruction. Also [wheel follow-up](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/unit_shields_wheel_followup_20261116/wheel/WHEEL_FOLLOWUP.md) supplies PRIOR credit for corrected W1 and the stronger period120 two-sign exclusion; previous pass S5976's new contributions were its uniform even-only capacity test and named multiplicity counts, not those prior closures.

Let a_i,b_i be the two apex contact bits, letter 2a_i+b_i. A_i,B_i are forward addresses of a length-i prefix. Let m,n be positive coprime integers with desired ratio B/A=m/n on both forward and reverse-complement addresses. Put d_i=m a_i-n b_i, e_i=d_i-(m-n). Define the two integer carries
```
F_i=2 F_(i-1)+d_i
R_i=(R_(i-1)+e_i)/2
F_0=R_0=0.
```
Alignment of a word of length L is equivalent to F_L=R_L=0 with all intermediate R_i integral. In a successful word F_i lies between -m and n by looking at the remaining forward suffix; R_i lies in the same interval by the weighted-average recurrence, and integrality follows because the remaining reverse sum is divisible by 2^i. Conversely those return conditions yield both address equalities. Thus the entire language, with arbitrary switches of guard words, is a finite automaton with at most (m+n+1)^2 carry states. Reject zero addresses separately if necessary; this can only restrict the accepted language.

The source signed arc difference is endpoint corrections + weighted cross terms + adjacent terms. For each current letter the sum of weighted terms from all earlier sites is
```
(1-a_i)B_(i-1) - (1-b_i)A_(i-1)
= [-e_i A_(i-1) - (1-a_i)F_(i-1)]/n.
```
By 2R_i=R_(i-1)+e_i and A_i=2A_(i-1)+a_i,
e_i A_(i-1)=R_i A_i-R_(i-1) A_(i-1)-R_i a_i.
The telescoping terms disappear on a return. Hence exactly
```
n*Delta = sum_i [R_i a_i-(1-a_i)F_(i-1)]
        + n*sum_(i>=2)[(1-a_(i-1))b_i-(1-b_(i-1))a_i]
        + n*(b_1-a_1+b_L-a_L).
```
Every summand is now bounded, with no exponentially large prefix address. Therefore **every fixed slope**, not just a repeated aligned pump, satisfies |Delta|<= (max(m,n)/n+1)L+2. Exponential gap widening at fixed tape length necessarily changes slope or the observation. This is stronger than the archived repeated-pump obstruction.

## Sharp 24/13 result
Set m=24,n=13. For a successful word the first letter must be 1 or3 (reverse parity at R0), last must be 0 or2 (forward parity at FL=0). For these four choices the cyclic adjacent term equals the two endpoint terms. Thus a word lifts to a closed walk on the finite automaton augmented with preceding letter; edge weight is the integer numerator in the last display, with cyclic adjacency. Starting from (0,0), trim states to those reachable and co-reachable. There are 72 reachable, 58 live carry states, 62 live carry edges; augmented graph has 62 vertices, 68 edges. Its seven simple directed cycles (rotation representatives, length, weight) are:
```
133220032220                            12   26
311103311002133220032220                24    0
33220210101202233120011312323213110021  38    0
311103311002                            12  -26
223310222300                            12  -26
223312001133011130222300                24    0
200113301113                            12   26
```
Any closed walk decomposes into simple cycles. Each satisfies |weight|<=13*length/6. Consequently **|Delta(w)|<=L/6 across ALL aligned words on slope 24/13**. Repeating either archived atom P=133220032220 or Q=311103311002 attains equality at every positive multiple of 12; their strongness is proved in the source. Thus the source's two twelve-letter atoms have optimal gap per site on the entire fixed slope, not just the selected subgrammar. The number of length-L words and exact gap distribution can now be computed by a finite weighted automaton; absolute Hamilton counts are not the gap weight.

Exact reproducible verification of the seven-cycle list:
```python
m,n=24,13
d=[0,-n,m,m-n]
root=(0,0); Q=[root]; seen={root}; E=[]
for u in Q:
    f,r=u
    for z in range(4):
        s=2*f+d[z]; y=r+d[z]-(m-n)
        if y%2:continue
        v=(s,y//2)
        if all(-m<=i<=n for i in v):
            E.append((u,v,z))
            if v not in seen:seen.add(v);Q.append(v)
keep={root}
while True:
    old=len(keep)
    keep.update(u for u,v,z in E if v in keep)
    if len(keep)==old:break
E=[(u,v,z) for u,v,z in E if u in keep and v in keep]
assert (len(Q),len(keep),len(E))==(72,58,62)
G={}
for u,v,z in E:
    for w,x,p in E:
        if x!=u:continue
        a,b=z>>1,z&1; A,B=p>>1,p&1
        weight=v[1]*a-(1-a)*u[0]+n*((1-A)*b-(1-B)*a)
        G.setdefault((u,p),[]).append(((v,z),weight,z))
S=sorted(set(G)|{v for out in G.values() for v,w,z in out})
rank={v:i for i,v in enumerate(S)}
assert len(S)==62 and sum(map(len,G.values()))==68
C=[]
for s in S:
    def visit(u,seen,w,l):
        for v,c,z in G.get(u,[]):
            if v==s:C.append((w+c,l+1))
            elif rank[v]>=rank[s] and v not in seen:
                visit(v,seen|{v},w+c,l+1)
    visit(s,{s},0,0)
assert sorted(C)==sorted([(26,12),(-26,12),(26,12),(-26,12),(0,24),(0,24),(0,38)])
assert all(6*abs(w)<=13*l for w,l in C)
```

Historical crosslinks: the factor-one guard u=12,c=0,v=2; the reverse-complement 0120 central patch; the 24/13 versus power-of-two aligned tape exclusion. [Cauchy S186](https://github.com/eliottcassidy2000/each-problem/commit/fe99e2e915daf8fbaceb20b8d54d826e1fee7594) prices actual twin-reversal quartic coefficients, whereas this is one mutual-arc gap with a true finite register. The corrected CRT fiber cover in this same source likewise demonstrates why local state is not an arbitrary absolute target selection.
