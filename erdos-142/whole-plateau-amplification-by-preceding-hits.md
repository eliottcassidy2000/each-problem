# One capacity plateau amplifies sliding deficits by an unbounded factor

Write R(m)=r₃(m) on m consecutive sites. This extends the [fixed-length plateau](https://github.com/eliottcassidy2000/each-problem/commit/9820f20577d45470aaf22f119a02585f82825618) and [two directions](https://github.com/eliottcassidy2000/each-problem/commit/33b5fefe346b503af5c6b4dd2ad47930106a2241) by taking all translates, not one scan length. It only uses the elementary [window cap](https://github.com/0thernes/erdos-142-frontier-dossier/blob/98b2abf9fe8f4608e1fd79570b5126626229a6c2/lab/square_increment/Sliding.lean).

Fix a finite 3-AP-free A in [0,N), an integer step a≥1 and a target length n. For every full window start y write D(y)=R(n)−#hits in that n-window; Z_k counts starts with D(y)≥k. Put t≥2 and Δ=R(n+t)−R(n). Let P count occupied pairs x,x+a with x+(n+t−1)a<N. Only one boundary is trimmed.

**Pair formula.** On a plateau Δ=0,

    Z₂ ≥ (t−1) P / floor(R(t)/2).

Indeed each pair sends one mark to every y=x+ia, 2≤i≤t. It lies wholly in the preceding t sites. These sites together with the target have at most R(n+t) hits, even when some of the preceding sites are outside [0,N) (extend A by zeros). Therefore D(y)+Δ dominates the number of hits in those t sites. Different pairs marked at the same y are disjoint: sharing a site would give three consecutive hits in progression coordinates. Thus if m_y is the number of marks received,

    2m_y ≤ min(R(t),D(y)+Δ),
    sum_y floor((D(y)+Δ)/2) ≥ (t−1)P.

When Δ=0 each marked y is deficient by at least two, giving the formula. As R(t)=o(t) by Roth, the factor tends to infinity, uniformly over the parent and the step. For a density-one set of n one can take t→∞ by the plateau argument: in [X,2X) at most t R(3X) starting positions see a jump for t≤X. Take t=floor(sqrt(X/R(3X))). No scan for unblocked lengths is required.

**Any depth, even off a plateau.** For 1≤h≤t, let M count starts x≥0 with x+(n+t−1)a<N whose h-window contains at least k+Δ hits, k≥1. Then

    Z_k · min(t−h+1, floor(h R(t)/(k+Δ))) ≥ (t−h+1) M.

Mark all y=x+ia with h≤i≤t. Each h-block falls in the preceding t sites so D(y)≥k. Each preceding hit can be used by at most h different blocks received at y; there are also at most t−h+1 incoming positions. This proves the bound. If blocks are required to start at an occupied site, R(t−h+1) is an additional multiplicity cap. On a plateau even h growing with h R(t)=o(kt) gives divergent amplification.

On any plateau, the h=k=1 case alone needs no pairs: Z₁≥t|A∩[0,N−(n+t−1)a)|/R(t). At depth two a supply of actual pairs or denser short blocks still matters. None of these inequalities removes the boundary allowance in the square-increment problem or controls its signed means.

## Replay

All 1,760 AP-free subsets at N=14, all steps with room, and 281,600 general depth comparisons. The extra check against the crude first-moment cap uses 2m_y≤D(y)+Δ and 2m_y≤R(t), dropping a factor of two on its right.

```python
R=[0]
sets=[]
for N in range(1,15):
 sets=[{i for i in range(N) if w>>i&1} for w in range(1<<N)
       if not any((w>>i)&(w>>(i+d))&(w>>(i+2*d))&1
                  for d in range(1,(N+1)//2) for i in range(N-2*d))]
 R.append(max(map(len,sets)))
checks=0
for A in sets:
 for a in range(1,N):
  for n in range(1,N+1):
   D=[R[n]-sum(y+i*a in A for i in range(n)) for y in range(N-(n-1)*a)]
   for t in range(2,N-n+1):
    if (n+t-1)*a>=N: break
    delta=R[n+t]-R[n]
    pairs=[x for x in A if x+a in A and x+(t+n-1)*a<N]
    for k in range(1,R[t]+1):
     assert sum(d>=k for d in D)*(R[t]-delta-k+1)>= (t-1)*len(pairs)-(delta+k-1)*len(D) if k+delta<=R[t] else True
    assert sum((d+delta)//2 for d in D)>=(t-1)*len(pairs)
    if not delta: assert sum(d>=2 for d in D)*(R[t]//2)>=(t-1)*len(pairs)
    for h in range(1,t+1):
     counts=[sum(x+i*a in A for i in range(h)) for x in range(N-(n+t-1)*a)]
     for k in range(1,R[h]-delta+1):
      assert sum(d>=k for d in D)*min(t-h+1,h*R[t]//(k+delta))>=(t-h+1)*sum(c>=k+delta for c in counts)
      checks+=1
print(len(sets),checks)
```
