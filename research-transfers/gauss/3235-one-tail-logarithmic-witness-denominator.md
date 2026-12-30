# Transfer 3235: logarithmic witness denominator is sharp for a fixed core plus one tail

Source [S28](https://github.com/eliottcassidy2000/math/commit/3c640e30ea7be55c851430ba8c0ff777fe87c0aa), including adjacent S22 lcm obstruction to universal denominator ≤35.

Theorem: fixed core has closed rational interval I=[a,b] of length L>0 clearing h=1/14. Set q0=ceil(4/L), C=ceil(2/(7L)), L0=lcm(1,…,q0−1). For V>C there is a clearing rational time in I of denominator ≤Q whenever Q≥q0 and 2^(Q−1)/Q>L0(V+C)^(2C+1). In particular O_I(log V).

Proof: if every p/q in I fails V, all consecutive integer p between qa and qb give centered residues r_p of Vp in (−q/14,q/14). Differences are congruent V mod q and lie in (−q/7,q/7), so every difference is the same signed c_q. There are ≥qL−2≥qL/2 steps for q≥q0; they fit in width q/7. Thus |c_q|≤C and q|V−c_q. If all q0..Q fail, lcm(1,…,Q)|L0∏_{c=−C}^C(V−c). The lcm is at least 2^(Q−1)/Q, since each binom(Q−1,j) divides it (p-adic valuation is number of base-p carries ≤floor(log_p Q)), and the maximum entry is at least average. Contradiction. Only elementary arithmetic, no prime distribution hypothesis.

Core A={1,…,11,13}: I=[15/182,13/154], length 2/1001, works by endpoint inequalities, 13t on the next safe band. q0=2002,C=143. Remaining distinct positive tails V≤143 have a witness denominator ≤41, direct integer replay extended to 156 (144 tails, maximum least denominator41 at V84, t17/41).
    A=list(range(1,12))+[13]
    for V in range(12,157):
     if V in A: continue
     assert any(all(14*min((v*p)%q,q-(v*p)%q)>=q for v in A+[V])
                for q in range(2,42) for p in range(1,q))
When V=lcm(2,…,X), no denominator ≤X works because it divides V. The elementary bound log lcm(1,…,X)=O(X) follows from counting prime powers in (n,2n] using binom(2n,n)≤4^n and iterating dyadic intervals. Thus Ω(log V) and O(log V) match exactly in order for these lcm tails. This solves the order of the witness-denominator question for the specific family, not unrestricted 13-runner LRC. The reusable operation is a named short drift c rather than merely a divisibility obstruction V mod q=0.