# Every odd residue at every modulus occurs in the one-apex bilinear join family

Recovered archive session 5203 (Opus Nov4 S78), [one-apex join coverage](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/old_mark_bound_lorentzian_gadgets_one_apex_join_coverage_20261104.md). The source F1 uses H=(1+u)(1+v)+g(u)g(v)-e(u)e(v), e(u)=[u even], g(0)=1, g(2v+1)=g(v), g(2v)=g(v)+v+(v mod2). Its large finite sweep reports a mod3 bias of misses. We show NO finite modulus, including arbitrary odd prime powers combined with a dyadic modulus, removes a permitted odd residue from F1. This is local reachability, not density-one or exact scalar coverage.

## Odd modulus profile reachability
Write a positive odd binary word's state as (x,g)=(1+v,g(v)). Over Z/M for any odd M, appending 1 gives A(x,g)=(2x,g), and appending 01 gives B(x,g)=(4x-2,g+x). Both are permutations of the finite state set, so their inverse transformations are realizable by positive words (repeat the map until its finite permutation order).

The generated group contains T=A^(-2) B:(x,g)->(x-1/2,g+x), and U=A T A^(-1):(x,g)->(x-1,g+x/2). The two orders TU and UT have the same x movement but g increments differing by -3/4. Their quotient is a pure g translation by -3/4. T itself translates x by a unit.

If 3 does not divide M, these operations reach every (x,g). Otherwise central translation supplies all g differences divisible by3, while T^3 supplies every x difference divisible by3 and fixes g modulo3. Modulo3 the orbit of the actual seed (2,1) is all nine pairs: T has cyclic orbit {(2,1),(0,0),(1,0)}, A sends (2,1) to (1,1); its T-orbit contains (2,2), and A sends that to (1,2), whose T-orbit completes the square. Since A,T are permutations, the mod3 action is transitive from ANY starting state. First choose the target two residues mod3, use T^3 to align x modulo M, and then the central shift to align g modulo M. This proves full reachability of the odd-modulus rooted profile from any odd-word seed.

## Simultaneous exact dyadic register
Fix a>=1 and desire any odd g_0 modulo 2^a. Start with the binary word 1. Appending a ones followed by a zeros raises g by 2 modulo 2^a: immediately after the ones the value t is odd and equals -1 mod2^a; after the zeros the increment is (2^a-1)t+1=2 mod2^a. Repeat at most 2^(a-1)-1 times to set g_0, then append a ones. The resulting word is odd, x=0 mod2^a, g=g_0 mod2^a.

Now use only A (append1) and B_a (append 0 then a ones). Both preserve x=0 mod2^a and g=g_0 mod2^a. On the odd modulus, B_a=A^(a-1) B, so they generate exactly the same finite permutation group as above. Thus with a single literal binary word we can set x,g arbitrarily mod M while preserving the dyadic register. The finite graph of M^2 states has a simple path of length at most M^2-1 to any target, using blocks of length at most a+1, after the explicit preparation word of O(a2^a) bits.

## Physical join
Given modulus 2^a M and permitted odd target residue r, choose odd u,v independently by this construction with x_u=x_v=0 modulo both 2^a and M, g(u)=r, g(v)=1 modulo both. Then e(u)=e(v)=0 and H_F1=x_u x_v+g(u)g(v)=r modulo the full modulus. For odd M alone use a=1 and an odd representative of r. Every such output comes from the source's actual one-apex pair construction.

This is strictly stronger than the single mod42 strip as a modular theorem but does not show a specific small integer is attained by F1 or force prime values: the binary words may be very long, and the local witnesses change with the modulus. Thus it explains why the observed mod3 miss imbalance is not a permanent residue-class obstruction.

## Finite controls
60 complete odd-modulus state banks, M in {1,3,5,7,9,15,21,27,45,63,81,105}, a=1..5: each BFS using A and B_a visits all M² states (125,700 visited total). The dyadic increment proof is exact. This reuses only the archived binary recurrence and physical F1 join law. The new result is the joint modulus construction retaining both state coordinates, not an extrapolation of miss statistics. Chan-Pak remains open.
