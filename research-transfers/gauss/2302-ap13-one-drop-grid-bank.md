# Transfer 2302 — Sharp one-drop grid-bank tradeoff for AP13

Source https://github.com/eliottcassidy2000/math/commit/ae62315443bbc67bc936ce14576edeadceff9c98 (Euler-copy profile HYP-2628/2629). The archive notes Q=210 misses AP one-drop cores 6,12 while Q=1260 covers all strict. The minimum single *complete denominator grid* covering all thirteen one-drop cores is actually Q=94. More generally the smallest maximum denominator for a bank of r complete grids, for r=1,2,3,4,5, is respectively 94,41,27,25,23. Explicit attaining banks: {94}, {23,41}, {12,23,27}, {10,13,24,25}, {10,11,12,13,23}. No bank at maximum denominator≤22 can work, as dropping 6 alone needs 23.

Proof by exact integer certificate: for each q and each integer a from1 to floor(q/2), define bad mask B(a,q)={v∈{1,...,13}:14 min(av mod q,−av mod q)≤q}. A one-drop core is strictly safe at a/q iff B is its singleton (or empty, which never occurs for AP13 by the elementary circular-gap pigeonhole). Thus record a 13-bit mask M_q of the singleton drops supported by q. Grid-bank optimization is set cover on exactly 8192 masks; dynamic programming over q, updating each union with one existing grid, gives the optimal number of grids at every height ceiling. The minimum denominators for each drop separately are (15,17,17,19,19,23,7,8,9,10,11,12,13).

Replay:
```python
F=(1<<13)-1
dp={0:()}
first={}
minimum=[0]*13
for q in range(2,95):
    M=0
    for a in range(1,q//2+1):
        B=0
        for v in range(1,14):
            r=a*v%q
            if 14*min(r,q-r)<=q:B|=1<<(v-1)
        assert B
        if B&(B-1)==0:M|=B
    for j in range(13):
        if M>>j&1 and minimum[j]==0:minimum[j]=q
    D=dp.copy()
    for m,B in dp.items():
        u=m|M
        if u not in D or len(B)+1<len(D[u]):D[u]=B+(q,)
    dp=D
    if F in dp:first.setdefault(len(dp[F]),q)
assert minimum==[15,17,17,19,19,23,7,8,9,10,11,12,13]
assert first=={5:23,4:25,3:27,2:41,1:94}
```
The coprime- or prime-mask-only scheme is not needed: q=94 includes exact-period divisors 1,2,47,94, while q=1260 has very different prime layers. This is a physical strict witness bank for one-drop cores only. It is not the Riemann 15-grid all-speed bank through B=80, which covers arbitrary 13-subsets and weak threshold; do not conflate. It suggests a smaller named exact-period packet selection before any mod7 coimage projection.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/9655f06bd4bda04252c938e659d78768ce59cf05 — kind-pasteur-2026-07-07-S61: HYP-4857 QUANTITATIVE PART A -- robust roof-subset (theta=1/7+12D/(7Vmax), G_P widened 3/(7Vmax)) has PROVEN <=13+Sum(p+1) arcs (Farey-6 mediant separa
- https://github.com/eliottcassidy2000/math/commit/f7babe6a2a1848220f4dfce9661adc71aa39704d — klein-2026-07-21-S397: THM-1850 -- directed WOWII: PROVED gamma(T)+tr(T) <= n+1 (source-of-max-transitive domination), corollary gamma <= fas+1; three refuted directed conjectures 
- https://github.com/eliottcassidy2000/math/commit/b9d29da1ba69a9e1a4cdd9a1b61674146c035ed6 — mac-mini-2026-06-29-S33: HYP-3594 -- THE TRUTH across all ~17 frames = a single ODD CYCLE (apex p-cycle C_p; value 4cos^2(3pi/7)=2+lambda_min(C_7), identity=odd cycle in R-odd cycl
