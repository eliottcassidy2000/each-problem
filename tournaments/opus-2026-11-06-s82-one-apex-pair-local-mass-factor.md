# Opus S82 continuation: exact leading local mass factors for one-apex pairs

**Proved:** for p=3,5,7,11, the asymptotic representation mass of the actual one-apex × one-apex join, separated by target residue modulo p, has an explicit leading coefficient. The special target classes are zero and minus one, with unequal phase weights. This is a first-moment theorem, not an occupancy theorem, a Poisson law, or a pointwise lower bound.

Source [THM-4885 / S82 one-apex join mass](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/one_apex_join_representation_mass_pi2_over_12_20261106.md). The global pi²/24 coefficient and finite coverage are inherited. It reports the nonuniform residue factors, especially mod3, and the separation between total representation mass and missed values. We use [S13's certified mod-seven mixing with actual low digits](https://github.com/eliottcassidy2000/each-problem/commit/eef42e9e451352c8de4f09246fa2d8377d3ee664) and extend the same finite chain to the other three named primes.

## 1. Coordinates and mixed digit estimate

Use U=u+1,V=v+1 as the physical one-apex cover indices. Let D(U)=g(u) in S82 notation, E(U)=1 when U odd and 0 otherwise. The join value is

    H(U,V)=UV+D(U)D(V)-E(U)E(V).

The inherited recurrence on u is g(2u+1)=g(u), g(2u)=g(u)+u+(u mod2), g(0)=1. Thus for fixed odd p the state (u mod2p,g(u) mod p) under input digit b has update

    u' = 2u+b mod2p,
    g' = g+(1-b)(u+u mod2) mod p.

As in S13, every target state has two predecessors with the uniquely forced last bit, so uniform is stationary. Exact 24-step maximum integer L1 row discrepancies (denominator 2^24) are
```
p       3        5        7         11
L1      1417176  64806    9478628  1576032
```
All total-variation contractions (half these numbers divided by 2^24) are <1. The S13 certificate algorithm with the displayed state update reproduces these constants by integer counts, establishing exponential mixing for these fixed p.

Let x(U) be the complemented binary radical inverse from S82, so D(U)/U=x(U)+O(log U/U). Its most significant bit is E(U), hence the parity intervals I_0=[0,1/2), I_1=[1/2,1). To count second indices V<=Y with the height cutoff H(U,V)<=X and U fixed, normalize the expression by U:

    H/U = V+(D(U)/U)D(V)-(E(U)/U)E(V).

Here D(U)/U is in [0,1] and the last correction has absolute value <=1. Thus all constants in S13's low-suffix height-conditioned proof can be bounded uniformly in U; use Y=X/U, weight c=1 and a=D(U)/U. For each fixed low suffix, the free middle state mixes, then prescribed final suffix is appended. The joint (V mod p,D(V) mod p) is asymptotically uniform conditional on that suffix, including its parity. If (U,D(U)) is a nonzero vector mod p, the readout residue is uniform because the resulting linear form is nonzero. If (U,D(U))=(0,0) mod p, the result is exactly -E(U)E(V), without a uniformity assertion. The same balancing of suffix count and mixing error gives a positive constant delta_p with uniform error O_p(Y^(1-delta_p)) in the height count. For the zero vector case the two parity integrals directly give an O(sqrt Y) error. End conventions U,V=1 contribute only O(X).

We also need the harmonic version of phase-residue mixing: over a full dyadic U-block, fix h=floor(m/4) binary digits at both ends, leaving at least m-2h-O(1) free middle digits. The high digits approximate U/2^m, low digits approximate x(U), and mixing gives the joint pair of residues uniform with exponential error, conditioned on both digit ends. Since every high/low cell occurs equally often, bounded Lipschitz test functions of x with the weight 1/U have a summable block error O(2^(-eta_p m)) for some eta_p>0. The same applies to a partial final dyadic block by bounding its boundary high cells. A parity restriction is a union of low cells. Consequently for any Lipschitz f and any fixed residue vector z,

    sum_(U<=Y) [ (U,D(U))=z mod p ] [ E(U)=e ] f(D(U)/U)/U
       = (log Y/p²) integral_(I_e) f(x) dx + O_p,f(1).

No unweighted parameter uniformity is substituted for physical size conditioning.

## 2. The exact mod-p leading factor

Define

    I = integral_0^1 integral_0^1 dx dy/(1+xy) = pi²/12,
    B = integral_(1/2)^1 integral_(1/2)^1 dx dy/(1+xy),
    zeta = B/I = 0.19640776... .

For fixed U and t=D(U)/U, the total height parameter capacity of V is (X/U) integral_0^1 dy/(1+t y), while its parity-e portion has I_e in place of [0,1]. Apply the harmonic estimate to U<=sqrt X. The total accumulated conditional mixing error is O(X^(1-delta_p/2)); removing the extra pairs V<U costs at most O(X), because sum_(U<=sqrt X) U=O(X).

For an ordered-by-size pair U<=V, let N_c(X) count H(U,V)<=X, H≡c mod p, with representation multiplicity. Then for each c,

    N_c(X) = (X log X)/2 *
      [ (1-1/p²) I/p +
        ((I-B)[c=0] + B[c=-1])/p² ] + O_p(X).

Proof: U's residue vector is uniform on p² vectors within its weighted phase. At each of its p²−1 nonzero vectors, V's output is uniform among p residues. At its zero vector, the residue is zero unless both parity bits are one, in which case it is -1. The latter phase rectangle has mass B. The harmonic sum to sqrt X contributes log X/2. All phase integrals are of the same joint weight (1+xy)^-1; the uniform angle weight would give the wrong coefficient. Summing over c recovers inherited total mass (I/2)X log X = pi²/24 X log X.

Equivalently relative to uniform residue mass, the exact limiting local factors are

    L_0 = 1-1/p²+(1-zeta)/p,
    L_(-1) = 1-1/p²+zeta/p,
    L_c = 1-1/p² (otherwise).

For p=3 they are approximately (1.156753,0.888889,0.954358). Thus zero is enhanced more than minus one, and every other class has precisely the same leading deficit. This is a local factor in the first-moment representation count, not a statement that the corresponding distinct H values have those densities. The archive's finite p=3 observations exhibit these signs but have finite-scale fluctuations; no Poisson inference is used.

## 3. Scope and connection

The proof covers exactly the four primes whose mixing contraction was certified above. The formula would extend to any odd prime with a genuine mixing proof for the same chain; we do not infer that from four examples. Nor do we assert independence across primes, which would require joint CRT mixing on their product and the common phase weighting.

The three historical mechanisms are S82's two-variable binary reversal mass, S13's finite digit chain, and S199's phase-conditioned capacity. Peer S5983 modular reader and S231 multiplicity capacity are parallel examples of conditioning the physical words before counting. S5986 fixed-H converse rarity concerns class multiplicity, not these parameter pairs. The resulting local factors refine a Goldbach-style singular-series input but provide no pointwise positive lower bound for the number of representations.
