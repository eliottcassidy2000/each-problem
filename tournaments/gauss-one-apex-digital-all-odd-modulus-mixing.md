# One-apex digital triples: full modular mixing at every fixed odd modulus
Transfer Opus S78 [one-apex Lorentzian coverage](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/old_mark_bound_lorentzian_gadgets_one_apex_join_coverage_20261104.md). Its observed height-restricted misses have a 3-adic bias. We show that the underlying one-apex triple itself has no fixed odd-modulus marginal obstruction; the proof is an explicit affine-word generation argument.

For nonnegative v the source's one-apex triple is (g(v), e(v),1+v) with g(0)=1, g(2v+1)=g(v), g(2v)=g(v)+v+(v mod2), e(v)=[v even]. Fix ANY odd modulus M>=3. Read binary digits left to right from (v,g,r)=(0,1,0), retaining v,g mod M and r=v mod2. The digit b updates
```
(v,g,r) -> (2v+b, g+(1-b)(v+r), b).
```

**Theorem.** For a uniform n-bit word (leading zero allowed), this Markov chain converges exponentially to uniform on all 2M² states, with constants depending on M. Thus the residues of g(v),1+v and the parity read are asymptotically independently uniform on their indicated registers. In particular the 3-adic excess of missing integer join values is not explained by excluding any fixed modular combination of single one-apex triples.

**Proof.** Uniformity is stationary: conditional on the old parity, either digit acts invertibly on the two modular coordinates (2 is a unit), and the fresh parity is the chosen fair digit.

We prove irreducibility. On the parity-zero slice, use the following three word maps (all return to parity zero), denoting their coordinates by (v,g):
```
A = word 0:   (2v, g+v)
B = word 10:  (4v+2, g+2v+2)
C = word 110: (8v+6, g+4v+4).
```
They are permutations of the finite slice, so their inverses can be implemented by positive repetitions. All subsequent inverse expressions therefore correspond to legal finite binary words on this slice. Put T=B A^(-2), S=C A^(-3) T^(-3) (composition right-to-left). Direct substitution gives
```
T(v,g) = (v+2, g-v/4+2)
S(v,g) = (v, g+3v/8-11/4).
```
All denominators here are powers of 2 and invertible modulo M. In particular S shifts g at v=0 by -11/4. Comparing S T and T S yields a pure g translation by 3/4; specifically S T (T S)^(-1) is this translation. Since gcd(3,11)=1, these two shifts at v=0 generate every value of g modulo M. The translation by 2 in the first coordinate of T reaches every v, keeping g an affine bijective function of its old value. This proves accessibility of all parity-zero states from (0,1,0), and strong communication on this slice follows because we used permutations. The digit 1 maps the parity-zero slice onto all parity-one states (invertible in v,g); digit 0 maps them back to parity zero. The full chain is irreducible. There is a self-loop at initial state when the digit is 0, so it is aperiodic. Finite irreducible aperiodic stochastic matrices converge exponentially to their unique stationary distribution; this also follows by taking some fixed length for which the transition matrix is everywhere positive and iterating its Doeblin contraction.

**Consequence for F1 pairing.** For two independent uniform n-bit inputs, the join residue N=(u+1)(v+1)+g(u)g(v)-e(u)e(v) modulo M converges to the law of x y + s t - epsilon eta, where x,y,s,t independent uniform modulo M and epsilon,eta independent fair bits. At an odd prime p, the unshifted bilinear sum is zero with probability 1/p+(p-1)/p³ and every other residue has probability 1/p-1/p³ (condition on the first vector being zero or nonzero). The Bernoulli shift equals -1 with probability 1/4, zero otherwise. Therefore the exact limiting residue probabilities for pairs are
```
Pr(N=0)  = 1/p - 1/p³ + 3/(4p²);
Pr(N=-1) = 1/p - 1/p³ + 1/(4p²);
Pr(N=t)  = 1/p - 1/p³    for every other t.
```
At p=3 these are 41/108,35/108,32/108 respectively for residues 0,2,1. Unlike an independent uniform triple in three whole field coordinates, the third register e is inherently a bit and biases the pair law. These exact probabilities describe independent bit boxes, **not** the density of integers with a representation and not the integer-height window or number of misses. They do explain a structural excess of represented pair residues 0 and 2 in an unconditioned box without claiming an analytic coverage theorem. Every residue has positive limit and none is excluded. The integer F1 family may still have infinitely many misses.

Archive lenses: [digital constructor inverse](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session124_digital_constructor_inverse_20261031), [one-apex direct count](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session191/one_apex), [golden Hamilton transfer](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/golden_hamilton_transfer_20261103). The preceding [projective residue law](https://github.com/eliottcassidy2000/each-problem/commit/d4e67e1f17b7a4bf421d1dd5c454b71fffb5e068) concerns arbitrary rooted triple banks. Here the special digital generator has a two-coordinate uniform clock plus one fair bit, and the explicit affine relations include the troublesome factor 3 rather than discarding it.

The full Hamilton spectrum conjecture remains open. The next target is mixing with a simultaneous height cut and multiplicity control, not merely uniform residue counts.
