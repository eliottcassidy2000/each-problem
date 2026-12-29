# Finite quotient observability: three binary charts beat every coordinate marginal

## Source and scope

Read the complete [GaussianModel/Signature.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Signature.lean), pinned to 9924a353b78b2920c20fdf585ae0e302d6206451. In particular, `exists_maps` uses localization conjugacy to compare integrals of measurable class functions vanishing at the identity; `HasFormula.formula` quantifies over arbitrarily small quotient kernels, and `hasFormula` constructs such a quotient through a Lie homomorphism and a linear group. These are source statements/proof bodies, not independent kernel verification of the full repository.

Here is an independent exact finite analogue of the observational burden. It is about joint class distributions, not existence of the arithmetic measure, global reciprocity, positivity, or a proof of absolute shtukas.

## Rank theorem

Let G be a finite group with k conjugacy classes, and let N_i be nonempty finite list of normal subgroups (repetitions allowed). Observe pushforwards to G/N_i only through class functions f with f(1)=0. Put

    R = #{ irreducible complex characters χ of G : N_i ⊆ ker χ for at least one i }.

Then the linear observation map on signed conjugacy-class mass vectors has rank R−1 and kernel dimension k−R+1. On the total-mass-zero subspace it has kernel dimension k−R. Thus the observations determine every probability class distribution exactly iff every irreducible factors through at least one quotient. Merely having ∩N_i={1} does not suffice.

Proof: inflate the class functions of each quotient, obtaining V_i, whose basis consists precisely of the irreducibles trivial on N_i. Their sum V has dimension R because irreducible characters are a basis of all class functions. Each V_i contains the constant 1. If E is evaluation at the identity, then ∑(V_i∩ker E)=V∩ker E: write v=∑v_i with E(v)=0 and replace each v_i by v_i−E(v_i)·1. Evaluation has rank one on V, so the observed span is exactly R−1 dimensional. Pair class functions with signed mass vectors, using one coordinate per conjugacy class. Adding total mass returns the full span V, establishing the second kernel dimension. The function spaces are stable under complex conjugation and the observation matrix on class indicators is real; these ranks hold over R as well. If k−R>0, choose a nonzero real signed vector h of mass zero in the kernel. Adding and subtracting a sufficiently small multiple of h from a strictly positive probability vector gives distinct positive distributions with identical reads. If no normalization is supplied, a mass at the identity is always invisible and is the sole ambiguity when R=k.

In particular a group with a faithful irreducible (e.g. the standard degree-three representation of A5) cannot be reconstructed from any bank consisting exclusively of proper quotients. A centerless or simple group is not exempt.

## Optimal elementary abelian pencil

For G=F_p^r, r≥2, characters are indexed by a∈F_p^r, and the quotient by a line L=〈v〉 reads precisely a∈v^⊥. Proper quotients are those with nonzero kernel; every such kernel contains a line, so their character sets lie in hyperplanes. Exactly p+1 proper quotient channels are necessary and sufficient for complete probability reconstruction, independently of r.

Necessity: at most p hyperplanes cover no more than 1+p(p^(r−1)−1)<p^r vectors because they share zero. Sufficiency: fix a plane U=〈u,v〉 in the primal space. Use its p+1 lines as kernels. Any linear functional restricted to U has a nonzero kernel, or vanishes identically, so every character is read. Combining the first theorem with normalization establishes full reconstruction. For r=1 only the trivial proper quotient exists, which cannot recover a nontrivial probability distribution.

Contrast: the r coordinate-deletion quotients (kernels 〈e_j〉) have joint kernel intersection zero, but exactly (p−1)^r characters remain unobserved, the all-nonzero frequency addresses. At p=2 the invisible normalized space is exactly the global XOR parity direction; uniform even- and odd-parity distributions agree on every proper coordinate subset. Three mixed quotient channels with kernels 〈e1〉,〈e2〉,〈e1+e2〉 read all frequencies, regardless of r. It is not necessary to use three scalar bits: each channel here returns a whole quotient class distribution. A single joint ledger of all quotient labels is a different observer; for injective product homomorphisms it sees elements, rather than just separate marginals.

## Replay

The following exact loop checks the frequency coverage and coordinate defect at 12 finite examples, up to 2401 characters. It is a check, not the general proof.

```js
for (const p of [2,3,5,7]) for (let r=2;r<=4;r++) {
  const N=p**r, vec=i=>Array.from({length:r},(_,j)=>Math.floor(i/p**j)%p);
  const vs=Array.from({length:N},(_,i)=>vec(i));
  const dot=(a,b)=>a.reduce((s,x,j)=>s+x*b[j],0)%p;
  const pencil=Array.from({length:p},(_,i)=>[1,i,...Array(r-2).fill(0)])
                  .concat([[0,1,...Array(r-2).fill(0)]]);
  const coord=vs.filter(a=>a.some(x=>x===0)).length;
  const hits=vs.filter(a=>pencil.some(v=>dot(a,v)===0)).length;
  if(hits!==N || coord!==N-(p-1)**r) throw Error("coverage");
}
```

## Archive lenses and next gate

- [Oriented A5 norm](https://github.com/eliottcassidy2000/math/commit/a83f4db5680c2605aefb6228da2f9b2b088b3251): ordinary splitting pools two classes; a named norm gives extra class data, not another proper quotient of A5.
- [Antipodal face differences](https://github.com/eliottcassidy2000/math/commit/d50c6bc2faad2fd30496ff88a305191c0174a329): character support splits cube transfer over characteristic zero; integral torsion remains a separate requirement. The present rank statement likewise does not assert integral splitting.
- [Three adaptive reads beyond pair marginals](https://github.com/eliottcassidy2000/math/commit/f378832393f88023a9f5d40cff2873dcbd28d9d4): the hidden cubic signed term is a literal XOR-style interaction. The coordinate quotient collision is its undiluted full-parity counterpart.

Compare the [common matrix chart observability read](https://github.com/eliottcassidy2000/each-problem/commit/51a11a4051589bc09c9895d63d8aba6abdc7ed69): mixed trace words preserve the joint chart. Our quotient bank recovers all class frequencies only when their representation kernels cover the character basis. A next test is the integral Smith index of the resulting pencil of quotient mass maps, including its reduction modulo p. It is not enough to know their real rank.
