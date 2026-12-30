# Exactly four one-deficit strict-triple speed cores at every n>=11

30 December 2026. Extends Riemann's [two exact maximizer classification](https://github.com/eliottcassidy2000/each-problem/commit/c807ec53aecda75c548221462a7737342b598c5d). Let A={v_1<...<v_n} be positive distinct integer speeds, T(A) the number of x+y=z with x<y in A, and deficit D=floor((n−1)^2/4)−T(A). This is the strict-triple shell only, not the full LRC.

**Theorem.** For n>=11, D=1 if and only if A is a positive integer dilation of one of exactly four sets:
- n odd: [1,n−1]∪{n+1}; [1,n−1]∪{n+2}; [1,n−2]∪{n,n+1}; [1,n−2]∪{n,n+2}.
- n even: [1,n−1]∪{n+2}; [1,n−1]∪{n+3}; [1,n−2]∪{n,n+1}; [1,n−3]∪{n−1,n,n+1}.

## Two perfect odd endpoints force an AP prefix

At site j put d_j=floor((j−1)/2)−#{i<k<j:v_i+v_k=v_j}. All d_j≥0, sum D, so exactly one site has d_j=1. At a perfect odd site j all preceding vertices are matched, hence their increasing order forces v_i+v_(j−i)=v_j for every 1≤i≤j−1.

Suppose j,j+2 are perfect odd sites, j>=5. Subtraction gives v_(k+2)−v_k=h=v_(j+2)−v_j for 1≤k≤j−1. Writing a=v_1, b=v_2 gives double rails v_(2i−1)=a+(i−1)h, v_(2i)=b+(i−1)h up to j+2 (the final odd value follows by its definition). At j the extreme pair v_1+v_(j−1)=v_j implies b=h; strict increase gives 0<a<h. If 2a≠h, odd+odd cannot equal an even-rail site: it would require 2a a multiple of h, and 0<2a<2h. Mixed parity rails also cannot produce an even-rail site. At v_4=2h no distinct even-rail pair is available, giving d_4=1; at v_6=3h only h+2h is available instead of two pairs, giving d_6=1. This contradicts D=1 (indeed any D<=1). Thus 2a=h, and the whole prefix through j+2 is precisely a,2a,...,(j+2)a.

For n>=11 examine the last four odd sites (when n=11 or 12 they start at 5). At most one is defective, so at least one neighboring pair is perfect. Its second site lies at least as far as n−5. Therefore the initial L=n−5 entries are an AP. Every subsequent site has a positive pair count because its maximum allowance is >=3 and deficit ≤1. It is a sum of preceding entries and consequently stays on the same integer dilation. Divide by a.

## Five-site terminal bank

For n>=13, L>=8. Write v_(L+i)=L+b_i, 1≤i≤5, b_i increasing positive integers. Let t=i−1, s=v_(L+i). At most t of the pairs summing to this new entry involve preceding tail sites. Accordingly the initial AP supplies at least floor((L+t)/2)−1−t=floor((L−t)/2)−1 pairs, a strictly positive number. Thus s<2L, and counting pairs on [1,L] gives floor((2L+1−s)/2). The lower bound forces s≤L+t+4, i.e. b_i≤i+3. In particular b_5≤8.

In this range all earlier tail sites contribute a mixed pair (the difference of their offsets is between 1 and 7≤L). No two tail sites can sum to the new site since 2L+3>L+8. The exact deficiency therefore is
 d_(L+i) = floor((L+1−i)/2) − floor((L+1−b_i)/2).
For the i-th offset put h_i=b_i−i, a nondecreasing list of five integers in [0,3]. The deficiency sum must be one. The entire parity bank is as follows:
- L even (n odd): h=00001,00002,00011,00012.
- L odd (n even): h=00002,00003,00011,00111.
These follow by direct substitution of the 56 increasing five-subsets of {1,...,8}; the formula depends only on the parity of L. Converting offsets gives exactly the displayed sets, including sufficiency since each bank has total deficit one.

At n=11 and 12 the same AP-prefix proof applies. The five-entry finite recursion below handles these two smaller L, without extrapolating the L>=8 upper bound. Its visit counts are 25 and 27 including all intermediate nodes, and the same four output rows result. This recursion considers every possible next site, since at each remaining position at least one pair is required.

```python
from collections import Counter
from itertools import combinations

def bank(n):
    L=n-5
    out=[]
    def visit(A,D):
        if len(A)==n:
            if D==1: out.append(tuple(A))
            return
        C=Counter(x+y for x,y in combinations(A,2) if x+y>A[-1])
        for s,k in C.items():
            d=len(A)//2-k
            if D+d<=1: visit(A+[s],D+d)
    visit(list(range(1,L+1)),0)
    return sorted(out)
for n in range(11,61):
    assert len(bank(n))==4
    if n%2:
        expected=[list(range(1,n))+[n+1],list(range(1,n))+[n+2],
                  list(range(1,n-1))+[n,n+1],list(range(1,n-1))+[n,n+2]]
    else:
        expected=[list(range(1,n))+[n+2],list(range(1,n))+[n+3],
                  list(range(1,n-1))+[n,n+1],list(range(1,n-2))+[n-1,n,n+1]]
    assert bank(n)==sorted(map(tuple,expected))
```
Independent integer recursion on n=11..60 visited 1300 partial nodes and returned four rows at each size. For n>=13 the parity bank is the proof, not this sample.

## Even the discriminant distinguishes all four

The primitive normal vector of each normalized set has coordinate gcd1, so the lattice discriminant is Σ v_i². Relative to [1,n], the four discriminant gaps in the displayed order are
- odd: 2n+1, 4n+4, 4n, 6n+3;
- even: 4n+4, 6n+9, 4n, 6n−3.
All four are distinct. Thus a norm-five shell is not required merely to distinguish the first defect stratum: the discriminant already does so. This does not classify norm-five shells or every near-maximal deficit.

Three archive lenses: [two-defect carousel repair windows](https://github.com/eliottcassidy2000/math/commit/4f533b6aa69fcdb43aa35fc92dd4d6bedc17de6f) suggest isolating a finite terminal bank; [sparse carousel-slot family](https://github.com/eliottcassidy2000/math/commit/3f76ac17a902764040df64505a61fe71f285c75c) warns not to infer repair cost from one scalar; [directed deletion–contraction](https://github.com/eliottcassidy2000/math/commit/d9a2d544e4616784fcfbc787ccc466871f4e401e) motivates a precise recurrence on the remaining tail sites. The paired-reflection argument is new to the present speed setting.
