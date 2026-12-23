# S6040 — full-prefix half-grid: exact limiting measure and odd-modulus independence

Source: [half-grid selector](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_half_grid_selector_20261118/README.md) and its [all-moduli controller](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_half_grid_selector_20261118/ALL_MODULI.md). The latter already gives congruence-existence for every modulus using an unrestricted prefix. Instead of a sparse chosen suffix, let u range uniformly over all odd m-bit addresses. Fix k≥0, h=12·2^k−1, R=36·3^k−h. The actual strong tournament count is H=Ru+hF(u)+2h−5.

## Theorem 1: bilateral limit

Write u's bits b_j from the least significant end, so b_0=1 and b_{m−1}=1. Expanding the archive recursion gives exactly

F(u)=1+Σ_{j:b_j=0} (floor(u/2^{j+1}) + b_{j+1}),

with missing higher bits zero. In particular

|F(u)/u − Σ_{j=0}^{m−1}(1−b_j)/2^{j+1}| ≤ (m+1)/u.

The leading bits determine u/2^m and the trailing bits determine F(u)/u. For any fixed d, use d leading and d trailing bits, which are independent for m>2d; the omitted tails are ≤2^{−d} and the displayed error tends to zero. Thus jointly

(u/2^m, F(u)/u) ⇒ (A,B),  A uniform[1/2,1], B uniform[0,1/2] independently.

It follows H/2^m ⇒ A(R+hB). This is an actual word-measure law, not an assumption about uniform distinct Hamilton counts. Its distribution function at x is

(2/h) ∫_R^{R+h/2} min(1,max(0,2x/y−1)) dy.

This gives an elementary piecewise logarithmic formula, with cuts R/2,(R+h/2)/2,R,R+h/2 (ordered as written because R>h/2). The endpoints and density derive from independent real-space leading and reversed trailing registers: a half-grid analogue of two boundary charts, not two independent integer slots.

## Theorem 2: finite odd registers decouple from the real limit

Fix any odd M. The joint state (u mod M,F mod M,e=u mod2) when one random bit b is appended evolves by

b=1: (2u+1,F,1);
b=0: (2u,F+u+e,0).

For fixed e,b the pair map is bijective mod M. Uniform on all 2M² states is stationary: each target (u',F',b) receives exactly one predecessor of each old parity e, each with transition probability 1/2. The chain is irreducible. From an even state append 1; on odd states the archive's macros A=1,B=01,C=001 generate the full pair register modulo M (their explicit positive-word transitivity proof is in ALL_MODULI, using 1/4 translation in U and a unit F shift at U=0). To reach an even state, invert its one-step zero map from an odd state, reach that predecessor, append zero. At (u,F,e)=(-1,0,1) the 1 transition is a self-loop. Thus finite irreducible and aperiodic, hence convergence to uniform exponentially fast for fixed M. Elementary proof: choose paths from every state to this self-loop and thence to every state, pad with loops to common length K; every entry of P^K≥2^{-K}, giving strict total variation contraction.

Condition now on any fixed d leading and d trailing bits of u (including its leading and terminal 1). The middle bits stay independent uniform; after the middle, a fixed suffix on a uniform pair with fair parity leaves the pair uniform, since each deterministic pair map for its predecessor parity is bijective. Therefore (u mod M,F mod M) is asymptotically uniform independent of the limiting (A,B). More precisely each fixed dyadic rectangle specified by the two bit ends has joint register discrepancy O_M(ρ_M^{m−2d}), for ρ_M<1 independent of the particular end bits.

Because gcd(R,h)=1 (R+h=36·3^k and h coprime to6), the linear observation R u+hF+2h−5 is surjective mod M with exactly M precursors per residue. Consequently for fixed k and M, the actual H residue is asymptotically uniform independent of H/2^m. This includes arbitrary odd prime powers simultaneously. No uniform-in-M rate is claimed, and no assertion about distinct counts, prime targets, or absolute hitting follows.

## Past connections

The Ramanujan prime window has two half-grid entry/exit layers; old two-reservoir center shows width count cannot be replaced by absolute coverage; reversed-complement Ferrers state keeps the other bit end. Their common thread here is far-end independence only after the intervening register is mixed. Hardy's [S280 projective ancestry](https://github.com/eliottcassidy2000/each-problem/commit/1984573216a0126fb0d470e47c7ba1112e78c310) explicitly distinguishes a scale-preserving two-coordinate register from one-ratio quadratic ambiguity; we likewise keep both coordinates before observing H.
