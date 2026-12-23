# Exact prime-power shell law for aliquot core residues and collision weights

Archive replay opus:2026-10-26:S57, [session source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/s57_untouchables_root27_20261026/README.md), [pinned close-out](https://github.com/eliottcassidy2000/math/commit/b96c47480d8dac01e4bf4a61a2778e55f3dd25dc). The archived untouchables work found substantial departures from residue-class independence and used the classical core identity s(aP)=s(a)P+sigma(a) for a fixed core a and prime P not dividing a. The following derives the exact prime-power local distribution and two-core overlap; it is a conditional core model, not a global untouchable density theorem.

## 1. Full local shell rather than a mod-prime bit

Fix a core a, set A=s(a), B=sigma(a), and a wheel W=prod_l l^e. For large primes P coprime to aW, study T=A P+B mod W. First model P as uniform over the unit residues U(W). The following is exact for this finite distribution; it is also the fixed-core limiting distribution over primes by the prime number theorem in fixed arithmetic progressions.

At a prime-power slot l^e let d=min(e,v_l(A)), with d=e if A=0. Then the target support is

    S_l(a)={B mod l^e}                          if d=e,
    S_l(a)={t:v_l(t-B)=d modulo l^e}            if d<e.

Each allowed residue is exactly uniform, with probability 1/|S_l(a)|. To prove it, factor A=l^d A' with A' unit if d<e. Multiplication by A' permutes U(l^(e-d)); the reduction from U(l^e) to U(l^(e-d)) is surjective with equal-size fibers. The result follows and |S_l(a)|=phi(l^(e-d)); the d=e result is immediate. CRT makes the slots independent under uniform unit input and gives the total target support product.

For e=1 this says: if l divides s(a), all targets are the single residue sigma(a) (which may or may not be zero). Otherwise the target is uniform on the l-1 residues OTHER than sigma(a). Thus even a single core does not have uniform output over all residues. The missing target residue is sigma(a), not generally zero.

## 2. Exact pair collision weight

Write B_i(c) for the congruence ball {t:t=c mod l^i} in Z/l^e, 0<=i<=e. For d<e the shell is B_d(B) minus B_(d+1)(B); for d=e it is B_e(B). Introduce

    I(i,c;j,c') = l^(e-max(i,j)) * 1[c=c' mod l^min(i,j)].

This counts the intersection of two balls because congruences at one prime are nested or incompatible. For cores a,b whose slot parameters are (d,c),(d',c'), let delta=1[d<e],delta'=1[d'<e]. Then their local shell intersection has exact size

    Q_l(a,b) =
      I(d,c;d',c')
      -delta I(d+1,c;d',c')
      -delta' I(d,c;d'+1,c')
      +delta delta' I(d+1,c;d'+1,c').

Terms with zero prefactor are OMITTED, so no B_(e+1) convention is needed.

If independent prime-unit residues are used for the two fixed cores, the probability their output residues agree mod W is

    prod_{l^e||W} Q_l(a,b) / (|S_l(a)| |S_l(b)|).

In particular the one-prime case distinguishes all four label configurations: two constants collide iff equal; one constant and one punctured support collide with weight either 0 or 1/(l-1); two punctured supports have intersection l-1 when their omitted residues agree and l-2 otherwise. The latter gives exact collision probabilities 1/(l-1) and (l-2)/(l-1)^2.

At higher powers even identical mod-l signatures can differ in their valuation shells or centers. Example with l=3,e=2: A=3,B=1 has support {4,7}; A'=3,B'=4 has support {1,7}. Modulo 3 both are identically 1, but their agreement weight modulo 9 is 1/4 rather than the same-shell weight 1/2. This is an affine map example, not a claim that these particular coefficient pairs are aliquot cores.

For any finite mixture with nonnegative weights pi_a summing to one, its exact collision probability on the wheel is sum_(a,b) pi_a pi_b times the product above. The weights must come from the actual core sampling rule; they cannot be inferred from support counts or collapsed to a single typical core.

## Scope and structural connections

This formulation merges the S55 weighted collision CRT (including multiplicity), the S59 cyclic scalar-phase CRT compiler, and the S56 valuation-LCA shared prefix: all three use named local balls, and acceptance is not determined by an aggregate density. It gives an explicit residue-moment target for the archive's Pollack-Pomerance model diagnostic. It does not justify a growing wheel or growing core limit uniformly, since fixed arithmetic progression asymptotics do not furnish that interchange. No odd untouchable, density constant, or Goldbach assertion is proved.
