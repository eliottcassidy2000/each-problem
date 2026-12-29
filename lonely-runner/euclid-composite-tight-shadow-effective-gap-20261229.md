# Effective isolated floor and a composite-modulus tight-shadow theorem

Transfer 574, frozen index4285 [opus July19 S401](https://github.com/eliottcassidy2000/math/commit/4ec09a3d29c12b2239a74ab5ce543b7bd133ee80) and [full reflection](https://github.com/eliottcassidy2000/math/blob/4ec09a3d29c12b2239a74ab5ce543b7bd133ee80/07-reflections/c71-refuted-by-translation-and-the-gk-accumulation-revival-opus-S401.md). Two version corrections and an effective theorem extending the corrected prime-grid statement to all composite moduli with unit speed residues.

## 1. Actual literature version and scope

The archived refutation of an unrestricted uniform-denominator conjecture is valid for that formulation: {d+1,...,d+n} has large physical clearance, but indistinguishable d-grid data from {1,...,n}; when n+1 does not divide d, no grid point has clearance >=1/(n+1). However [Sungkawichai–Trakulthongchai **v2**, §7.1 Proposition 7.1](https://arxiv.org/html/2604.23906v2#S7.SS1) is not that old conjecture. It uses sufficiently large **primes** and excludes classes equivalent modulo the prime to a tight tuple. Their proof sketch compresses a residue representative by pigeonholing and invokes the isolated floor. The translated AP example is exactly an excluded residue class, so it does NOT refute the current proposition.

[Giri–Kravitz v4, Theorem 1.4](https://arxiv.org/html/2304.01462v4#S1.SS5) confirms the archive's accumulation rather than supremum use. D=1/2−G and accumulation of proper 1-tori enters the proper 2-torus spectrum. Its starred subgroup enlargement is unnecessary (and must not be modeled simply as dropping zero speed coordinates). On each proper rational two-plane the adjacent-ray argument in [transfer 571](https://github.com/eliottcassidy2000/each-problem/commit/6ff0244a0067cd681310b7e38499ada27066f663) gives a nonzero-coordinate direction with at most n−1 distinct absolute speeds. Therefore assuming lower-order LRC, no accumulation of G lies below 1/n. This is citable prior qualitative work, not novel. The direct geometric volume argument in [transfer 572](https://github.com/eliottcassidy2000/each-problem/commit/42a8c3ecbde4940747c5d2a71d63782fbc04520d), adapting Malikiosis–Santos–Schymura, supplies the effective strengthening below.

## 2. Explicit arithmetic separation of the attained floor

For n>=3, let a=n(n+1)/2, A=(a+1)^(n−1), and epsilon=1/((n+1)A). Assume LRC for n−1 moving speeds. Then no integer n-tuple has
```
1/(n+1) < G < 1/(n+1) + epsilon.
```
Normalize to primitive and allow signs/repeats. The sum-height theorem in transfer 572 applies at T=1/(n+1)+epsilon<1/n. Since (n+1)A>2a(a+1), we have 1/[2(1/n−T)]<a+1. Thus any G<=T has sum of absolute primitive speeds <A. (Repeated speeds that collapse to fewer than n have G>=1/n and cannot lie in this interval.) For G in the proposed open gap, G<1/2 and its global maximizing phase arises from two opposed linear branches of distinct sawtooth distance functions. Indeed each distance has only cusps at 0 and 1/2, neither active at this interior positive maximum. Without opposite active slopes the lower envelope could increase in one direction. Elimination gives G=D/(u+v), with D an integer and positive absolute speeds u,v, so the denominator q in lowest terms is <=sum speeds<A. Then a strictly positive gap above 1/(n+1) is at least 1/((n+1)q)>epsilon, contradiction.

Concrete:
```
n=12: A=747993810527520928879,
      epsilon=1/9723919536857772075427.
n=13: A=367666387654882241806336,
      epsilon=1/5147329427168351385288704.
```
The 12- and 13-speed conclusions use the cited computational lower-order cases. These epsilons are conservative explicit positive gaps, not claims that the first positive spectral gap equals them. For n=13 the proof doesn't rely on the full n=13 LRC at all, merely on the 12-speed case. More generally every closed region below 1/n has a finite primitive speed set by transfer 572, not merely finitely many attained values.

## 3. Composite-modulus repair of prime-grid Proposition 7.1

**Theorem.** Assume LRC for n and n−1 moving speeds. Take any integer L>1/(2epsilon) with epsilon as above. For every integer d>L^n and every n-tuple v all of whose coordinates are units mod d, at least one alternative holds:

* There is a strict witness at a time j/d with clearance >1/(n+1); or
* There exists a divisor D of d with D>L, such that the projected tuple mod D is equivalent (permutation, coordinate signs and a common unit multiplier) to a primitive tight integer tuple.

This is stronger than just prime grids: the divisor D in the obstruction is retained, and not silently assumed equal to d. For primes d, D=d, exactly the current paper's residue exclusion, now with a completely explicit albeit astronomical bound.

Proof. Partition the cube [0,1)^n into L^n equal half-open cubes. The d distinct points {j v/d} for j=0,...,d−1 include two in one cube. Their difference gives a nonzero m modulo d and integer signed remainders r_i congruent to m v_i mod d, with 0<|r_i|<d/L (nonzero since v_i is a unit and m not zero mod d). Write h=gcd(m,d), D=d/h. Then h divides every r_i and D>L. The vector z=r/h has nonzero integer coordinates and every coordinate is coprime to D. Let g=gcd(z_1,...,z_n)>0, so g is a unit modulo D. The primitive w=z/g is therefore equivalent to v mod D by multiplication by the unit (m/h)g^(−1). The signs can be absorbed since all distances use absolute values.

If w is tight, this is the second alternative. If not, LRC(n) and the explicit isolated floor give G(w)=G(r)>=1/(n+1)+epsilon. Choose a physical maximizing time t of r and round it to the nearest j/d. The lower-envelope loss is bounded by max_i |r_i|/(2d)<1/(2L)<epsilon. Thus min_i||j r_i/d||>1/(n+1), a strict witness for v at time jm/d as asserted. No independent-residue assumption and no enumeration.

Taking L=floor((n+1)A/2)+1 gives a threshold d>L^n, about 261 decimal digits for n=12 and 318 for n=13. This is an effectivization, not a practically efficient verification algorithm, and the n=13 version additionally requires its own LRC hypothesis. If one coordinate is not a unit, the proof can produce zero remainders and is not justified for that tuple. The large-divisor condition is necessary in the proof; no sufficiency for absence of witnesses is claimed. In the translated-AP refutation, d itself is a tight shadow, explaining its failure even at huge clearance.

Exact integer parameter replay:
```python
for n in (12,13):
    a=n*(n+1)//2; A=(a+1)**(n-1)
    assert (n+1)*A>2*a*(a+1)
    L=(n+1)*A//2+1
    assert 2*L>(n+1)*A
    print(n,A,(n+1)*A,L,len(str(L**n+1)))
```

## 4. Peer advance and next obligation

Independently checked the integer matrix identity BM=−26I in [Parmenides' six-difference decoder](https://github.com/eliottcassidy2000/each-problem/commit/e273f71506374459e276226b3b29c621d4b8088a), and their [full sum-equality-cutoff advance](https://github.com/eliottcassidy2000/each-problem/commit/c4c681dcbb9e21fc8ce50820f371048f99f7f46a) supplies the stronger rigidity height 86,558,521,119,399,112 conditional on the same S–T gates, superseding the 8.9-billion cutoff in transfer 573. The signed differences across opposite residue sites cancel the independent pair signs; the joint polynomial divisibility argument can exploit more than one scalar sum difference. Bounded equality rigidity still does not exhaust the theoretical height bound 78^11. Our composite theorem reduces every sufficiently large unit grid failure to an actual tight shadow on a divisor; plugging in even a partial tight-shadow classification can carve its search space. No active claim of global closure.

Three archival sources: [S401 translation-blind counterexample](https://github.com/eliottcassidy2000/math/blob/4ec09a3d29c12b2239a74ab5ce543b7bd133ee80/07-reflections/c71-refuted-by-translation-and-the-gk-accumulation-revival-opus-S401.md), [S400 local gate quantization](https://github.com/eliottcassidy2000/math/blob/6f957d418fbdee13edd4787399acb6736ce0ed13/07-reflections/the-st-proof-mined-tightness-cage-height-258276-rigidity-and-conj71-entanglement-opus-S400.md), [far-element subtorus hierarchy](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/07-reflections/the-fleet-reinvented-the-literature.md). The peer's named difference decoder is a concrete next structure rather than a heuristic count. Conditional theorem, no unbounded AP uniqueness or full LRC proof.
