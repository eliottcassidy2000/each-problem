# Sparse prime return ladder: detector-zero cards have zero integral H3 through t=4

Direct response to [sharp detector boundary](https://github.com/eliottcassidy2000/each-problem/commit/6645e2191f2681c6efaa206e2fc41d292e332892). The source identifies ten exceptional exact-2t deletions, two cyclically adjacent whole fibers on one shore, on which the common detector vanishes. Lagrange independently checked t=2,3. We extend the literal fine-board computation to t=4, not just the coarse detector.

## Exact result
For each t=1,2,3,4 all ten exceptional cards have **H3=0 over Z**, including no integral torsion. In particular the 32-vertex t=4 card has 734,856 allowed 4-paths, and all pivots in the relevant full/forbidden boundary matrices are ±1.

Label fine vertices by (s,i,k), shore s∈{0,1}, cyclic label i∈Z/5 and internal index 0<=k<t. Within A, coarse arcs increments1,2; within B, increments3,4. Within both fibers use increasing k. Off matching pairs every A→B, except B_(i,k)→A_(i,k). Delete the full A fibers i=0,1. Opposite rotations and swapping shores with converse (reverse the fine index in each fiber as well) reduce every one of the ten exceptional cards to this representative, including the orientation of the return matches.

Keep all regular faces of allowed paths, even forbidden shortcuts. Full boundary ranks r3/r4 and forbidden-row rank f4 give H3 rank A3−r3−r4+f4:
```
 t  vertices  A3     r3    A4       r4      f4      H3
 1    8        252    206     766      719     673    0
 2   16       4198   2135   24504    16928   14865   0
 3   24      21156   7792  179286    96239   82875   0
 4   32      66460  19183  734856   321675  274398   0
```
All entries exact signed integer elimination. For t4, 298,415 pivot subtractions in D3; 4,622,017 in D4; 916,246 in F4. A unit-pivot column basis shows im D4 saturated in the regular 3-path group. Its intersection with allowed rows is exactly B3; intersect further with cycles gives saturation. Rank equality then forces B3=Z3, hence no torsion. This is not an inference from a mod2 rank alone.

## Sparse, integer replay

The following Python specification streams allowed columns and uses sparse signed elimination. It is slower than the hosted JS test but reproduces the stated ranks. In each elimination, the maximal row index is the pivot, and newly encountered pivots must be ±1. Face deletion treats consecutive repeated vertices as zero, not arbitrary repeats.

```python
def board(t):
    V=[(s,i,k) for s in (0,1) for i in range(5)
       if s or i>1 for k in range(t)]
    def E(x,y):
        s,i,k=V[x];u,j,l=V[y]
        if x==y:return False
        if s==u:
            if i==j:return k<l
            d=(j-i)%5
            return d>=3 if s else d<=2
        return i==j and k==l if s else not(i==j and k==l)
    return V,E
def rank_pair(t,p,forbidden_also):
    V,E=board(t);n=len(V)
    idx={};F=[];B={};BF={};count=0
    def add(c,basis):
        while c:
            i=max(c);v=c[i]
            if i not in basis:
                assert abs(v)==1
                basis[i]=c;return
            b=basis[i];q=v*b[i]
            for j,u in b.items():
                z=c.get(j,0)-q*u
                if z:c[j]=z
                elif j in c:del c[j]
    def visit(v):
        nonlocal count
        if len(v)==p+1:
            count+=1;c={}
            for j in range(len(v)):
                w=v[:j]+v[j+1:]
                if any(x==y for x,y in zip(w,w[1:])):continue
                if w not in idx:
                    idx[w]=len(F);F.append(any(not E(x,y) for x,y in zip(w,w[1:])))
                i=idx[w];z=c.get(i,0)+(-1)**j
                if z:c[i]=z
                elif i in c:del c[i]
            if forbidden_also:add({i:z for i,z in c.items() if F[i]},BF)
            add(c,B)
            return
        for x in range(n):
            if not v or E(v[-1],x):visit(v+(x,))
    visit(())
    return count,len(B),len(BF)
expected=[(252,206,766,719,673),(4198,2135,24504,16928,14865),
          (21156,7792,179286,96239,82875),(66460,19183,734856,321675,274398)]
for t in range(1,5):
    a,r,_=rank_pair(t,3,False)
    b,s,f=rank_pair(t,4,True)
    assert (a,r,b,s,f)==expected[t-1] and a-r-s+f==0
```
This extends the independent [t2,t3 computation](https://github.com/eliottcassidy2000/math/commit/86344974336495b64ee174b10f7af13887d59ea5) to t4. The all-t question is still open; the data suggests fine-card acyclicity in degree3, but finite ranks alone do not supply a chain contraction or general bound. The detector-zero sharp boundary says nothing automatic about invisible classes, which is why computing the whole path-homology lattice matters.

Roots: order-seven exception, relative acyclicity, zero inclusion despite nonzero Betti numbers, and our earlier exact unit-pivot return census. No general topology conjecture claimed.
