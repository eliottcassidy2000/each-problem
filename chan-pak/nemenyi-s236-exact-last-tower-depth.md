# Sharp transverse tower distance and a four-candidate suffix decoder (S236)

Source [THM-5080](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5080-port-orbit-polyhedral-cones-sharp-growth-and-all-word-tower-ray-rigidity.md): exact four-ray cone for the frozen 15 base-three generators, all-word qualitative tower-ray rigidity. Here quantify the distance and recover the last tower-run length within four candidate integers, at all depths.

Use coordinates a=h-3E, b=O-2E, L=h+2E+O, and Q(a,b)=a²-3ab+3b². The tower M1 sends (a,b) to (a-3b,a-2b), an order-three map preserving Q, and L to 2L. Thus delta=Q/L² is exactly divided by 4 per tower letter. The four rays of the known cone are r0=(1,0,1), r1=(97,32,33), r2=(25,17,17), r3=(1,8,8). Normalizing L=1 gives their convex hull. By convexity, maximum delta over the cone is attained at a vertex; four values are 1/4,2977/37636,217/5776,169/625. So upper bound 169/625 is attained at r3=M4 seed.

## Exact reset lower bound

For each non-tower M_i, normalized transverse image is convex hull of four points
p_j=(a(M_i r_j),b(M_i r_j))/L(M_i r_j).
The quadratic Q has positive-definite inner product B(u,v)=u1*v1-3/2*(u1*v2+u2*v1)+3*u2*v2. To certify exact minimum Q(z) on this hull, it suffices that z is a convex combination of points and B(z,p_j)>=Q(z) for all four: Q(p)-Q(z)=Q(p-z)+2B(z,p-z)>=0. This is entirely integer/rational algebra. The following certificates list i, endpoints j,k, weight theta of point k, and minimum Q (use z=(1-theta)p_j+theta*p_k).

2 0 3 1 217/5776
3 0 3 1 1543/16129
4 0 3 1 9397/52441
5 0 1 1 3169/341056
6 0 1 1 22279/948676
7 0 3 1 703/73441
8 0 0 0 4/289
9 0 3 1 17101/330625
10 0 3 1 13333/185761
11 0 1 583/992 121/5425
12 0 1 1 354121/16670889
13 0 3 1 703/205209
14 0 1 1 44092/2266327
15 1 2 29552314620/37986733771 187989168/37986733771

All 56 supporting inequalities were verified exactly by fraction arithmetic using the archived generator list (out/generators_base3_15.txt). The global minimum is **703/453²**, attained literally by chronological word (4,13) from seed, since M13 r3=(175,76,126), a=-53,b=-26,L=453. Thus this is sharp on the infinite physical orbit, not merely relaxed cone geometry.

## Suffix depth

Any non-pure-tower word has a last non-tower letter, followed by t tower letters. Its final state satisfies
(703/205209)4^-t <= delta <= (169/625)4^-t.
Both extremes sharp for each t by appending t tower letters to the respective physical extremizers. Consequently t belongs to
[ceil(log_4((703/205209)/delta)), floor(log_4((169/625)/delta))] intersect Z>=0.
Since the ratio of constants is less than 4^4, this interval contains at most four integers. Use rational comparisons to avoid numerical logs. Pure tower words have delta exactly 4^(-r-1), with r their total length. This is an exact finite candidate decoder for trailing depth, not a unique word or arbitrary-state recognition theorem.

In addition L(M_i s)>=2 L(s) for all i, with equality globally for the tower; for non-tower i the four-ray minimum ratio is >=292/97 (M5 r1 gives 3.010309...). Hence if r letters contain k non-towers, L(s)>=2*2^r*(146/97)^k, a weighted complexity bound. This follows directly from the four ray evaluations; the L ratio refers to the actual marked coordinate, not the previous separate sharp h expansion. Scope: 15-generator ternary subalphabet only, no extension to the 57 alphabet, no claim of orbit cofiniteness.

Historical roots: S236 exact cones, S226 nested observation lattice, S217 reflected pair energy; KPS's golden boundary chain and Cauchy's recursive marked digit budget retain analogous depth sidecars. The crucial invariant here is a genuine Eisenstein-like quadratic norm in the transverse two-dimensional register, not just approximate convergence to a ray.
