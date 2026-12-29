# Exact 13-step optimum on the early-payment family

Extends the one-control witness at https://github.com/eliottcassidy2000/each-problem/commit/6bdbfca3a0e1ce50fc1319eb05903769dea51cb6. For every k>=8, from x=2^k-5, the fastest first drop with at most one forbidden even-input affine move takes exactly 13 raw steps. Exactly two words attain it:
    AHAHAAHAHHHHH
    AHAAAHHHHAHHH
where A=3x+1, H=exact halving. Both reach 243*2^(k-8)-4. Each uses five affines and eight halvings; the count gives 3^5=243. The distinct first payment occurs on move 5 or move 4, respectively.

Proof by a finite affine-prefix table with symbolic lifting. Keep state (a,b,h,c,w) for value (a*2^k+b)/2^h, number c in {0,1} of paid moves, and word w. Initialize (1,-5,0,0,empty). From a state of parity p, append H iff p=0, incrementing h; append A iff p=1 or c=0, changing (a,b,c) to (3a,3b+2^h,c+1-p). For depth 13, all input states have h<=12. Thus when k>=13 their parity is exactly (b/2^h) mod 2, constant on the family, and integrality propagates. Compute the table at k=13, without trimming successful paths. Its successive row counts are 1,2,2,3,4,4,5,5,6,7,7,8,8. For each of these 62 states, the value is strictly below x at k=13 exactly when a<2^h; the only such states are the two listed at depth 13, both (a,b,h,c)=(243,-1024,8,1). The difference is affine in 2^k, so its sign stays the same for all k>=13. For 8<=k<=12 the identical direct recursion gives just the two listed first hits, at depth 13.

Replay pseudocode:
    for k in 8..13:
      S=[(1,-5,0,0,"")]
      Z=2^k
      for depth in 1..13:
        W=[]
        for a,b,h,c,w in S:
          assert (a*Z+b) % 2^h == 0
          p=((a*Z+b)/2^h) % 2
          if p==0: W.append(a,b,h+1,c,w+"H")
          if p==1 or c==0: W.append(3*a,3*b+2^h,h,c+1-p,w+"A")
        hit=[]
        for a,b,h,c,w in W:
          below=(a*Z+b<(Z-5)*2^h)
          if k==13: assert below == (a<2^h)
          if below: hit.append(w)
        assert hit == expected_set_at_depth(depth)
        S=W

These two paid words are endpoint-equivalent but neither is ordinary; the result is an exact bounded-control first-drop optimum, not an ordinary convergence statement.
