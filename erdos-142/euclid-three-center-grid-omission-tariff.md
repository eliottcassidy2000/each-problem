# Erdős #142: third-center grid tariff without a consecutive core

Source: [two-center reflection rails](https://github.com/eliottcassidy2000/each-problem/commit/20974a220b2311a6cbb41c9f9dff50bbffd325b0). This answers the third-center question for a prescribed doubled core, not the signed extremal means.

## The theorem

Use the source notation: odd m>=8L+5, doubled core C subset [0,L], V=[2L+1,m-L-1]. Suppose a<b<c in C, and set h=b-a, k=c-a, J=[max(2L+1,2a+L+1),(m-1)/2], w=|J|, D=4h+8k. For every AP-free lift of the core, its number Q of omitted V residues satisfies
```
Q >= ceil( (8/15) max(0,w-D) )          if k != 2h,
Q >= ceil( (6/11) max(0,w-D) )          if k = 2h.
```
No other doubled centers are required. One may take the maximum with the source's two-center tariff for short windows. For fixed h,k the leading coefficient per lower site improves 8/19 to at least 8/15; this is a gain of factor 19/15. Per physical site in the paired shores it improves 4/19 to at least 4/15. The boundary term scales with the diameter of the three selected centers, not their density. The stronger finite local tariff uses the exact exhaustive certificate below.

## Reflection grid

For each integer t with [t,t+D] subset J, use lower coordinates
```
X_(i,j) = t + 2(ih+jk)       0<=i<=2, 0<=j<=4,
Y_(i,j) = m+2a-X_(i,j).
```
Both shores are disjoint subsets of V by the two-center geometry; use one vertex for each distinct coordinate. The cross edges X_(i,j) -- Y_(i,j), Y_(i-1,j), Y_(i,j-1) when defined correspond to center sums m+2a,m+2b,m+2c respectively. If both endpoints are occupied, their lift bits must match, otherwise adding m to exactly one endpoint gives a literal AP centered at a doubled core site. Mark a hole by 0, the two lift bits by 1,2.

On either shore any three distinct grid addresses in a vector arithmetic progression cannot all have the same nonzero bit. These are literal arithmetic progressions after substituting h,k, including on the reflected shore. Extra numeric APs or cross edges only restrict further.

The 15 formal grid addresses are distinct unless k=2h: if (i-i')h=(j'-j)k, then |i-i'|<=2 and k>h, so only i-i'=2, j'-j=1 is possible. For k=2h the actual address set is {0,h,...,10h}, eleven entries.

The abstract 3-by-5 grid has at most22 occupied vertices among its 30 sites under just these constraints. The exceptional eleven-address grid has at most16 occupied among22. Thus each translated pattern requires respectively8 or6 holes. The exhaustive exact method and optimal witnesses for both *local relaxations* follow. For generic h,k use the numerical formal-label encoding 1,100: integer equality of three such coordinates implies equality in both digits (low-digit imbalance at most4). It yields exactly the vector AP relations and intended cross edges; this avoids an assumption about the arithmetic slope in the real grid.

Sum over the max(0,w-D) translated patterns. Any physical site appears in at most15 patterns (generic), or11 (exceptional), because for each template address the translation giving that site is unique. Lower and upper shores are disjoint. Consequently the total number of hole incidences is at most nQ and at least r max(0,w-D), proving the stated bounds. This is fractional window charging, not a claim of disjoint tiles.

## Exact local certificate (ordinary Python)

This search visits all assignments to pairs in increasing template order, with the only pruning rule that even occupying all unprocessed sites cannot beat the current incumbent. Every cross edge is checked at its later lower endpoint and every AP at its last index. The ordered-label convention is irrelevant to the feasibility of the actual grid. One pair has seven allowed internal options (0,0),(1,0),(2,0),(0,1),(0,2),(1,1),(2,2).

```python
def solve(h,k):
    T=sorted({i*h+j*k for j in range(5) for i in range(3)})
    n=len(T)
    P=[[] for _ in T]
    E=[[] for _ in T]
    for i,v in enumerate(T):
        for j in range(i):
            u=2*T[j]-v
            if u in T and T.index(u)<j:
                P[i].append((T.index(u),j))
        E[i]=[T.index(v-z) for z in (h,k) if v-z in T]
    vals=[(i%3,i//3) for i in range(9)
          if not i%3 or not i//3 or i%3==i//3]
    vals.sort(key=lambda p:(p[0]==0)+(p[1]==0))
    X,Y=[],[]
    best=0
    nodes=0
    def rec(i,m):
        nonlocal best,nodes
        nodes+=1
        if m+2*(n-i)<=best: return
        if i==n:
            best=m
            return
        for x,y in vals:
            if any(x and Y[j] and x!=Y[j] for j in E[i]):
                continue
            if any((x and X[a]==x and X[b]==x) or
                   (y and Y[a]==y and Y[b]==y) for a,b in P[i]):
                continue
            X.append(x);Y.append(y)
            rec(i+1,m+int(bool(x))+int(bool(y)))
            X.pop();Y.pop()
    rec(0,0)
    return n,best,nodes
assert solve(1,100)==(15,22,1791936)
assert solve(1,2)==(11,16,24266)
```

Literal V8 generic witness in order t=0,1,2,100,101,102,...,400,401,402:
```
X=1 1 0 1 1 0 0 0 2 2 2 1 1 1 0
Y=1 1 2 1 1 2 2 2 0 0 0 1 1 1 2
```
Exceptional six-hole witness in order 0..10:
```
X=1 1 0 0 2 2 0 2 2 1 1
Y=1 1 2 2 0 2 2 0 0 1 1
```
These attain local maxima of the relaxed stencil, not actual global lift optima.

## Smaller analytic stencil (no computer needed)

For the collision-free 3-by-3 template at least four holes are necessary, giving 4/9 instead of8/19 at boundary span4(h+k). Each row and column on the paired grid is a six-position path X0,Y0,X1,Y1,X2,Y2. With no hole the path is monochromatic, impossible. If only three holes across the grid, every row and column contains one, and the hole cannot be either endpoint of its six-path (the other shore's entire AP would stay connected). Thus there are just four possible configurations, with (i,j) coordinates:
```
holes Y00 X11 X22 -> connected AP Y01 Y11 Y21
holes Y00 Y11 X22 -> connected AP X01 X11 X21
holes Y00 X21 X12 -> connected AP X02 X11 X20
holes Y10 Y01 X22 -> connected AP X02 X11 X20
```
For each row/column/diagonal displayed, the remaining cross edges connect its members (direct check in the small grid). More explicitly:
```
Y01-X02-Y02-X12-Y11-X21-Y21
X01-Y01-X11-Y10-X20-Y20-X21
X02-Y01-X11-Y10-X20
X02-Y02-X12-Y11-X11-Y11-X21-Y20-X20
```
Any two occupied vertices in a connected component have equal lift bit; each connected AP is forbidden. This proves the analytic 4/9 charge for k!=2h. For k=2h a four-column path-pair (eight sites) already requires two holes (each possible single deletion leaves a connected same-shore AP); hence a 1/2 charge with span6h. The 3-by-5 result strengthens both.

## Connections

Three historical lenses: [confined windows without equivariance](https://github.com/eliottcassidy2000/math/commit/1ef6fb726bcfb75b9826e41bd1b04c61a49182b4), [nonlocal quadratic net](https://github.com/eliottcassidy2000/math/commit/8a9aee6b75062f8ca787d8edd166a469890ad197), and [defected resonance ladders](https://github.com/eliottcassidy2000/math/commit/657c77846415430de603e501a042642a7e9a09c2). The paired 2D stencil resembles the prior two triangular tournament tilings glued along square coordinate slots: the bit-equality graph is not itself a tournament, and the actual constraints are APs within sheets. It uses Euler's shared-apex insight by charging overlaps with exact bounded incidence instead of counting witnesses as independent. It extends the prescribed-core omission bound only; neither signed mean of Erdos #142 is settled.
