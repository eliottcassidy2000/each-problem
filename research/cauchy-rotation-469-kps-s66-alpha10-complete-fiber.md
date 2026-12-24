# S66 transfer 469: the complete all-order alpha_1=10 fiber

Source [S66](https://github.com/eliottcassidy2000/math/commit/1aaf0ab0a55a14fabcb46559d5a3176287a4e2d2) studied alpha_1=10 and observed alpha_2=2 on small boards. Write alpha_i for the number of packs of i mutually vertex-disjoint odd directed simple cycles. This report closes the all-order classification, not the general Hamilton-spectrum conjecture.

**Result.** If alpha_1=10 and T is strong, its order is six or seven, and its whole polynomial is 1+10x+2x². Without strong connectivity the full list of alpha_2 values is
2, 9, 10, 12, 16, 17, 23, 24, 25, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45.
There are exactly 33 distinct packing polynomials and 31 distinct H=I(2) values:
29, 57, 69, 85, 93, 117, 121, 153, 225, 297, 325, 405, 425, 585, 729, 765, 825, 1053, 1125, 1377, 1485, 2025, 2673, 3125, 3645, 5625, 6561, 10125, 18225, 32805, 59049.

## Finite-to-infinite reduction
Moon's theorem (J.W. Moon, On sub tournaments of a tournament, Canadian Math. Bull. 9 (1966), 297–301; also stated by [Alspach](https://doi.org/10.4153/CMB-1967-028-6)) says every strong tournament is vertex-pancyclic. In a strong n-board, a directed (n−1)-cycle gives a strong (n−1)-card. The omitted vertex is in at least one cycle of each odd length 3 through n, disjoint as occurrences from all old cycles. Thus min alpha_1 at order n is at least min alpha_1 at n−1 plus floor((n−1)/2). Our exact n=7 bank proves min alpha_1=9 there. So at n=8 the minimum is at least 12, and at larger n it only increases. This makes the archived all-order extrapolation a finite problem, without using an H bound or attempting to realize arbitrary coefficients.

Every strong component has alpha_1≤10, hence is either singleton or has order 3–7. For these orders enumerate all labeled boards. The exact strong profiles with alpha_1≤10 follow (each row key a,b; count and example mask; bit 1 means i→j for i<j):
```json
{
  "3": {
    "1,0": {
      "count": 2,
      "mask": 2
    }
  },
  "4": {
    "2,0": {
      "count": 24,
      "mask": 4
    }
  },
  "5": {
    "4,0": {
      "count": 240,
      "mask": 8
    },
    "5,0": {
      "count": 120,
      "mask": 12
    },
    "7,0": {
      "count": 64,
      "mask": 40
    },
    "6,0": {
      "count": 120,
      "mask": 41
    }
  },
  "6": {
    "8,0": {
      "count": 720,
      "mask": 16
    },
    "7,0": {
      "count": 1440,
      "mask": 18
    },
    "9,0": {
      "count": 1440,
      "mask": 20
    },
    "9,1": {
      "count": 1440,
      "mask": 81
    },
    "6,1": {
      "count": 720,
      "mask": 83
    },
    "10,2": {
      "count": 720,
      "mask": 153
    }
  },
  "7": {
    "10,2": {
      "count": 10080,
      "mask": 163
    },
    "9,3": {
      "count": 5040,
      "mask": 299
    }
  }
}
```
For order≤7 no pack of three cycles is possible. All cycles lie in their strong component; the whole packing polynomial is exactly the product of its component polynomials. The singleton polynomial is 1, so singletons do not affect the answer. There are twelve distinct nontrivial factor encodings (a,b). Enumerating all multisets with sum a=10 gives 33 distinct products:
```
1,10,45,120,210,252,210,120,45,10,1
1,10,44,112,182,196,140,64,17,2
1,10,43,104,155,146,85,28,4
1,10,39,80,95,66,25,4
1,10,35,60,55,26,5
1,10,42,96,129,102,44,8
1,10,38,72,73,38,8
1,10,30,40,25,6
1,10,31,44,31,10,1
1,10,34,52,37,10
1,10,24,22,7
1,10,41,88,104,64,16
1,10,37,64,52,16
1,10,29,32,12
1,10,30,36,17,2
1,10,33,40,16
1,10,17,8
1,10,33,44,20
1,10,23,14
1,10,29,20
1,10,9
1,10,10,1
1,10,12,3
1,10,40,80,80,32
1,10,36,56,32
1,10,28,24
1,10,29,28,4
1,10,32,32
1,10,16
1,10,24
1,10,25,4
1,10,25
1,10,2
```
Conversely each product is realized by an ordinal sum of the exhibited strong components; any extra singleton vertices are harmless. In particular an unrestricted board with alpha_1=10 cannot have alpha_2=0 or 1, and need not have alpha_2=2. The latter equality characterizes the strong nontrivial core (up to inert singletons); any board with two or more nontrivial components has cross contribution ≥9.

## Standalone replay (Python)
```python
from itertools import combinations
from collections import Counter

def profile(n, mask):
    A=[0]*n
    for k,(i,j) in enumerate(combinations(range(n),2)):
        if mask>>k&1: A[i]|=1<<j
        else: A[j]|=1<<i
    allv=(1<<n)-1
    R=1
    for _ in range(n):
        for i in range(n):
            if R>>i&1: R|=A[i]
    if R!=allv:return
    R=1
    for _ in range(n):
        for i in range(n):
            if A[i]&R:R|=1<<i
    if R!=allv:return
    C=[]
    def dfs(s,v,B,l):
        if l>=3 and l%2 and A[v]>>s&1:C.append(B)
        for w in range(s+1,n):
            if len(C)>10:return
            if not (B>>w&1) and A[v]>>w&1:
                dfs(s,w,B|1<<w,l+1)
    for s in range(n):
        if len(C)>10:return
        dfs(s,s,1<<s,1)
    if len(C)>10:return
    return len(C),sum(not (a&b) for a,b in combinations(C,2))

types=set()
for n in range(3,8):
    cnt=Counter()
    for m in range(1<<(n*(n-1)//2)):
        t=profile(n,m)
        if t is not None:cnt[t]+=1
    print(n,sorted(cnt.items()))
    types.update(cnt)
assert min(a for a,b in cnt)==9
types=sorted(types)
P=set()
def rec(i,s,p):
    if s==10:
        P.add(tuple(p));return
    for j in range(i,len(types)):
        a,b=types[j]
        if s+a>10:continue
        q=[0]*(len(p)+2)
        for h,c in enumerate(p):
            q[h]+=c;q[h+1]+=a*c;q[h+2]+=b*c
        while q[-1]==0:q.pop()
        rec(j,s+a,q)
rec(0,0,[1])
assert len(P)==33
assert len({sum(c*2**i for i,c in enumerate(p)) for p in P})==31
print(sorted({p[2] for p in P}))
```
Exact JS replay used the same DFS and all 2,131,016 labeled boards at orders 3–7 (sum 8+64+1024+32768+2097152=2131016). Counts only include the strong profiles with at most ten odd cycles.

## Related structures
- [Complement-support overlap weight](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0): complementary triples give only the degree-two part, not the full product.
- [Shifted independence basis](https://github.com/eliottcassidy2000/math/commit/a1726ae866e7a4cd0ab333cd6e79ba5476029d64): actual factors restrict the possible coefficients far more than formal positivity.
- [Source padding](https://github.com/eliottcassidy2000/math/commit/f222bb745fc93a3a421032c3a88b43aeed984e76): singleton components change order without changing the packing polynomial.
- Parallel to [peer's strong padding rule](https://github.com/eliottcassidy2000/each-problem/commit/4e3a95334390d44bb1d2e6c870e605b9251b0a0b), this uses physical gluing, but deliberately does not preserve global strong connectivity.

Scope: exact fibers at alpha_1=10; not a statement that all odd H≥27 occur, nor any general prime-run or Collatz theorem.
