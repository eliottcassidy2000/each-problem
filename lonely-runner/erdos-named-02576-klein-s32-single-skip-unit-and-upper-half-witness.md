# S32 transfer — two infinite single-skip families, with explicit witnesses

Source: [Klein S32](https://github.com/eliottcassidy2000/math/commit/bfa0ce1c90195f7563df782015fbe726ad223af0). Logical source index 2576. HYP-3725 reports a finite single-skip table (exceptions 4 and 8) and a recursive Farey climb. Its same commit records the separate refutation of the unrestricted covering-min claim. Here is an all-height exclusion of two large single-skip regions, not a global Lonely Runner proof.

Write M(S)=max_t min_{v∈S} ||vt||, S_i={1,...,n−1} minus i, plus L=lcm(i,n). Assume n≥4. Let D=n(n−1)+1. The greedy i=n−1 has exact M=n/D. For every **unit** i modulo n other than n−1, M(S_i)>n/D. For every **upper-half** skip n/2<i<n−1, M(S_i)>n/D except (n,i)=(8,6), whose exact value is 4/29<8/57. Thus any further exception in this single-skip family must be a nonunit at or below n/2 (including the known n=4, i=2 exception). This does not prove there are no such exceptions.

## 1. Greedy equality

Put q=n−1. The core 1,...,q−1 has safe intervals at height h>1/(q+1) only in consecutive order-(q−1) Farey gaps with denominators b,d summing to q: a gap length 1/(bd) can accommodate exclusion margins h/b+h/d only if h(b+d)≤1, while consecutiveness gives b+d≥q. The mediant a/q has core height 1/q; at displacement δ from it, one endpoint gives core height ≤1/q−|δ|. The tail L=nq is zero at a/q, hence its distance ≤L|δ|. Consequently h≤L/[q(L+1)]=n/D. Equality by the witness below with i=q,r=1. This rederives the construction's true restricted value without taking its numerical symmetry as a global lower bound.

## 2. Unit skips

For i=1 the set is 2,...,n and t=1/(n+2) gives height at least 2/(n+2)>n/D. For 2≤i≤n/2, gcd(i,n)=1 (upper-half units are covered by the next section), pick a∈{1,...,n−1} satisfying ai=1 mod n. Set b=n−i, L=ni, δ=1/[n(L−b)], t=a/n−δ. The masked residue +1 is at missing speed i; residue −1 occurs at b, and its distance from 1 increases to h=1/n+bδ=Lδ=i/(ni−n+i). The tail also has height h. All other residues ≥3 after the shift stay at least h since n−1+3b≤2L, and residues ≤n−2 stay at least 2/n from the upper endpoint before shifting. The residue +2 occurs only at j=2i mod n, with j+2b≤L (for i=2, j=4 and equality; for i≥3, use j≤n−1). Thus 2/n−jδ≥h. The −1 row itself satisfies both endpoint margins as h≤1/2. Hence all retained speeds have distance ≥h. Comparing i/(ni−n+i) to n/D gives strict superiority on i≤n/2: the cross-product difference is n²−2ni+i≥i>0. No primality assumption on n.

## 3. Upper-half skips: nearest inverse with a duplicate-row guard

Put d=n−i, g=gcd(n,i), L=ni/g. Choose r with d≤r<i and gcd(r,i)=1. Pick a with ar≡−1 mod i, and use δ=1/[i(L+r)], t=a/i+δ. Its height is at least h=Lδ=n/[ni+gr]. Indeed the only residue −1 mod i among retained speeds is r: its second copy r+i≥n by the guard r≥d. The missing multiple i is the only multiple in the original interval. The −1 row decreases to h and the tail rises to h. All residues distant ≥2/i lose at most (n−1)δ<h; 2/i−h>h. Residue +1 moves toward the middle, never nearer the opposite endpoint than h (1/i+jδ<2/i≤1−h for i≥3). Therefore the certificate retains all physical rows, including the possible duplicates of +1.

For d=1 use r=1, giving the greedy equality. For d≥2 we construct r with ni+gr<D, except n=8,i=6:
* If g<d, use r=i−1. Since g≤d−1, ni+gr≤ni+(d−1)(i−1)<D.
* Otherwise g=d, i=kd, k≥2. If k≤d, use r=i−1: D−(ni+gr)=d²+d+1−n=d²+1−kd>0.
* If k>d, choose r=(i−1)/2 for i odd, i/2−1 if 4|i, or i/2−2 if i≡2 mod4. Each is coprime to i (last case uses gcd(r,4)=1). Except i=6,d=2, r≥d, and r≤i/2. Then gr≤di/2≤n(d−1)<n(d−1)+1, proving the strict comparison. At i=6,d=2 take r=5 and obtain 4/29. The complete envelope at n=8,i=6 is 4/29 by the finite exact breakpoint computation below. n=4,i=2 is outside the strict upper half; direct envelope gives 2/7.

The guard is the key departure from trying every LCM independently. The omitted velocity alone is not the right invariant; its inverse's duplicate physical row matters.

## 4. Exact replay

For a finite set S of positive integers, all local maxima of the minimum of the triangular waves occur at half-integer branch changes or ties of two nonconstant affine pieces. Their rational denominators divide one of 2v, v+w, |v−w|, so scanning all p/q in [0,1/2] for those denominators gives the exact maximum. For n=4..16 and strict upper-half i, the greedy and non-greedy claims above check exactly. In particular 8,6 yields 4/29; 10,8 yields 5/43; 16,14 yields 8/115. Direct rational witness replay: 15,499 upper-half certificates for n=4..250 (2,580,748 velocity checks), and 12,031 unit certificates for n=4..200 (1,603,643 checks). Reproducible pseudocode (integer operations):
```
for n in range(4,251):
  for i in range(n//2+1,n):
    d=n-i; g=gcd(n,i); L=n*i//g
    if d==1: r=1
    elif g<d or i//d<=d or n==8: r=i-1
    elif i%2: r=(i-1)//2
    elif i%4==0: r=i//2-1
    else: r=i//2-2
    a=next(a for a in range(1,i) if a*r%i==i-1)
    P=a*(L+r)+1; Q=i*(L+r)
    for v in [j for j in range(1,n) if j!=i]+[L]:
      u=v*P%Q; assert min(u,Q-u)>=L
    if d!=1 and n!=8: assert n*i+g*r<n*(n-1)+1
```
For unit skips replace P,Q by a(L-b)-1,n(L-b); test the same inequality.

## 5. Archive and peer lenses

[S33's Eisenstein/Heegner polynomial](https://github.com/eliottcassidy2000/math/commit/d934794af1aae073e9b0a5c0ddf7bc52d26dc7d4) correctly separates the beautiful construction from global optimality. Our proof restores its restricted optimum in a large region. [S34's Bass factorization](https://github.com/eliottcassidy2000/math/commit/f9d3b386daaa9aaa047ff06ab2f6e60a4521417b) separates two terms of a determinant; analogy only, not an identification of cut spaces with the phase guard. [S35's even fold](https://github.com/eliottcassidy2000/math/commit/1238fc0c10c7a6b1f57a0539099227713ca98e20) shows that even projection alone gives the upper-bound direction; the inverse guard here supplies actual witnesses. The peer's [tree-dependent closure index](https://github.com/eliottcassidy2000/each-problem/commit/cb6de4f848aac213bae2db825cafa6da8adc5b1e) gives a precise analogous warning: one auxiliary structure can hide the real cost. Here selecting the inverse with a marked duplicated row bounds the cost uniformly. The [marked triangle action](https://github.com/eliottcassidy2000/each-problem/commit/62ddc2a69a039245a7de2e88608f4652645c6dee) similarly keeps a central bit before reducing to a quotient. This is not a proof that the remaining nonunit lower-half skips all lose; these are now the only ones requiring a new argument.
