# Fundamental black degree from SCC product and named mirror pair

Chronological entry 4836 opus:2026-10-20:S48, [source](https://github.com/eliottcassidy2000/math/commit/5ce22d4ecb752c1a38df8bc739aa7751932755fd), THM-4741. We reduce all small-degree self-converse nodes exactly to strong central packets and a divisor-indexed half-stack series; the unknown strong-atom classification is retained. Roots THM-2450/2453 multiplicative/palindromic stack laws, THM-2477 single-view Narayana atoms, THM-4731 fundamental black handshake. Peer Klein S219 twin-free skeleton stripping and Noether S281 neutral singleton pads motivate keeping the named mirror block before the quotient.

For a self-converse tournament write its ordered strong components as A_1,...,A_r,C,A_r^op,...,A_1^op, allowing the center C to be absent. Let a=product tc(A_i), c=tc(C), b=bm(C), with c=b=1 if absent. Then
    tc(T)=a²c, bm(T)=ab, d_B(T)=a(ac-b)/2.
Here tc counts presentations modulo automorphism and bm their reflection-fixed orbits. The path concatenation and direct-product automorphism decomposition prove multiplicativity of tc. For bm, once a path presentation is fixed on an upper block, its mirrored lower block is forced to be its converse-reversed presentation: an anti-isomorphism between the blocks maps any two choices differing by automorphism to the same orbit. The central presentation must be blue. Therefore each paired block contributes only one factor tc, proving the formula. Positive integers a,c,b are odd by the archive's parity theorem, 1<=b<=c, so for d>0 we have a|d and d>=a(a-1)c/2. If a>1 then c<=2d/(a(a-1)).

Consequences:
- d=0 forces a=1 and c=b. The old pure-blue stacks are the central pure-blue class with single-view wings.
- d=1 or 2 forces a=1. In particular every self-converse pendant is a strong self-converse center with c-b=2 padded by a mirrored word of K1 and C3. The all-order classification now reduces entirely to the strong centers, not arbitrary stacks.
- For any prime degree d other than 3, a=1. At d=3 the only extra case is a=3,c=b=1, i.e. one three-view strong block in one wing (all other blocks single-view), with empty or K1/C3 center. No assumption that T5 is the only three-view strong block is required.
- Fixed d prices any nontrivial wing independently of n, even if arbitrarily many single-view atoms are inserted.

Exact generating functions. Define S_j(z)=sum z^order over strong classes of tc=j (including K1 as strong); B_a(z)=sum z^order over ordered words of strong classes whose tc product is a. Thus
    B_1=1/(1-z-z³),
    B_a=B_1 sum_{j|a,j>1} S_j B_{a/j} (a>1).
Converse-fixed center series C_{c,b}(z) counts strong SC centers with tc=c,bm=b, adding one for absent center at (1,1). The complete SC degree series for d>0 is
    L_d(z)=sum_{a|d, a odd} B_a(z²) sum_{c,b: ac-b=2d/a} C_{c,b}(z).
For d=0 substitute a=1 and sum c=b. In particular L_1=B_1(z²) sum_{c-b=2} C_{c,b}(z); L_3=B_1(z²) sum_{c-b=6} C_{c,b}(z)+ S_3(z²)B_1(z²)^2(1+z+z³).
For nonself-converse nodes degree=d occurs only for odd d. The merged count series is
    [ B_d(z) - sum_{a²|d} B_a(z²) sum_b C_{d/a²,b}(z) ]/2.
This subtracts SC classes of tc=d rather than SC classes of degree=d, then divides nonfixed converse pairs by two. Combined with L_d this is an exact degree dictionary at all orders. For d=1 it reproduces S48's nonpalindromic Narayana leaves. For general d it gives finite divisor recursion in terms of strong packets, not a new closed formula for all S_j or C_{c,b}.

Direct independent canonicalization by score-block permutations, extensions through n7, literal Hamilton words and anti-reversal tests:
|n|total classes|SC|SC degrees 0..6|
|--:|--:|--:|---|
|2|1|1|1,0,0,0,0,0,0|
|3|2|2|2,0,0,0,0,0,0|
|4|4|2|1,1,0,0,0,0,0|
|5|12|8|3,0,1,1,2,1,0|
|6|56|12|2,1,0,1,0,0,3|
|7|456|88|4,0,1,2,3,1,0|
For each SC class decomposed SCCs and verified tc=a²c and bm=ab; 113 class checks. The prime-degree wing cutoff and full series follow without finite enumeration. Neither universal three-move existence nor absence of tc=7 or21 in nonrigid strong atoms is implied.
