# Three-cover matching width: exact triple-intersection projection

2026-12-31. For a bipartite graph with all edges meeting a marked three-vertex cover on ONE shore, let a,b,c be its three neighborhood sizes. This is the same as the independence polynomial of its line graph through degree 3. The split-shore cover is a different chart and is not included.

Put t=|N1∩N2∩N3|; x,y,z count leaves meeting exactly pairs 12,13,23, respectively. Write C=c12+c13+c23=x+y+z+3t, which is read from the quadratic matching coefficient p=ab+ac+bc−C. The cubic matching coefficient is

q=abc−c(x+t)−b(y+t)−a(z+t)+2t.

The total number of edges is m=a+b+c. Inclusion–exclusion proves both formulas by selecting named distinct endpoints. All seven leaf types are uniquely reconstructed once these four integers are given: the three singletons have counts a−x−y−t, b−x−z−t, c−y−z−t.

## The hidden triple interval is exact

Given nonnegative integer a,b,c,C, the attainable values of t are *every integer* in

max(0, ceil((2C−a−b−c)/3), C−(a+b+c−max(a,b,c))) ≤ t ≤ min(a,b,c,floor(C/3)).

If the interval is empty the quadratic count is unrealizable. Proof: let S=C−3t and capacities A_i=d_i−t where d=(a,b,c). A triple of nonnegative pair-only counts with sum S is a multigraph on the three cover vertices with S edges and degrees at most A_i. Such a multigraph exists iff S≥0, all A_i≥0, 2S≤Σ A_i, and S≤Σ A_i−max A_i. Necessity comes from degree sum and each edge meeting a nonmaximal-mark vertex. To construct it, choose degrees u_i≤min(A_i,S) summing to 2S, possible since the conditions imply Σ min(A_i,S)≥2S. Then x_ij=S−u_k is a nonnegative integer and gives exactly those degrees. Substitution and rearrangement give the claimed interval. Thus this projection has no holes in t, even when q does.

## Equal-degree parity holes

If a=b=c=A then C=3A²−p and q=A³−AC+2t. For A≥1, C can be any integer from 0 to 3A except 3A−1. Indeed the exact interval reduces to
max(0, ceil((2C−3A)/3)) ≤ t ≤ min(A,floor(C/3)).
(The third lower bound C−2A is weaker since C≤3A.) For C≤3A−2 the interval is nonempty, and C=3A is attained at t=A. For C=3A−1 its lower endpoint is A and its upper is A−1. Therefore at any fixed quadratic count the FULL cubic region on this regular cover is an arithmetic progression of stride two, explicitly from the lower to upper endpoint above. The missing parity is an exact, infinite family of gaps, not a numerical relaxation.

## Two equal degrees

More generally let a=b=A and c=B. With S=C−3t, the possible x values at each feasible t are exactly

max(0,S−(B−t)) ≤ x ≤ min(S,A−t,2(A−t)−S).

The lower condition prices the degree at the third mark. The upper conditions ensure that y+z=S−x can be split with both y,z≤A−t−x; hence they are sufficient and necessary. At fixed t the cubic values form the complete arithmetic progression
q=A²B−AC−(B−A)(x+t)+2t,
with step |B−A| (a singleton if B=A). The union of these explicit progressions over consecutive feasible t is an exact one-dimensional projected cubic region: no scan over all seven nonempty neighborhood types remains. In particular any attainable q at fixed C has congruence q≡A²B−AC mod gcd(|B−A|,2). This congruence is necessary, not generally sufficient.

## Completed finite audit

21,871 literal type rows, 5,888 fixed degree-and-C profiles (degrees 0–7), 926 two-equal feasible t-slices and 154 all-equal feasible t-slices. The following independently enumerates all four overlap variables with valid singleton counts and compares the projections.

```js
let banks=0,profiles=0,equal=0,two=0;
for(let a=0;a<=7;a++)for(let b=0;b<=7;b++)for(let c=0;c<=7;c++){
 let F=new Map;
 for(let t=0;t<=Math.min(a,b,c);t++)
 for(let x=0;x<=Math.min(a,b)-t;x++)
 for(let y=0;y<=Math.min(a-x-t,c-t);y++)
 for(let z=0;z<=Math.min(b-x-t,c-y-t);z++){
  let C=x+y+z+3*t,q=a*b*c-c*(x+t)-b*(y+t)-a*(z+t)+2*t;
  let r=F.get(C)||new Map,S=r.get(t)||new Set;
  S.add(q);r.set(t,S);F.set(C,r);banks++;
 }
 for(let C=0;C<=a+b+c;C++){
  let low=Math.max(0,Math.ceil((2*C-a-b-c)/3),C-(a+b+c-Math.max(a,b,c))),
      high=Math.min(a,b,c,Math.floor(C/3)),r=F.get(C)||new Map;
  if(r.size!==Math.max(0,high-low+1))throw Error("t");
  for(let t=low;t<=high;t++){
   if(!r.has(t))throw Error("gap");
   if(a===b){
    let S=C-3*t,l=Math.max(0,S-(c-t)),h=Math.min(S,a-t,2*(a-t)-S),Q=new Set;
    for(let x=l;x<=h;x++)Q.add(a*a*c-a*C-(c-a)*(x+t)+2*t);
    let actual=r.get(t);if(Q.size!==actual.size||[...Q].some(q=>!actual.has(q)))throw Error("q");
    two++;if(a===c){if(Q.size!==1)throw Error("same");equal++;}
   }
  }profiles++;
 }
}
console.log({banks,profiles,two,equal});
```

Historical roots: [complement-support overlap weights](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0), [lattice-gas dictionary](https://github.com/eliottcassidy2000/math/commit/bb4b25f1b9791286371cd99b376a3d9aa934f5de), [complementary six-site triangle pairs](https://github.com/eliottcassidy2000/math/commit/1aaf0ab0a55a14fabcb46559d5a3176287a4e2d2). The corresponding two-cover projected region is [here](https://github.com/eliottcassidy2000/each-problem/commit/9acd0aa53d7aed00bdbae4c3e0ef36c91c3c170c). This is a scoped matching-polynomial classification, not a claim about every tournament's odd-cycle packing polynomial or Chan–Pak.
