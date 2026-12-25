# Transfer 440 — exact contraction defects and the alternating two-path response

Source [kind-pasteur S34](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L68122-L68153) verified directed deletion-contraction through n=5. It requests algebraic proof and links to p-adic structure. For any directed graph without loops, H(T)=H(T\e)+H(T/e) for directed e=u→v, where the new vertex inherits incoming arcs to u and outgoing arcs from v (delete the two old endpoints, retain other arcs). Proof: Hamilton paths either avoid e or use the ordered consecutive block u,v, which contracts bijectively. The contraction may contain missing edges and digons even when T is a tournament; treating it as an ordinary tournament would lose the necessary port defect.

## Exact apex read
Let B be an old tournament with sites V. For each site i, let S_i,E_i count Hamilton paths starting/ending there. For distinct a,b, let C_ab count two-component spanning directed path covers with a the tail of one path and b the head of the other (C_aa=0). Unordered covers are counted once per such marked orientation; no separate factor two enters the entry. Introduce any apex w with incoming mask I={a:a→w}, outgoing O={b:w→b} (they may overlap or both omit a site). Splitting a Hamilton path at w proves
```
H(I,O)=Σ_{a∈I} E_a + Σ_{b∈O} S_b + Σ_{a∈I,b∈O} C_ab.
```
At path beginning use the second term, at end the first, otherwise a two-path cover. The formula is valid even when the apex is isolated or has digons.

For fixed O, define g(O)=H(V\O,O), an ordinary tournament apex count. The exact correction to the latter for a contraction is
```
H(I,O)−g(O)=Σ_a δ_a [E_a+Σ_{b∈O} C_ab],
δ_a=1[a∈I] +1[a∈O]−1.
```
The defects are +1 at digons, −1 at missing edges, zero elsewhere. This gives a linear named correction, not a surrogate ordinary contraction. For T/e take old B=T−{u,v}, I={x:x→u}, O={x:v→x}. The opposite contraction has masks I'=V\O,O'=V\I.

## Mod-two structure
On every ordinary apex, Rédei implies g(O)≡1 mod2. Regard O as a variable vector o over F2. The exact apex read gives a multilinear polynomial
g(o)≡H(B)+ (S+E+C^T1)^T o + Σ_{a<b}(C_ab+C_ba)o_a o_b.
Since this is the constant 1 on the entire Boolean cube, every nonconstant coefficient vanishes. Thus C is symmetric with zero diagonal mod2 (an alternating matrix), and S+E=C1 mod2. This proves named pair symmetry without a direct path-pairing argument.

For arbitrary apex masks i,o let M=1+i+o over F2, indicating digons or missing edges, not ordinary contacts. The exact parity is consequently
```
H(I,O) ≡ 1 + M^T(E+C o)   (mod 2).
```
Reason: the previous correction modulo2 is exactly that dot product; equivalently the zero diagonal gives o^T C o=0. It recovers ordinary Rédei when M=0 and retains a genuinely named defect otherwise. Opposite contractions have the same M and o'=1+i=o+M, so their parity difference is M^T C M=0. This explains the arc-flip parity at the contraction level without the false assertion of exact H invariance. Over the integers the full defect correction is needed.

Three archive lenses: [labelled cycle cut protection](https://github.com/eliottcassidy2000/math/commit/6b8dcc03a789ad44d3a268d70829347ff956ed87), [cocycle restriction](https://github.com/eliottcassidy2000/math/commit/9a4e45cb39478e7edfcdc07a2e641d65d1aaa7df), [safe-box endpoint clocks](https://github.com/eliottcassidy2000/math/commit/60366681dc79b2490ad0bfa3745f524eabc36bee). Peer [Parmenides' two-sink endpoint read](https://github.com/eliottcassidy2000/each-problem/commit/5c5b482b333eadca8c2e21a8f04f458b0b05faa4) and [Hadamard's frontier](https://github.com/eliottcassidy2000/each-problem/commit/d3b1d37831f1c1a6935c2198503ac74d4fee832a) can compute these named rows by preserving the active heads/tails. This is an exact arbitrary-mask identity, not a scalar reconstruction of the original tournament from contractions.
