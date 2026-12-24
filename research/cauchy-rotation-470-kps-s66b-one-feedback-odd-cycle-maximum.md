# S66b transfer 470: sharp all-conflict count with one feedback vertex

Historical source [S66b](https://github.com/eliottcassidy2000/math/commit/44c6e64cc7229ec5942862ac768bd5957e70c43a) includes contradictory all-conflict counts (it even lists H=21 as present while its independent H census lists it absent). The preceding [S66 transfer](https://github.com/eliottcassidy2000/each-problem/commit/09d2932d31fdf047fc35956bcaef104965b5cd81) settles that specific alpha_1=10 fiber. The new result is a sharp all-order bound in a natural physically realized subclass.

## Exact equivalence and a caution
For any tournament the maximum number of disjoint odd directed cycles equals the maximum number of disjoint directed triangles: each directed cycle has a strongly connected induced vertex set and therefore contains a directed triangle on its support; conversely a triangle is an odd cycle. In particular alpha_2=0 is equivalent to every pair of directed triangles intersecting. It does NOT imply one common vertex (the regular five-tournament already supplies a counterexample). Helly's theorem does not apply to these discrete convexity-free supports.

## Theorem (one feedback vertex)
Suppose deletion of v gives the transitive ordered shore 1→2→...→m, m=n−1≥2. Let b_i=1 if v→i and b_i=0 if i→v. Then
alpha_1 = sum_{i<j} b_i(1−b_j) w(j−i),
where w(1)=1 and w(d)=2^(d−2) for d≥2. All odd cycles use v, so I(x)=1+alpha_1 x. The exact maximum is
M(n)=2^(n−2)−2^(floor((n−1)/2)−1)−2^(ceil((n−1)/2)−1)+1.
Equality holds precisely when b=1^a0^b and a,b differ by at most one (here a+b=m); up to isomorphism and converse this is one construction. It is strong. The number of maximizing binary charts is one for m even and two for m odd.

Proof: Every directed odd cycle through v is specified by an increasing nonempty even-sized list of shore vertices, with first an outneighbor and last an inneighbor. With endpoints i,j, choose an even-sized subset of the j−i−1 intervening vertices: there is one choice if adjacent, otherwise half of all subsets. This gives the formula. If a word has adjacent inversion 01, swap it to 10. Its mutual contact gains one. For each earlier 1 or later 0, the matching endpoint moves one unit farther away, so its weight cannot decrease; all other contributions are unchanged. Thus every inversion swap gives a strict gain. For fixed a,b the unique optimum word has all ones first, then zeros. Its even subsets meet both shores; inclusion-exclusion counts 2^(m−1)−2^(a−1)−2^(b−1)+1. The last sum is minimized by balancing the positive integers a,b. The all-zero and all-one words have zero cycles, strictly below the optimum. Strongness follows because the root points to the first shore vertex and the last shore vertex points to the root.

## Exact scope boundary
The six-site strong board from [S65](https://github.com/eliottcassidy2000/each-problem/commit/ef9dfefa244be2cde7ddbb1cdc6ea83d426325e3), rows [50,8,3,5,14,30], has twelve odd cycles with no disjoint pair. The one-feedback maximum at n=6 is eleven, hence this board necessarily has feedback vertex number ≥2. It has feedback vertex number exactly two: delete vertices 0 and 1, leaving order 5→4→3→2 (check rows: 5→4,3,2; 4→3,2; 3→2). Thus the single-hub law cannot silently serve as the unrestricted alpha_2=0 maximum. A natural next problem is the sharp two-feedback version, distinguishing intersecting triangle supports and disjointness of longer cycles.

## Replay
For m=2,...,16 exhaust all 2^m words and evaluate the displayed sum. The maxima (n=3,...,17) are:
1,2,5,11,25,53,113,233,481,977,1985,4001,8065,16193,32513.
The maximizing word count alternates 1,2. The exact loop checked 131,068 binary charts.
```python
for m in range(2,17):
    record=-1; count=0
    for B in range(1<<m):
        z=sum((1 if j==i+1 else 1<<(j-i-2))
              for i in range(m) for j in range(i+1,m)
              if B>>i&1 and not (B>>j&1))
        if z>record:record=z;count=1
        elif z==record:count+=1
    a=m//2;b=m-a
    assert record==2**(m-1)-2**(a-1)-2**(b-1)+1
    assert count==(2 if m%2 else 1)
```

## Cross-connections
- [Clean-cut swap](https://github.com/eliottcassidy2000/each-problem/commit/1aee3db69d7d9545fd9e517c4fd898cba948c351): adjacent swaps can preserve or improve a specifically marked seam; here the swap strictly increases the weighted inversion sum.
- [Degree versus complement cancellation](https://github.com/eliottcassidy2000/math/commit/9240cf5eb4ccc00c98b1288cd74a1ed12b7287f4): inclusion-exclusion prices the two monochromatic shore families, retaining the mixed lists.
- [Physical onset of disjoint pairs](https://github.com/eliottcassidy2000/math/commit/b66eb408775ab49f6558e8fd25e759adc8978a81): exact two-pack absence is a support condition, not a formal Hamilton coefficient budget.
- [Fixed-site switch metric](https://github.com/eliottcassidy2000/math/commit/b42484de0283ca7cb05b84eb6915548204cc9611): local moves are monotone only under the correct objective and marked chart.

Scope: the sharp one-feedback law and exact two-feedback counterexample, not a proof for general intersecting triangle families or of unrestricted Hamilton spectrum.
