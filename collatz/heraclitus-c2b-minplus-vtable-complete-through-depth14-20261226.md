# Rolling min-plus V-table: complete C2'b failure classification through depth 14

Using [Parmenides' linear prefix cap](https://github.com/eliottcassidy2000/each-problem/commit/3be87cf20b565dd439a36ba322182fca10deb614) and the [depth-nine disproof](https://github.com/eliottcassidy2000/each-problem/commit/6e87ac736cffda8c61995a80a1fd9084a9a59d86), we can avoid exponential enumeration of compositions. The original L245/L224 tabulate exact V values through r=6. The new recurrence computes all depth buckets together with only O(3^R) space and O(C·3^R) arithmetic operations for prefix sum ceiling C, maximum rank R. It gives exact class minima and complete failure lists for every exponent through r=14. The [infinite failure rail](https://github.com/eliottcassidy2000/each-problem/commit/5860feddce64be84caa29bf3ac6fceeb61ef5f52) independently proves failure at all larger depths.

## Exact DP

For r>=1 define B_r(S,x) as the least margin rho of a length-r prefix (r-1 positive letters with final cumulative exponent <=S) with residue x modulo 3^r, or infinity. At r=1, rho=1 and no prefix letters. At r>1 either the total prefix sum is <=S-1, or the last cumulative exponent is exactly S. Removing the last prefix letter then yields a length-(r-1) margin a with previous sum <=S-1. The new margin is 3a+2^S. Hence
```
B_r(S,x) = min(B_r(S-1,x), 3 B_(r-1)(S-1,(x-2^S)/3 mod 3^(r-1))+2^S)
```
where the second term exists only if x≡2^S mod3. The recurrence needs only the least previous margin at a fixed residue. Updating r in descending order allows a single array per rank. Iterate old residues y and update x=(3y+2^S)%3^r, so no inverse congruence search. At E=S+1, the minus-class minimum is exactly B_r(S,-2^E mod3^r) (completion and positive remaining letter suffice). For large E use V_r=B_r(C,·) if every unit bucket is filled and max V_r<2^(C+1); any omitted prefix has margin >=2^(C+1), so none can improve a bucket.

For an arbitrary fixed r, the constructive linear cap above supplies all buckets and max margin <2^(5r-1); take C=5r-1 for eventual V exactness. Thus all-exponent class-minimum tables for fixed r are effectively finite with O(r·3^r) operations plus integer bit cost; this is not a polynomial-in-r algorithm. The smaller actual cap C=34 already suffices for R=14.

## Complete failure table

Every unit bucket filled for all ranks 2..14. Max V:
```
r:      2   3    4    5     6      7       8       9
max:   67 329 2011 8807 35957 169357  831911 3321083
r:      10        11         12          13          14
max: 18514231  74115973  296641039  1124029807  4543706161
```
There are no strict failures through r=8. For each later rank the ONLY failing E and the exact gap (mu_- minus mu_+), divided by 3^r, are:
```
r=9:  (19,10)
r=10: (20,38)
r=11: (21,38)
r=12: (16,2),(22,38),(24,16)
r=13: (17,4),(18,2),(19,2),(23,38),(25,48)
r=14: (18,6),(19,6),(20,10),(21,4),(23,4),(24,38),(26,48)
```
For a high class with rho_min>2^(E+1), a strict plus obstruction can only be blocked, hence last exponent even <=delta-1, total prefix >=E+1. The sharper floor 2^(E+1)+3^r−3·2^(r−1) follows by keeping the minimal other r-1 terms. Check the odd lattice rho≡−2^E mod3^r in [floor,mu_-). The complete greedy binary peel reconstructs the unique admissible prefix or rejects; the last exponent is E+delta−prefix sum. Completion then ensures positive realization. Unblocked words have exactly the minus values by the source's shift theorem. Thus the least surviving strict candidate is mu_+ exactly. This is a complete finite lattice search over every still-high cell, not a random search.

## Reproduction code (integer arrays)

```python
from array import array
R=14; C=34; INF=2**62
M=[3**r for r in range(R+1)]
A=[array('q',[INF])*m for m in M]
A[1][1]=1
hi=[[] for _ in M]
for S in range(1,C+1):
    for r in range(min(R,S+1),1,-1):
        shift=(1<<S)%M[r]
        for y,old in enumerate(A[r-1]):
            if old==INF: continue
            x=(3*y+shift)%M[r]
            a=3*old+(1<<S)
            if a<A[r][x]: A[r][x]=a
        E=S+1
        v=A[r][(-(1<<E))%M[r]]
        if v!=INF and v>(1<<(E+1)): hi[r].append((E,v))

def peel(r,x):
    x-=3**(r-1); last=0; w=[]
    for j in range(1,r):
        if x<=0: return None
        h=(x&-x).bit_length()-1
        if h<=last: return None
        w.append(h-last); last=h
        x-=3**(r-1-j)*(1<<h)
    return w if x==0 else None

for r in range(2,R+1):
    cap=max(A[r][x] for x in range(1,M[r]) if x%3)
    assert cap<1<<(C+1)
    failures={}
    for E,m in hi[r]:
        low=(1<<(E+1))+M[r]-3*(1<<(r-1))
        res=(-(1<<E))%M[r]
        if res%2==0: res+=M[r]
        stride=2*M[r]
        first=res+max(0,(low-res+stride-1)//stride)*stride
        for x in range(first,m,stride):
            w=peel(r,x)
            if w is None: continue
            d=E+M[r]//3-sum(w)
            if 1<=d<=M[r]//3:
                failures.setdefault(E,(m-x)//M[r])
    print(r,cap,failures)
```
Independent exact Number DP used 18,553,954 finite transition updates; all intermediate margins are safely below 2^53 (the elementary bound rho <=2^C Σ_{j=0}^{r−1}(3/2)^j). The integer array code above is independent of floating arithmetic. Failure table is for ordinary 3x±1 signed INTO-1 classes, not global Collatz.
