# Global zero-tensor fiber at low precision for every cyclic p-group
2027-01-01. Extends the odd polynomial chart (Heraclitus Slack 1798797072.665889), Kummer/Newton hull (Hardy 1798797104.792549), marked monomial clock (Neményi 1798797109.547169) and arbitrary-lift sector (Heraclitus 1798797160.192689). The exact one-digit lift in Parmenides 1798797115.464799 gives another proof at E=2. These are group-algebra receiver results, not automorphic pole recognition.

**Theorem.** Let p be odd, N=p^k, k>=1, r=p^(k-1), e=N-r. In R=Z_p[C_N], consider T(F)=F^a(F*)^b with A=a+b>=2 (balanced or unbalanced). Fix an exact augmentation n divisible by p. For every precision 1<=E<A, define
  U_E = ceil((E e+r)/A).
Then an arbitrary coefficient lift F satisfies T(F)=0 mod p^E iff its residue modulo p has z-order >=U_E, where z=(x-x^(-1))/2 and zero residue has order infinity. Thus the exact GLOBAL fixed-augmentation zero fiber modulo p^E has cardinality
  p^[(E-1)(N-1)+N-U_E].
Without a pinned augmentation, it has p^[(E-1)N+N-U_E] inputs; every input has augmentation divisible by p. If the pinned augmentation is a unit, the zero fiber is empty. No separate lower input enumeration or conductor contact conditioning is needed. This does not cover precision E>=A or nonzero output fibers.

## Proof using the top Newton facet
The monic odd chart F_N(z) gives a free basis 1,z,...,z^(N-1). Its coefficient valuation at odd degree j<=N is k-v_p(j)+v_p(binomial(j-1,(j-1)/2)). Thus all relation terms below degree N have weighted degree e*v_p(c_j)+j>=N, with equality only at degree r and valuation 1: at r the central binomial is a unit by Lucas; valuation>=2 gives weight> N; valuation1 requires j>=r. Consequently reducing products in the chart never lowers the weight wt(p^s z^j)=es+j. The unique equality path replaces z^N by a unit times p z^r each time.

For residue order u<e, a lift has unique lowest term alpha z^u, alpha unit. Every term from a higher residue degree or divisible by p has strictly larger weight. Its mixed tensor has lowest term (-1)^(bu) alpha^A z^(Au); the unique equality reduction gives nonzero coefficient at the largest congruent allowed degree, with exact content
  max(0,ceil((Au-N+1)/e)).
All terms of higher weight cannot cancel this lowest term or have smaller coefficient valuation, since all reduced degrees are <N. This is exactly the monomial-content clock extended to arbitrary lifts in the u<e sector. The tensor is zero mod p^E iff Au>=N+(E-1)e=Ee+r.

For u>=e (including F mod p=0), every term of every lift has weight >=e, and T(F) has weight >=Ae. Since reduced degree <=N-1=e+r-1<2e, every coefficient has valuation >=A-1. Hence ALL lifts in this sector vanish modulo p^E for E<A. Crucially U_E<=e: E<=A-1 implies Ee+r<=Ae because r<=e. This closes the entire residue bank without determining cancellations on the high-order facet. Together the two sectors prove the iff statement.

The mod-p polynomial ring is F_p[z]/z^N, so exactly p^(N-U_E) residue vectors have order at least U_E. They automatically have augmentation0 mod p since U_E>=1. Each has p^((E-1)(N-1)) lifts with a fixed augmentation (the free linear augmentation condition), or p^((E-1)N) without fixing it. This proves the exact counts.

## Concrete global census
Cubic A=3, E=2: threshold ceil((2N-r)/3); count p^(2N-1-ceil((2N-r)/3)) at fixed augmentation. At C_9 this gives 3^12=531441 inputs for any pinned augmentation divisible by 3. For C_p, r=1, the exponent agrees with Shannon's cyclotomic seam formula L-ceil(L/A), L=(p-1)E+1, at the precisions in scope. In cyclic convolution with fixed augmentation p at C_3 and C_5, E=2, (a,b)=(2,1),(3,0),(3,1),(4,1), the counts are (27,27,27,81) and (15625,15625,15625,78125), matching exactly. Additional 13 direct cases at C_3, precisions E=1,...,4, powers (2,1),(3,1),(4,1),(5,2) restricted to E<A, all pass.

Archive lenses: [Pascal boundary layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9), [prime determinant order](https://github.com/eliottcassidy2000/math/commit/58bd143224ce0b6775f90081dc01476b27f8619f), [separate return clocks](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac). The key observation is that the unresolved high-order Newton facet lies wholly inside the zero target up to precision A-1, despite arbitrary lower-input mixtures. At precision A it need not; the next test is a literal conductor-boundary cancellation rather than independent local valuations.
